-- One row per logbook. There is no email or password: a passkey or the backup code opens it.
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  code_hash TEXT UNIQUE,
  created INTEGER NOT NULL
);

CREATE TABLE passkeys (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  public_key TEXT NOT NULL,
  counter INTEGER NOT NULL,
  transports TEXT NOT NULL,
  created INTEGER NOT NULL
);
CREATE INDEX passkeys_by_user ON passkeys (user_id);

-- Sessions and backup codes are kept only as hashes, so a copy of the database opens nothing.
CREATE TABLE sessions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  expires INTEGER NOT NULL
);
CREATE INDEX sessions_by_user ON sessions (user_id);
CREATE INDEX sessions_by_expiry ON sessions (expires);

-- Passkey requests waiting for an answer. Each can be answered once.
CREATE TABLE challenges (
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL,
  user_id TEXT,
  name TEXT,
  expires INTEGER NOT NULL
);
CREATE INDEX challenges_by_expiry ON challenges (expires);

CREATE TABLE ships (
  user_id TEXT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  mmsi INTEGER NOT NULL,
  ship TEXT NOT NULL,
  saved INTEGER NOT NULL,
  PRIMARY KEY (user_id, mmsi)
) WITHOUT ROWID;

CREATE TABLE sightings (
  user_id TEXT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  id TEXT NOT NULL,
  mmsi INTEGER NOT NULL,
  seen INTEGER NOT NULL,
  place TEXT NOT NULL,
  note TEXT NOT NULL,
  ship TEXT NOT NULL,
  PRIMARY KEY (user_id, id)
) WITHOUT ROWID;
