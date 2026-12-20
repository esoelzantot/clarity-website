// The dashboard now edits every text of every page, under keys like "home.hero.headlineLine1".
// This copies the few values saved under the old keys (homeHeadline, statProjects ...) to the new ones.
import { FieldValue } from "firebase-admin/firestore";
import { legacyKeys } from "../../content/page-content.ts";

export const id = "004-page-content-keys";
export const description = "Copy the old page text keys (homeHeadline, statProjects ...) to the per-page keys";

export async function up({ db, say }) {
  const ref = db.collection("pages").doc("content");
  const data = (await ref.get()).data() ?? {};
  const patch = {};
  for (const [old, targets] of Object.entries(legacyKeys)) {
    const value = data[old];
    if (value === undefined) continue;
    if (typeof value === "string" && value.trim()) {
      const parts = targets.length > 1 ? value.split(/\r?\n/) : [value];
      targets.forEach((key, i) => {
        const part = (i === targets.length - 1 ? parts.slice(i).join(" ") : parts[i])?.trim();
        if (part && data[key] === undefined) patch[key] = part;
      });
    }
    patch[old] = FieldValue.delete();
  }
  if (Object.keys(patch).length === 0) return say("nothing to move");
  await ref.set(patch, { merge: true });
  say(`moved ${Object.keys(patch).filter((k) => !(k in legacyKeys)).length} values, removed ${Object.keys(legacyKeys).filter((k) => k in patch).length} old keys`);
}
