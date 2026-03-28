import sqlite3 from 'sqlite3';
import { open, Database } from 'sqlite';

let db: Database<sqlite3.Database, sqlite3.Statement>;

export async function initDb() {
  db = await open({
    filename: './hn_logs.db',
    driver: sqlite3.Database,
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS usage_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      request_id TEXT NOT NULL,
      requested_at TEXT NOT NULL,
      filter_type TEXT NOT NULL,
      result_count INTEGER NOT NULL,
      duration_ms INTEGER NOT NULL,
      source_url TEXT NOT NULL,
      status TEXT NOT NULL
    );
  `);
}

export function getDb() {
  if (!db) {
    throw new Error('Database not initialized');
  }

  return db;
}