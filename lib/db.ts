import Database from "better-sqlite3";

const db = new Database("authify.db");

db.exec(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  role TEXT DEFAULT 'User',
  plan TEXT DEFAULT 'Free',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
`);

const columns = db.prepare("PRAGMA table_info(users)").all() as {
  name: string;
}[];

const columnNames = columns.map((column) => column.name);

if (!columnNames.includes("role")) {
  db.prepare("ALTER TABLE users ADD COLUMN role TEXT DEFAULT 'User'").run();
}

if (!columnNames.includes("plan")) {
  db.prepare("ALTER TABLE users ADD COLUMN plan TEXT DEFAULT 'Free'").run();
}

export default db;