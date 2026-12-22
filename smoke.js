#!/usr/bin/env node
// PAIN AUTH — smoke test (no dependencies; Node 18+)
//
// Usage:
//   node smoke.js                 # check live + local
//   node smoke.js --live          # live only
//   node smoke.js --local         # local only (fails if local server is down)
//   node smoke.js --live --local  # same as default
//   LIVE_URL=... LOCAL_URL=... node smoke.js
//
// It sends only safe invalid payloads ({}), so it never changes data.
// Exit code: 0 = all checks passed, 1 = at least one check failed.

const LIVE_URL = (process.env.LIVE_URL || "https://painxtools.dpdns.org").replace(/\/+$/, "");
const LOCAL_URL = (process.env.LOCAL_URL || "http://127.0.0.1:8787").replace(/\/+$/, "");
const TIMEOUT_MS = 15000;

const args = new Set(process.argv.slice(2));
const wantLive = args.has("--live");
const wantLocal = args.has("--local");
const explicitLocal = wantLocal && !wantLive;
const runLive = wantLive || !wantLocal;
const runLocal = wantLocal || !wantLive;

// ---- pages ----------------------------------------------------------------
// Home page must load and still contain the key UI markers.
const PAGES = [
  { path: "/", must: ['id="fgate"', "plan-hl", "awstat"] },
  { path: "/user" },
  { path: "/register" },
  { path: "/docs" },
  { path: "/faq" },
  { path: "/status" },
  { path: "/themes" },
  { path: "/changelog" },
];

// ---- API routes -----------------------------------------------------------
// Every route gets an empty JSON body. expect: "ok" = healthy service,
// "reject" = must answer 200 JSON with ok:false + a message.
const API = [
  { path: "/api/online", expect: "ok" },
  { path: "/api/healthcheck", expect: "ok", extra: (j) => (j.db === true && j.kv === true) || "db/kv not true" },
  { path: "/api/reg/email", expect: "reject" },
  { path: "/api/reg/verify", expect: "reject" },
  { path: "/api/pass/forgot", expect: "reject" },
  { path: "/api/pass/reset", expect: "reject" },
  { path: "/api/key-status", expect: "reject" },
  { path: "/api/keycheck", expect: "reject" },
  { path: "/api/login", expect: "reject" },
  { path: "/api/validate", expect: "reject" },
  { path: "/api/unlock", expect: "reject" },
  { path: "/api/register", expect: "reject" },
  { path: "/api/notify", expect: "reject" },
];

let pass = 0;
let fail = 0;
let warn = 0;
const failures = [];

function short(body, n = 110) {
  const s = String(body || "").replace(/\s+/g, " ").trim();
  return s.length > n ? s.slice(0, n) + "…" : s;
}

async function req(url, opts = {}) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, { ...opts, signal: ctrl.signal, redirect: "manual" });
    const text = await res.text();
    return { status: res.status, ct: res.headers.get("content-type") || "", text };
  } finally {
    clearTimeout(timer);
  }
}

function result(kind, name, detail) {
  const tag = kind === "PASS" ? "PASS" : kind === "WARN" ? "WARN" : "FAIL";
  console.log(`  [${tag}] ${name}${detail ? " — " + detail : ""}`);
  if (kind === "PASS") pass++;
  else if (kind === "WARN") warn++;
  else {
    fail++;
    failures.push(`${name}${detail ? " — " + detail : ""}`);
  }
}

async function checkTarget(label, base, isExplicit) {
  console.log(`\n=== ${label}: ${base} ===`);

  // Server reachable at all?
  try {
    await req(base + "/");
  } catch (e) {
    if (isExplicit || label === "LIVE") {
      result("FAIL", "server", `not reachable (${e.name === "AbortError" ? "timeout" : e.message})`);
    } else {
      result("WARN", "server", `not reachable — local dev server is probably off; skipped ${PAGES.length + API.length} checks`);
    }
    return;
  }

  // Pages
  for (const p of PAGES) {
    try {
      const r = await req(base + p.path);
      if (r.status !== 200) {
        result("FAIL", `GET ${p.path}`, `HTTP ${r.status} (expected 200) ${short(r.text, 80)}`);
        continue;
      }
      if (!/text\/html/i.test(r.ct)) {
        result("FAIL", `GET ${p.path}`, `content-type is ${r.ct || "empty"}, expected text/html`);
        continue;
      }
      if (r.text.length < 500) {
        result("FAIL", `GET ${p.path}`, `page too short (${r.text.length} chars)`);
        continue;
      }
      const miss = (p.must || []).filter((m) => !r.text.includes(m));
      if (miss.length) {
        result("FAIL", `GET ${p.path}`, `missing marker(s): ${miss.join(", ")}`);
        continue;
      }
      result("PASS", `GET ${p.path}`, `200, ${Math.round(r.text.length / 1024)}KB`);
    } catch (e) {
      result("FAIL", `GET ${p.path}`, e.name === "AbortError" ? "timeout" : e.message);
    }
  }

  // API routes
  for (const a of API) {
    try {
      const r = await req(base + a.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "{}",
      });
      if (r.status !== 200) {
        result("FAIL", `POST ${a.path}`, `HTTP ${r.status} (expected 200) ${short(r.text, 90)}`);
        continue;
      }
      let j;
      try {
        j = JSON.parse(r.text);
      } catch {
        result("FAIL", `POST ${a.path}`, `response is not JSON: ${short(r.text, 80)}`);
        continue;
      }
      if (a.expect === "ok") {
        if (j.ok !== true) {
          result("FAIL", `POST ${a.path}`, `ok is not true: ${short(r.text, 90)}`);
          continue;
        }
        if (a.extra) {
          const why = a.extra(j);
          if (why !== true) {
            result("FAIL", `POST ${a.path}`, `bad health: ${why}`);
            continue;
          }
        }
        result("PASS", `POST ${a.path}`, "200 ok");
      } else {
        if (j.ok !== false || !j.msg) {
          result("FAIL", `POST ${a.path}`, `expected validation error, got: ${short(r.text, 90)}`);
          continue;
        }
        result("PASS", `POST ${a.path}`, `200 rejected — "${short(j.msg, 60)}"`);
      }
    } catch (e) {
      result("FAIL", `POST ${a.path}`, e.name === "AbortError" ? "timeout" : e.message);
    }
  }
}

(async () => {
  console.log("PAIN AUTH smoke test — safe invalid payloads only ({})");
  if (runLive) await checkTarget("LIVE", LIVE_URL, false);
  if (runLocal) await checkTarget("LOCAL", LOCAL_URL, explicitLocal);
  console.log(`\nSummary: ${pass} passed, ${fail} failed${warn ? `, ${warn} warning(s)` : ""}`);
  if (fail > 0) {
    console.log("\nFAILED CHECKS:");
    for (const f of failures) console.log("  [X] " + f);
    console.log(`RESULT: FAILED — ${fail} check(s) failed.`);
    process.exit(1);
  }
  console.log("RESULT: OK");
})();
