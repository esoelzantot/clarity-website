// One command to set up the database: npm run db:setup
//   1. publishes firestore.rules and firestore.indexes.json to your Firebase project
//   2. runs the migrations in scripts/migrations/
//   3. fills empty collections with the starter content (never overwrites anything)
// Options: --skip-deploy   skip step 1 (rules and indexes)
//          --login         deploy with your own `firebase login` instead of the service account in .env.local
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const args = process.argv.slice(2);
const { FIREBASE_PROJECT_ID: project, FIREBASE_CLIENT_EMAIL: clientEmail, FIREBASE_PRIVATE_KEY: privateKey, FIRESTORE_EMULATOR_HOST: emulator } = process.env;
if (!project) throw new Error("FIREBASE_PROJECT_ID is not set. Put the Firebase values in .env.local first.");

const run = (cmd, cmdArgs, env = {}) => {
  const r = spawnSync(cmd, cmdArgs, { stdio: "inherit", shell: cmd === "npx" && process.platform === "win32", env: { ...process.env, ...env } });
  if (r.status !== 0) throw new Error(`"${cmd} ${cmdArgs.join(" ")}" failed.`);
};
const step = (n, text) => console.log(`\n[${n}/3] ${text}`);

step(1, "Rules and indexes");
if (args.includes("--skip-deploy") || emulator) console.log("skipped");
else {
  const deploy = ["-y", "firebase-tools@13.35.1", "deploy", "--only", "firestore:rules,firestore:indexes", "--project", project, "--non-interactive"];
  if (args.includes("--login")) run("npx", deploy);
  else {
    if (!clientEmail || !privateKey) throw new Error("FIREBASE_CLIENT_EMAIL and FIREBASE_PRIVATE_KEY are not set.");
    // The service account from .env.local is written to a temporary file for the Firebase CLI and always deleted.
    const dir = mkdtempSync(join(tmpdir(), "clarity-sa-"));
    const file = join(dir, "key.json");
    try {
      writeFileSync(file, JSON.stringify({ type: "service_account", project_id: project, client_email: clientEmail, private_key: privateKey.replace(/\\n/g, "\n") }), { mode: 0o600 });
      run("npx", deploy, { GOOGLE_APPLICATION_CREDENTIALS: file });
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }
}

step(2, "Migrations");
run(process.execPath, ["scripts/migrate.mjs"]);

step(3, "Starter content");
run(process.execPath, ["scripts/seed.mjs"]);

console.log("\nDone. Check the indexes in Firebase console > Firestore > Indexes: they show \"Building\" for a few minutes, then \"Enabled\".");
