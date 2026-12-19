// `config` held three unrelated documents. Each now lives in a collection of its own:
//   config/settings -> settings/site     config/pages -> pages/content     config/meta -> system/meta
export const id = "002-split-config";
export const description = "Move config/settings, config/pages and config/meta into settings, pages and system";

const moves = [
  ["settings", "settings", "site"],
  ["pages", "pages", "content"],
  ["meta", "system", "meta"],
];

export async function up({ db, say }) {
  for (const [from, toCollection, toDoc] of moves) {
    const source = db.collection("config").doc(from);
    const snap = await source.get();
    if (!snap.exists) { say(`config/${from}: nothing to move`); continue; }
    const target = db.collection(toCollection).doc(toDoc);
    if (!(await target.get()).exists) await target.set(snap.data());
    else say(`${toCollection}/${toDoc} already exists, kept as it is`);
    await source.delete();
    say(`config/${from} -> ${toCollection}/${toDoc}`);
  }
}
