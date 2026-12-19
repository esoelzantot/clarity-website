// Builds .env.local from a Firebase service-account key file: npm run env:firebase -- path/to/key.json
// Reads the key on this machine only and never prints it. Add --force to replace an existing .env.local.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { createInterface } from "node:readline";

const args = process.argv.slice(2);
const force = args.includes("--force");
const keyPath = args.find((a) => !a.startsWith("--"));
if (!keyPath) throw new Error("Usage: npm run env:firebase -- path/to/service-account-key.json");
if (existsSync(".env.local") && !force) throw new Error(".env.local already exists. Run again with --force to replace it.");

const key = JSON.parse(readFileSync(keyPath, "utf8"));
for (const field of ["project_id", "client_email", "private_key"]) {
  if (!key[field]) throw new Error(`The key file has no "${field}". Is it a service-account key?`);
}

const rl = createInterface({ input: process.stdin, output: process.stdout });
const webKey = (await new Promise((r) => rl.question("Web API key (Project settings > General): ", r))).trim();
rl.close();
if (!/^AIza[\w-]{30,}$/.test(webKey)) throw new Error("That does not look like a Firebase Web API key (it starts with AIza).");

const lines = [
  "NEXT_PUBLIC_SITE_URL=http://localhost:3000",
  `FIREBASE_PROJECT_ID=${key.project_id}`,
  `FIREBASE_CLIENT_EMAIL=${key.client_email}`,
  `FIREBASE_PRIVATE_KEY="${key.private_key.replace(/\n/g, "\\n")}"`,
  `FIREBASE_WEB_API_KEY=${webKey}`,
  "",
];
writeFileSync(".env.local", lines.join("\n"), { mode: 0o600 });
console.log(`Wrote .env.local for project "${key.project_id}". Nothing was printed or committed.`);
