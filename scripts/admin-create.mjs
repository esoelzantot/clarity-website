// Creates (or updates) a dashboard admin: npm run admin:create
// Asks for the email and password here, so the password never goes in a command line, a file or the repo.
import { createInterface } from "node:readline";
import { getAuth } from "firebase-admin/auth";
import { connect } from "./_firebase.mjs";

const rl = createInterface({ input: process.stdin, output: process.stdout });
const ask = (q, hidden = false) =>
  new Promise((resolve) => {
    if (hidden) {
      const write = rl._writeToOutput;
      rl._writeToOutput = (s) => (s.includes(q) ? write.call(rl, s) : write.call(rl, ""));
      rl.question(q, (a) => { rl._writeToOutput = write; process.stdout.write("\n"); resolve(a); });
    } else rl.question(q, resolve);
  });

const email = process.env.ADMIN_EMAIL || (await ask("Admin email: ")).trim();
const password = process.env.ADMIN_PASSWORD || (await ask("Password (at least 10 characters): ", true));
rl.close();
if (!/^\S+@\S+\.\S+$/.test(email)) throw new Error("That does not look like an email address.");
if (password.length < 10) throw new Error("Use at least 10 characters.");

const auth = getAuth(connect());
let user;
try {
  user = await auth.getUserByEmail(email);
  await auth.updateUser(user.uid, { password });
  console.log("Existing account found: password updated.");
} catch (error) {
  if (error.code !== "auth/user-not-found") throw error;
  user = await auth.createUser({ email, password, emailVerified: true });
  console.log("Account created.");
}
await auth.setCustomUserClaims(user.uid, { admin: true });
console.log(`${email} can now sign in at /admin/login.`);
