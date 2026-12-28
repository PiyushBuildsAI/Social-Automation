// Container start helper: make sure the SQLite auth database has the Better
// Auth tables before the Next.js server starts. Safe to run on every start:
// all statements are CREATE ... IF NOT EXISTS.
import fs from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";

const dbFile =
  process.env.AUTH_DB_FILE ?? path.join(process.cwd(), "data", "automate.auth.db");
const schemaFile =
  process.env.AUTH_SCHEMA_FILE ?? path.join(process.cwd(), "docker-auth-schema.sql");

fs.mkdirSync(path.dirname(dbFile), { recursive: true });
const schema = fs
  .readFileSync(schemaFile, "utf8")
  .replace(/create table "/g, 'create table if not exists "')
  .replace(/create index "/g, 'create index if not exists "');

const db = new Database(dbFile);
try {
  db.exec(schema);
} finally {
  db.close();
}
console.log("[docker] auth database ready");
