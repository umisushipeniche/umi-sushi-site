-- Draft only. Do not deploy until capacity and access rules are approved.
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS dining_tables (
  id TEXT PRIMARY KEY,
  label TEXT NOT NULL UNIQUE,
  seats INTEGER NOT NULL CHECK (seats > 0),
  active INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0,1))
);

CREATE TABLE IF NOT EXISTS reservations (
  id TEXT PRIMARY KEY,
  idempotency_key TEXT NOT NULL UNIQUE,
  guest_name TEXT NOT NULL,
  guest_phone TEXT NOT NULL,
  local_date TEXT NOT NULL,
  local_time TEXT NOT NULL,
  start_at_utc TEXT NOT NULL,
  end_at_utc TEXT NOT NULL CHECK (end_at_utc > start_at_utc),
  party_size INTEGER NOT NULL CHECK (party_size > 0),
  notes TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','confirmed','rejected','cancelled','completed','no_show')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS reservation_tables (
  reservation_id TEXT NOT NULL REFERENCES reservations(id) ON DELETE CASCADE,
  table_id TEXT NOT NULL REFERENCES dining_tables(id),
  PRIMARY KEY (reservation_id,table_id)
);
CREATE INDEX IF NOT EXISTS reservations_time_status ON reservations(start_at_utc,end_at_utc,status);
CREATE INDEX IF NOT EXISTS reservation_tables_table ON reservation_tables(table_id);

-- No seed capacity or personal data. Before confirmation implement a single
-- atomic operation that checks active tables, summed seats, overlaps and
-- business rules; this draft schema alone does NOT prevent overbooking.
