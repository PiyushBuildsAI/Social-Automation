// Build-time helper for the Docker image: generate the Better Auth SQLite
// schema from the installed better-auth version, so the runner image can create
// the tables on a fresh persistent volume without shipping full node_modules.
import fs from "node:fs";
import Database from "better-sqlite3";
import { getMigrations } from "better-auth/db/migration";

const tempDb = process.argv[2] ?? "/tmp/docker-auth-schema.db";
const output = process.argv[3] ?? "docker-auth-schema.sql";

fs.rmSync(tempDb, { force: true });
const database = new Database(tempDb);

const { compileMigrations } = await getMigrations({
  appName: "AutoMate",
  secret: "build-only-secret-not-used-at-runtime-0123456789",
  baseURL: "http://localhost:3000",
  database,
  emailAndPassword: { enabled: true },
});

const sql = await compileMigrations();
database.close();
fs.rmSync(tempDb, { force: true });

const idempotent = sql
  .replace(/create table "/g, 'create table if not exists "')
  .replace(/create index "/g, 'create index if not exists "');

fs.writeFileSync(output, idempotent);
console.log(`[docker] wrote auth schema to ${output}`);
