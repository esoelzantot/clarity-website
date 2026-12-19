// Adds `createdAt` / `updatedAt` to managed items (taken from Firestore's own document times) and
// makes sure every message has the status, read and notes fields the dashboard expects.
export const id = "003-timestamps";
export const description = "Backfill createdAt/updatedAt on content items and default status/read/notes on messages";

export async function up({ db, say }) {
  for (const name of ["projects", "services", "brands", "feedback"]) {
    const docs = (await db.collection(name).get()).docs.filter((d) => !d.get("createdAt") || !d.get("updatedAt"));
    for (let i = 0; i < docs.length; i += 400) {
      const batch = db.batch();
      for (const doc of docs.slice(i, i + 400)) {
        batch.update(doc.ref, {
          createdAt: doc.get("createdAt") ?? doc.createTime.toDate().toISOString(),
          updatedAt: doc.get("updatedAt") ?? doc.updateTime.toDate().toISOString(),
        });
      }
      await batch.commit();
    }
    say(`${name}: ${docs.length} updated`);
  }

  const messages = (await db.collection("messages").get()).docs;
  let fixed = 0;
  for (let i = 0; i < messages.length; i += 400) {
    const batch = db.batch();
    for (const doc of messages.slice(i, i + 400)) {
      const patch = {};
      if (!doc.get("status")) patch.status = "new";
      if (typeof doc.get("read") !== "boolean") patch.read = false;
      if (typeof doc.get("notes") !== "string") patch.notes = "";
      if (!doc.get("createdAt")) patch.createdAt = doc.createTime.toDate().toISOString();
      if (Object.keys(patch).length) { batch.update(doc.ref, patch); fixed++; }
    }
    await batch.commit();
  }
  say(`messages: ${messages.length} checked, ${fixed} fixed`);
}
