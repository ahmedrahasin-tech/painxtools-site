-- Local preview schema for pain-auth (rebuilt from queries in worker.js)
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE,
  password TEXT,
  expires TEXT,
  email TEXT,
  pwhash TEXT,
  hwid TEXT,
  banned INTEGER DEFAULT 0,
  app TEXT,
  version TEXT,
  first_seen TEXT,
  last_seen TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  cracks INTEGER DEFAULT 0
);
CREATE TABLE IF NOT EXISTS keys (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  key TEXT UNIQUE,
  expires TEXT,
  note TEXT,
  created TEXT DEFAULT (datetime('now')),
  banned INTEGER DEFAULT 0,
  hwid TEXT,
  last_seen TEXT
);
CREATE TABLE IF NOT EXISTS logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ts TEXT DEFAULT (datetime('now')),
  event TEXT,
  detail TEXT,
  ip TEXT
);
CREATE TABLE IF NOT EXISTS limits (
  key TEXT PRIMARY KEY,
  cnt INTEGER DEFAULT 0
);
CREATE TABLE IF NOT EXISTS settings (
  name TEXT PRIMARY KEY,
  value TEXT
);
CREATE TABLE IF NOT EXISTS pending (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT,
  code TEXT,
  purpose TEXT,
  data TEXT,
  expires_at TEXT,
  attempts INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS notices (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ts TEXT DEFAULT (datetime('now')),
  kind TEXT, title TEXT, body TEXT, url TEXT, src TEXT
);
CREATE TABLE IF NOT EXISTS devices (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL, hwid TEXT NOT NULL, device TEXT, app TEXT, ip TEXT,
  first_seen TEXT DEFAULT (datetime('now')), last_seen TEXT
);
CREATE TABLE IF NOT EXISTS user_apps (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL, app TEXT NOT NULL, expires TEXT,
  first_seen TEXT, last_seen TEXT, UNIQUE(username, app)
);
CREATE TABLE IF NOT EXISTS heal_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ts TEXT, trigger TEXT, ok INTEGER, detail TEXT
);
CREATE TABLE IF NOT EXISTS tickets (
  id INTEGER PRIMARY KEY AUTOINCREMENT, ch TEXT UNIQUE, name TEXT, user TEXT, did TEXT,
  status TEXT DEFAULT 'open', msgs INTEGER DEFAULT 0, last_ts TEXT, preview TEXT
);
CREATE TABLE IF NOT EXISTS subs (
  id INTEGER PRIMARY KEY AUTOINCREMENT, user TEXT NOT NULL, app TEXT NOT NULL,
  ts TEXT DEFAULT (datetime('now')), UNIQUE(user, app)
);
CREATE TABLE IF NOT EXISTS giveaways (
  id INTEGER PRIMARY KEY AUTOINCREMENT, msg TEXT, ch TEXT, prize TEXT, ends TEXT,
  status TEXT DEFAULT 'open', winner TEXT, entries INTEGER DEFAULT 0, bonus INTEGER DEFAULT 100
);
CREATE TABLE IF NOT EXISTS gw_entries (
  id INTEGER PRIMARY KEY AUTOINCREMENT, gw INTEGER, user TEXT,
  ts TEXT DEFAULT (datetime('now')), UNIQUE(gw, user)
);
CREATE TABLE IF NOT EXISTS modlog (
  id INTEGER PRIMARY KEY AUTOINCREMENT, ts TEXT DEFAULT (datetime('now')),
  action TEXT, target TEXT, reason TEXT, actor TEXT
);
CREATE TABLE IF NOT EXISTS referrals (
  id INTEGER PRIMARY KEY AUTOINCREMENT, ref TEXT NOT NULL, ip TEXT,
  ts TEXT DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS comments (
  id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT NOT NULL, body TEXT NOT NULL,
  ts TEXT DEFAULT (datetime('now')), likes INTEGER DEFAULT 0
);
CREATE TABLE IF NOT EXISTS notify_emails (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL,
  discord TEXT DEFAULT '',
  plan TEXT NOT NULL,
  ip TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT,
  UNIQUE(email, plan)
);
INSERT OR IGNORE INTO settings (name, value) VALUES ('regOpen', '1');
INSERT OR IGNORE INTO settings (name, value) VALUES ('regDays', '15');
