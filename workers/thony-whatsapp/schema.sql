CREATE TABLE IF NOT EXISTS clicks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ref TEXT NOT NULL UNIQUE,
  at TEXT NOT NULL,
  visitor TEXT,
  page TEXT,
  slug TEXT,
  label TEXT,
  referrer TEXT,
  source TEXT,
  utm TEXT,
  city TEXT,
  region TEXT,
  country TEXT,
  device TEXT,
  ua TEXT,
  msg TEXT
);
CREATE INDEX IF NOT EXISTS idx_clicks_at ON clicks(at);
CREATE INDEX IF NOT EXISTS idx_clicks_visitor ON clicks(visitor);

CREATE TABLE IF NOT EXISTS chats (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ref TEXT NOT NULL,
  at TEXT NOT NULL,
  phone TEXT,
  name TEXT,
  text TEXT,
  msg_id TEXT UNIQUE,
  provider TEXT
);
CREATE INDEX IF NOT EXISTS idx_chats_ref ON chats(ref);
