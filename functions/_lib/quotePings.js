// Dates of quote requests sent without files (written by functions/api/quote-ping.js, read by the
// admin analytics card). Created on first use, so there's nothing to set up.
export const MAX_PINGS_PER_DAY = 50;

export const PING_TABLE_SQL = `CREATE TABLE IF NOT EXISTS quote_pings (
  id  INTEGER PRIMARY KEY AUTOINCREMENT,
  day TEXT NOT NULL,
  at  TEXT NOT NULL
)`;
