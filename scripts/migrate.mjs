// Runs the database migrations in scripts/migrations/ (oldest first) and records each one in `_migrations`.
//   npm run db:migrate   apply every migration that has not run yet
//   npm run db:status    list applied and pending migrations
// A migration is a file NNN-name.mjs exporting { id, description, up(ctx) }. It must be safe to run twice.
import { readdirSync } from "node:fs";
import { getFirestore } from "firebase-admin/firestore";
import { connect } from "./_firebase.mjs";

const statusOnly = process.argv.includes("--status");
const db = getFirestore(connect());
const dir = new URL("./migrations/", import.meta.url);

const files = readdirSync(dir).filter((f) => /^\d{3}-[\w-]+\.mjs$/.test(f)).sort();
const migrations = [];
for (const file of files) {
  const mod = await import(new URL(file, dir));
  if (mod.id !== file.replace(/\.mjs$/, "")) throw new Error(`${file}: exported id "${mod.id}" must match the file name.`);
  migrations.push(mod);
}

const log = db.collection("_migrations");
const applied = new Map((await log.get()).docs.map((d) => [d.id, d.data()]));
const pending = migrations.filter((m) => !applied.has(m.id));

if (statusOnly) {
  for (const m of migrations) console.log(`${applied.has(m.id) ? "applied" : "PENDING"}  ${m.id}  ${m.description}`);
  const unknown = [...applied.keys()].filter((id) => !migrations.some((m) => m.id === id));
  for (const id of unknown) console.log(`unknown  ${id}  (applied, but the file is missing)`);
  process.exit(0);
}

if (pending.length === 0) console.log("Database is up to date.");
for (const m of pending) {
  const started = Date.now();
  console.log(`→ ${m.id}: ${m.description}`);
  await m.up({ db, say: (text) => console.log(`    ${text}`) });
  await log.doc(m.id).set({ description: m.description, appliedAt: new Date().toISOString(), durationMs: Date.now() - started });
  await db.collection("system").doc("schema").set({ version: migrations.indexOf(m) + 1, migration: m.id, updatedAt: new Date().toISOString() }, { merge: true });
  console.log(`✓ ${m.id}`);
}
