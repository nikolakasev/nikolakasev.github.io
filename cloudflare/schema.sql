CREATE TABLE IF NOT EXISTS referrals (
  day TEXT NOT NULL,
  source TEXT NOT NULL,
  path TEXT NOT NULL,
  requests INTEGER NOT NULL,
  PRIMARY KEY(day, source, path)
) WITHOUT ROWID;
