#!/usr/bin/env node
// PAIN AUTH — D1 schema diff + migration helper (no npm dependencies; Node 18+)
//
// Compares the LOCAL D1 schema with the LIVE (remote) D1 schema and can apply
// safe additive fixes (missing tables, columns, indexes) so that a column name
// or table that exists on only one side does not silently break API routes.
//
// Usage (run inside painxtools-site, with wrangler on PATH):
//   node schema-sync.js                 # compare local vs live (read-only)
//   node schema-sync.js --dry-run       # show SQL that --apply would run
//   node schema-sync.js --apply         # add missing tables/columns/indexes to LIVE (from local)
//   node schema-sync.js --apply-local   # add missing tables/columns/indexes to LOCAL (from live)
//
// Safety rules for --apply / --apply-local:
//   * Only ADDITIVE changes are applied: CREATE TABLE / ALTER TABLE ADD COLUMN / CREATE INDEX.
//   * Nothing is ever dropped or renamed.
//   * A missing column whose name looks like a rename of an existing column
//     (e.g. "created" vs "created_at") is NOT added. It is printed as a manual fix.
//   * Definition-only changes (NOT NULL, DEFAULT, UNIQUE, type) are printed as
//     manual fixes (SQLite cannot change them without rebuilding the table).
//   * NOT NULL columns without a DEFAULT are added as nullable with a warning.
//
// Exit code: 0 = schemas match (or sync finished), 1 = drift found / error.

const { spawnSync } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

const DB = "pain-auth";
const ROOT = __dirname;
const args = new Set(process.argv.slice(2));
const DRY = args.has("--dry-run");
const APPLY_LIVE = args.has("--apply");
const APPLY_LOCAL = args.has("--apply-local");
const MODE = APPLY_LIVE ? "apply-live" : APPLY_LOCAL ? "apply-local" : DRY ? "dry-run" : "diff";

// ---------------------------------------------------------------------------
// wrangler helpers
// ---------------------------------------------------------------------------
// Run one SQL statement with wrangler d1 execute.
// mode: "read"  -> --command (returns rows; SQL must not contain double quotes)
//       "write" -> --file (DDL/DML; remote --file does not return rows and that is fine)
function wrangler(sql, remote, mode = "read") {
  const flags = ["wrangler", "d1", "execute", DB, remote ? "--remote" : "--local", "--json"];
  let tmpDir = null;
  let r;
  try {
    if (mode === "write") {
      tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "pain-schema-"));
      const sqlFile = path.join(tmpDir, "q.sql");
      fs.writeFileSync(sqlFile, sql, "utf8");
      r = spawnSync("npx", [...flags, "--file", sqlFile], {
        cwd: ROOT,
        encoding: "utf8",
        shell: process.platform === "win32",
        maxBuffer: 32 * 1024 * 1024,
      });
    } else {
      if (sql.includes('"')) throw new Error("internal: read SQL must not contain double quotes");
      const cmd = `npx ${flags.join(" ")} --command "${sql.replace(/\s+/g, " ")}"`;
      r = spawnSync(cmd, { cwd: ROOT, encoding: "utf8", shell: true, maxBuffer: 32 * 1024 * 1024 });
    }
  } finally {
    if (tmpDir) {
      try {
        fs.rmSync(tmpDir, { recursive: true, force: true });
      } catch {}
    }
  }
  const out = (r.stdout || "").trim();
  const err = (r.stderr || "").trim();
  if (r.status !== 0) {
    throw new Error(`wrangler d1 execute failed (${remote ? "remote" : "local"}):\n${(err || out).slice(0, 600)}`);
  }
  if (mode === "write") return [];
  // Some wrangler builds print progress lines before the JSON array.
  const start = out.search(/\[\s*[{[]/);
  let parsed;
  try {
    parsed = JSON.parse(start >= 0 ? out.slice(start) : out);
  } catch {
    throw new Error(`Could not parse wrangler JSON output:\n${out.slice(0, 300)}`);
  }
  return (parsed[0] && parsed[0].results) || [];
}

function readSchema(remote) {
  const sql =
    "SELECT type, name, tbl_name, sql FROM sqlite_master " +
    "WHERE sql IS NOT NULL AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '_cf_%' " +
    "ORDER BY tbl_name, type, name";
  const rows = wrangler(sql, remote);
  const tables = new Map(); // name -> { sql, cols: Map(name->def), constraints: [] }
  const indexes = []; // { name, tbl_name, sql }
  for (const r of rows) {
    if (r.type === "table") {
      const parsed = parseCreateTable(r.sql);
      tables.set(r.name, { sql: r.sql, cols: parsed.cols, constraints: parsed.constraints });
    } else if (r.type === "index" && r.sql) {
      indexes.push({ name: r.name, table: r.tbl_name, sql: r.sql });
    }
  }
  return { tables, indexes };
}

// ---------------------------------------------------------------------------
// CREATE TABLE parser (handles nested parens, quotes, commas in DEFAULT (...))
// ---------------------------------------------------------------------------
function splitTopLevel(body) {
  const parts = [];
  let depth = 0;
  let quote = null;
  let cur = "";
  for (let i = 0; i < body.length; i++) {
    const ch = body[i];
    if (quote) {
      cur += ch;
      if (ch === quote) {
        if (body[i + 1] === quote) cur += body[++i];
        else quote = null;
      }
      continue;
    }
    if (ch === "'" || ch === '"' || ch === "`") {
      quote = ch;
      cur += ch;
      continue;
    }
    if (ch === "[") {
      quote = "]";
      cur += ch;
      continue;
    }
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (ch === "," && depth === 0) {
      parts.push(cur.trim());
      cur = "";
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

const CONSTRAINT_RE = /^(CONSTRAINT\b|PRIMARY\s+KEY\b|UNIQUE\b|CHECK\b|FOREIGN\s+KEY\b)/i;

function normDef(def) {
  return def
    .replace(/\s+/g, " ")
    .replace(/\s*\(\s*/g, "(")
    .replace(/\s*\)\s*/g, ")")
    .replace(/\s*,\s*/g, ",")
    .trim()
    .toUpperCase();
}

function colName(def) {
  const m = def.match(/^["`\[\]A-Za-z_][\w$]*|^["`\[][^"`\]]+["`\]]/);
  if (!m) return def.split(/\s+/)[0];
  return m[0].replace(/^["`\[]|["`\]]$/g, "");
}

function parseCreateTable(sql) {
  const open = sql.indexOf("(");
  const close = sql.lastIndexOf(")");
  const body = sql.slice(open + 1, close);
  const cols = new Map();
  const constraints = [];
  for (const part of splitTopLevel(body)) {
    if (CONSTRAINT_RE.test(part)) {
      constraints.push(normDef(part));
    } else {
      cols.set(colName(part).toLowerCase(), { name: colName(part), def: part.replace(/\s+/g, " ").trim() });
    }
  }
  return { cols, constraints };
}

// ---------------------------------------------------------------------------
// Diff
// ---------------------------------------------------------------------------
// "created" vs "created_at" / "create" etc. -> probably the same column renamed.
function looksLikeRename(a, b) {
  const x = a.toLowerCase();
  const y = b.toLowerCase();
  if (x === y) return false;
  const shorter = x.length <= y.length ? x : y;
  const longer = x.length <= y.length ? y : x;
  return shorter.length >= 3 && longer.startsWith(shorter) && /^[_0-9]/.test(longer.slice(shorter.length));
}

function diffSchemas(src, dst) {
  const d = { missingTables: [], missingCols: [], missingIndexes: [], renameSuspects: [], defDiffs: [], extraInDst: [] };

  for (const [tName, t] of src.tables) {
    const dt = dst.tables.get(tName);
    if (!dt) {
      d.missingTables.push({ table: tName, sql: t.sql });
      continue;
    }
    for (const [cKey, c] of t.cols) {
      const dc = dt.cols.get(cKey);
      if (!dc) {
        // Before adding a column, check whether the target has a similar column (rename).
        let renameOf = null;
        for (const [dk, dv] of dt.cols) {
          if (looksLikeRename(c.name, dv.name)) {
            renameOf = dv.name;
            break;
          }
        }
        if (renameOf) {
          d.renameSuspects.push({ table: tName, srcCol: c.name, dstCol: renameOf });
        } else {
          d.missingCols.push({ table: tName, col: c, sql: alterAddSql(tName, c, d) });
        }
      } else if (normDef(c.def) !== normDef(dc.def)) {
        d.defDiffs.push({ table: tName, col: c.name, src: normDef(c.def), dst: normDef(dc.def) });
      }
    }
    // Columns that exist only in the target (source is behind). Not an error for
    // "apply to live", but useful to see.
    for (const [dk, dv] of dt.cols) {
      if (!t.cols.has(dk)) d.extraInDst.push({ table: tName, col: dv.name });
    }
  }
  for (const [tName] of dst.tables) {
    if (!src.tables.has(tName)) d.extraInDst.push({ table: tName, col: null });
  }
  for (const idx of src.indexes) {
    if (!dst.indexes.some((x) => x.name === idx.name)) d.missingIndexes.push(idx);
  }
  return d;
}

// Build a safe ALTER TABLE ADD COLUMN statement for SQLite.
function alterAddSql(table, col, d, warn) {
  let def = col.def;
  const upper = def.toUpperCase();
  // SQLite ADD COLUMN cannot add UNIQUE or PRIMARY KEY columns.
  const before = def;
  def = def.replace(/\s+(UNIQUE|PRIMARY\s+KEY)\b/gi, "");
  // NOT NULL needs a DEFAULT in SQLite ADD COLUMN.
  const hasNotNull = /\bNOT\s+NULL\b/i.test(def);
  const hasDefault = /\bDEFAULT\b/i.test(def);
  if (hasNotNull && !hasDefault) {
    def = def.replace(/\bNOT\s+NULL\b/gi, "").replace(/\s+/g, " ").trim();
    if (warn) warn.push(`${table}.${col.name}: NOT NULL without DEFAULT — added as nullable`);
  }
  if (before !== def && warn) {
    warn.push(`${table}.${col.name}: stripped UNIQUE/PRIMARY KEY (SQLite ADD COLUMN limitation)`);
  }
  return `ALTER TABLE "${table}" ADD COLUMN ${def}`;
}

// ---------------------------------------------------------------------------
// Reporting
// ---------------------------------------------------------------------------
function printMissing(d, dstLabel) {
  let issues = 0;
  if (d.missingTables.length) {
    issues += d.missingTables.length;
    console.log(`[TABLE] not in ${dstLabel}:`);
    for (const t of d.missingTables) console.log(`  + ${t.table}`);
  }
  if (d.missingCols.length) {
    issues += d.missingCols.length;
    console.log(`[COLUMN] not in ${dstLabel}:`);
    for (const c of d.missingCols) console.log(`  + ${c.table}.${c.col.name}`);
  }
  if (d.missingIndexes.length) {
    issues += d.missingIndexes.length;
    console.log(`[INDEX] not in ${dstLabel}:`);
    for (const i of d.missingIndexes) console.log(`  + ${i.name} (on ${i.table})`);
  }
  return issues;
}

function printShared(d) {
  let issues = 0;
  if (d.renameSuspects.length) {
    issues += d.renameSuspects.length;
    console.log(`[RENAME?] probably the same column under two names — manual fix needed:`);
    for (const r of d.renameSuspects)
      console.log(`  ! ${r.table}.${r.srcCol} (local) vs ${r.table}.${r.dstCol} (live)`);
  }
  if (d.defDiffs.length) {
    issues += d.defDiffs.length;
    console.log(`[DEF] same column, different definition — manual fix (table rebuild) needed:`);
    for (const x of d.defDiffs) console.log(`  ! ${x.table}.${x.col}\n      local: ${x.src}\n      live : ${x.dst}`);
  }
  return issues;
}

function printDiff(d, srcLabel, dstLabel) {
  let issues = 0;
  if (d.missingTables.length) {
    issues += d.missingTables.length;
    console.log(`\n[TABLE] missing in ${dstLabel} (exists in ${srcLabel}):`);
    for (const t of d.missingTables) console.log(`  + ${t.table}`);
  }
  if (d.missingCols.length) {
    issues += d.missingCols.length;
    console.log(`\n[COLUMN] missing in ${dstLabel} (exists in ${srcLabel}):`);
    for (const c of d.missingCols) console.log(`  + ${c.table}.${c.col.name}`);
  }
  if (d.missingIndexes.length) {
    issues += d.missingIndexes.length;
    console.log(`\n[INDEX] missing in ${dstLabel} (exists in ${srcLabel}):`);
    for (const i of d.missingIndexes) console.log(`  + ${i.name} (on ${i.table})`);
  }
  if (d.renameSuspects.length) {
    issues += d.renameSuspects.length;
    console.log(`\n[RENAME?] column exists under a different name — manual fix needed:`);
    for (const r of d.renameSuspects)
      console.log(`  ! ${r.table}.${r.srcCol} (${srcLabel}) vs ${r.table}.${r.dstCol} (${dstLabel})`);
  }
  if (d.defDiffs.length) {
    issues += d.defDiffs.length;
    console.log(`\n[DEF] same column, different definition — manual fix (table rebuild) needed:`);
    for (const x of d.defDiffs) console.log(`  ! ${x.table}.${x.col}\n      ${srcLabel}: ${x.src}\n      ${dstLabel}: ${x.dst}`);
  }
  if (d.extraInDst.length) {
    console.log(`\n[INFO] present only in ${dstLabel}:`);
    for (const e of d.extraInDst) console.log(`  - ${e.table}${e.col ? "." + e.col : ""}`);
  }
  return issues;
}

function planSql(src, d, srcLabel, dstLabel) {
  const stmts = [];
  for (const t of d.missingTables) {
    let sql = t.sql.trim().replace(/^CREATE TABLE\s+(?!IF NOT EXISTS)/i, "CREATE TABLE IF NOT EXISTS ");
    stmts.push({ label: `create table ${t.table}`, sql });
  }
  for (const c of d.missingCols) stmts.push({ label: `add column ${c.table}.${c.col.name}`, sql: c.sql });
  for (const i of d.missingIndexes) {
    let sql = i.sql.trim().replace(/^CREATE (UNIQUE )?INDEX\s+(?!IF NOT EXISTS)/i, "CREATE $1INDEX IF NOT EXISTS ");
    stmts.push({ label: `create index ${i.name}`, sql });
  }
  return stmts;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
function main() {
  console.log("PAIN AUTH — D1 schema check (local vs live)");
  let local, live;
  try {
    local = readSchema(false);
    live = readSchema(true);
  } catch (e) {
    console.error("\nERROR: " + e.message);
    process.exit(1);
  }
  const count = (s) => `${s.tables.size} tables, ${s.indexes.length} indexes`;
  console.log(`local (${count(local)})   |   live (${count(live)})`);

  let failed = false;

  if (MODE === "diff") {
    // Forward diff shows every difference once; reverse diff only adds what is missing on LOCAL.
    const fwd = diffSchemas(local, live);
    const rev = diffSchemas(live, local);
    console.log("\n=== missing on LIVE (exists only in local) ===");
    const n1 = printMissing(fwd, "live");
    console.log("\n=== missing on LOCAL (exists only in live) ===");
    const n2 = printMissing({ ...rev, renameSuspects: [], defDiffs: [] }, "local");
    console.log("\n=== shared tables: definition differences (local vs live) ===");
    const n3 = printShared(fwd);
    if (n1 || n2 || n3) {
      console.log("\nRESULT: DRIFT FOUND");
      console.log("Safe fixes for live:   node schema-sync.js --dry-run  then  --apply");
      console.log("Safe fixes for local:  node schema-sync.js --apply-local");
      console.log("Manual items (rename / NOT NULL / DEFAULT) are listed above and are never changed automatically.");
      process.exit(1);
    }
    console.log("\nRESULT: IN SYNC — no differences.");
    process.exit(0);
  }

  // apply modes: source = local (apply-live/dry-run) or live (apply-local)
  const toLocal = MODE === "apply-local";
  const src = toLocal ? live : local;
  const dst = toLocal ? local : live;
  const srcLabel = toLocal ? "live" : "local";
  const dstLabel = toLocal ? "local" : "live";
  const d = diffSchemas(src, dst);
  console.log(`\n=== changes for ${dstLabel} (from ${srcLabel}) ===`);
  const issues = printDiff(d, srcLabel, dstLabel);
  const stmts = planSql(src, d, srcLabel, dstLabel);

  if (!stmts.length) {
    console.log(issues ? "\nNo safe automatic changes left — see manual items above." : "\nNothing to do — schema matches.");
    process.exit(issues ? 1 : 0);
  }
  console.log(`\n=== SQL (${DRY ? "dry run — nothing executed" : "applying"}) ===`);
  for (const s of stmts) console.log(`-- ${s.label}\n${s.sql};`);
  if (DRY || MODE === "dry-run") {
    console.log("\n(dry run) Re-run with --apply or --apply-local to execute.");
    process.exit(issues ? 1 : 0);
  }
  const remoteTarget = !toLocal;
  let ok = 0;
  for (const s of stmts) {
    try {
      wrangler(s.sql, remoteTarget, "write");
      console.log(`  [OK]   ${s.label}`);
      ok++;
    } catch (e) {
      console.log(`  [FAIL] ${s.label}: ${e.message.split("\n")[0]}`);
      failed = true;
    }
  }
  console.log(`\nApplied ${ok}/${stmts.length} statement(s) to ${dstLabel}.`);
  if (failed) {
    console.log("RESULT: PARTIAL — fix the failed statements above.");
    process.exit(1);
  }
  const left = diffSchemas(src, readSchema(remoteTarget));
  const manualLeft = left.renameSuspects.length + left.defDiffs.length;
  if (manualLeft) {
    console.log(`RESULT: additive sync done, but ${manualLeft} manual item(s) remain (see above).`);
    process.exit(1);
  }
  console.log("RESULT: SYNCED");
  process.exit(0);
}

main();
