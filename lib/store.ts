import "server-only";
import { FieldValue } from "firebase-admin/firestore";
import { db, firebaseReady } from "@/lib/firebase/admin";
import type { Brand, Feedback, Message, Project, Service, Settings } from "@/lib/types";

/** Firestore access for the dashboard and the website. Document ids are Firestore ids; items keep an `order`. */
export type CollectionName = "projects" | "services" | "brands" | "feedback";
export type ItemOf = { projects: Project; services: Service; brands: Brand; feedback: Feedback };

type Doc<T> = Omit<T, "id">;

export async function readAll<K extends CollectionName>(name: K): Promise<ItemOf[K][]> {
  const snap = await db().collection(name).orderBy("order").get();
  return snap.docs.map((d) => ({ ...(d.data() as Doc<ItemOf[K]>), id: d.id }) as ItemOf[K]);
}

/** Published items only, in order (uses the `live` + `order` composite index). */
export async function readLive<K extends CollectionName>(name: K): Promise<ItemOf[K][]> {
  try {
    const snap = await db().collection(name).where("live", "==", true).orderBy("order").get();
    return snap.docs.map((d) => ({ ...(d.data() as Doc<ItemOf[K]>), id: d.id }) as ItemOf[K]);
  } catch (error) {
    // 9 = FAILED_PRECONDITION: the index is still building (or not deployed yet). Filter here until it is ready.
    if ((error as { code?: number }).code !== 9) throw error;
    return (await readAll(name)).filter((item) => item.live);
  }
}

export async function readOne<K extends CollectionName>(name: K, id: string): Promise<ItemOf[K] | null> {
  const d = await db().collection(name).doc(id).get();
  return d.exists ? ({ ...(d.data() as Doc<ItemOf[K]>), id: d.id } as ItemOf[K]) : null;
}

/** New items go to the top, like the dashboard design. */
export async function createItem<K extends CollectionName>(name: K, data: Omit<ItemOf[K], "id" | "order">): Promise<string> {
  const all = await readAll(name);
  const order = all.length ? Math.min(...all.map((i) => i.order)) - 1 : 0;
  const now = new Date().toISOString();
  const ref = await db().collection(name).add({ ...data, order, createdAt: now, updatedAt: now });
  return ref.id;
}

export async function updateItem<K extends CollectionName>(name: K, id: string, data: Partial<Omit<ItemOf[K], "id" | "order">>): Promise<void> {
  await db().collection(name).doc(id).update({ ...(data as Record<string, unknown>), updatedAt: new Date().toISOString() });
}

export async function deleteItem(name: CollectionName, id: string): Promise<void> {
  await db().collection(name).doc(id).delete();
}

/** Swap an item with its neighbour and renumber the list so orders stay tidy. */
export async function moveItem(name: CollectionName, id: string, direction: "up" | "down"): Promise<void> {
  const all = await readAll(name);
  const i = all.findIndex((x) => x.id === id);
  const j = direction === "up" ? i - 1 : i + 1;
  if (i < 0 || j < 0 || j >= all.length) return;
  [all[i], all[j]] = [all[j], all[i]];
  const batch = db().batch();
  all.forEach((item, order) => batch.update(db().collection(name).doc(item.id), { order }));
  await batch.commit();
}

/* ── Messages ─────────────────────────────────────────── */

export async function readMessages(): Promise<Message[]> {
  const snap = await db().collection("messages").orderBy("createdAt", "desc").limit(500).get();
  return snap.docs.map((d) => ({ ...(d.data() as Doc<Message>), id: d.id }));
}

export async function countUnread(): Promise<number> {
  return (await db().collection("messages").where("read", "==", false).count().get()).data().count;
}

export async function countMessages(): Promise<number> {
  return (await db().collection("messages").count().get()).data().count;
}

export async function createMessage(data: Omit<Message, "id" | "status" | "read" | "notes" | "createdAt">): Promise<string> {
  const ref = await db().collection("messages").add({ ...data, createdAt: new Date().toISOString(), status: "new", read: false, notes: "" });
  return ref.id;
}

export async function updateMessage(id: string, patch: Partial<Pick<Message, "status" | "read" | "notes">>): Promise<void> {
  await db().collection("messages").doc(id).update(patch);
}

export async function deleteMessage(id: string): Promise<void> {
  await db().collection("messages").doc(id).delete();
}

/* ── Page content and settings ────────────────────────── */

/** One document each, in a collection of its own (see scripts/migrations/002-split-config.mjs). */
const configRef = (doc: "pages" | "settings") => (doc === "pages" ? db().collection("pages").doc("content") : db().collection("settings").doc("site"));

export async function readConfig<T extends Record<string, string>>(doc: "pages" | "settings"): Promise<Partial<T>> {
  let d = await configRef(doc).get();
  if (!d.exists) d = await db().collection("config").doc(doc).get(); // layout before migration 002
  return (d.exists ? (d.data() as Partial<T>) : {}) ?? {};
}

export async function writeConfig(doc: "settings", values: Settings): Promise<void> {
  await configRef(doc).set(values);
}

/** Saves some page texts: a value is written, an empty one is removed (the default shows again). Other keys are untouched. */
export async function writePageValues(values: Record<string, string>): Promise<void> {
  const patch = Object.fromEntries(Object.entries(values).map(([key, value]) => [key, value.trim() === "" ? FieldValue.delete() : value]));
  await db().collection("pages").doc("content").set(patch, { merge: true });
}

/** Back to the default for these keys. */
export async function resetPageValues(keys: string[]): Promise<void> {
  await db().collection("pages").doc("content").set(Object.fromEntries(keys.map((key) => [key, FieldValue.delete()])), { merge: true });
}

/** True once the starter content has been written (`npm run seed`); an empty list is then a real empty list. */
export async function isSeeded(): Promise<boolean> {
  const d = await db().collection("system").doc("meta").get();
  if (d.exists) return Boolean(d.data()?.seeded);
  const old = await db().collection("config").doc("meta").get(); // layout before migration 002
  return Boolean(old.exists && old.data()?.seeded);
}

export { firebaseReady };
