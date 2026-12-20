// Writes the starter content (the design's real projects, services, brands, sample reviews and texts) to Firestore.
//   npm run seed               only fills collections that are still empty
//   npm run seed -- --samples  also adds the "Sample:" messages (local work only, never production)
import { getFirestore } from "firebase-admin/firestore";
import { brandSeed } from "../content/brands.ts";
import { feedbackSeed } from "../content/feedback.ts";
import { settingDefaults } from "../content/pages.ts";
import { projectSeed } from "../content/projects.ts";
import { sampleMessages } from "../content/sample-messages.ts";
import { serviceSeed } from "../content/services.ts";
import { connect } from "./_firebase.mjs";

const withSamples = process.argv.includes("--samples");
if (withSamples && process.env.NODE_ENV === "production") throw new Error("Sample messages are never written in production.");

const db = getFirestore(connect());
const sets = {
  projects: projectSeed.filter((p) => !p.placeholder), // "Project title" entries are design samples, not content
  services: serviceSeed,
  brands: brandSeed,
  feedback: feedbackSeed,
};

for (const [name, items] of Object.entries(sets)) {
  const col = db.collection(name);
  if (!(await col.limit(1).get()).empty) { console.log(`${name}: already has content, skipped`); continue; }
  const batch = db.batch();
  const now = new Date().toISOString();
  for (const { id, ...data } of items) batch.set(col.doc(id), { ...data, createdAt: now, updatedAt: now });
  await batch.commit();
  console.log(`${name}: wrote ${items.length}`);
}

for (const [label, ref, values] of [
  ["pages/content", db.collection("pages").doc("content"), {}], // empty: every text shows its default
  ["settings/site", db.collection("settings").doc("site"), settingDefaults],
]) {
  if ((await ref.get()).exists) { console.log(`${label}: kept`); continue; }
  await ref.set(values);
  console.log(`${label}: written`);
}
await db.collection("system").doc("meta").set({ seeded: true }, { merge: true });

if (withSamples) {
  const batch = db.batch();
  for (const { id, ...data } of sampleMessages) batch.set(db.collection("messages").doc(id), data);
  await batch.commit();
  console.log(`messages: wrote ${sampleMessages.length} samples`);
}
console.log("Done.");
