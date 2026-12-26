-- W Firm Biology lab — cohort memory store (Cloudflare D1)
CREATE TABLE IF NOT EXISTS lab_memory (
  id         TEXT PRIMARY KEY,
  data       TEXT NOT NULL,
  updated_at INTEGER NOT NULL
);

-- Daily usage counts for the limits in src/index.js. Visitors appear only as a one-way daily tag.
CREATE TABLE IF NOT EXISTS usage_count (
  day    TEXT NOT NULL,
  bucket TEXT NOT NULL,
  used   INTEGER NOT NULL,
  PRIMARY KEY (day, bucket)
);
