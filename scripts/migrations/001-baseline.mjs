// Every managed item gets a boolean `live` and a numeric `order`, so the site and the dashboard can rely on them.
export const id = "001-baseline";
export const description = "Give every project, service, brand and feedback item a `live` flag and an `order`";

export async function up({ db, say }) {
  for (const name of ["projects", "services", "brands", "feedback"]) {
    const docs = (await db.collection(name).get()).docs;
    const sorted = [...docs].sort((a, b) => (a.get("order") ?? Infinity) - (b.get("order") ?? Infinity) || a.id.localeCompare(b.id));
    let fixed = 0;
    for (let i = 0; i < sorted.length; i += 400) {
      const batch = db.batch();
      sorted.slice(i, i + 400).forEach((doc, j) => {
        const patch = {};
        if (typeof doc.get("live") !== "boolean") patch.live = true;
        if (typeof doc.get("order") !== "number") patch.order = i + j;
        if (Object.keys(patch).length) { batch.update(doc.ref, patch); fixed++; }
      });
      await batch.commit();
    }
    say(`${name}: ${docs.length} items, ${fixed} fixed`);
  }
}
