import "server-only";
import { db, firebaseReady } from "@/lib/firebase/admin";
import type { Brand, Feedback, Message, PageContent, Project, Service, Settings } from "@/lib/types";

/** Firestore access for the dashboard and the website. Document ids are Firestore ids; items keep an `order`. */
export type CollectionName = "projects" | "services" | "brands" | "feedback";
export type ItemOf = { projects: Project; services: Service; brands: Brand; feedback: Feedback };

type Doc<T> = Omit<T, "id">;

export async function readAll<K extends CollectionName>(name: K): Promise<ItemOf[K][]> {
  const snap = await db().collection(name).get();
  const items = snap.docs.map((d) => ({ ...(d.data() as Doc<ItemOf[K]>), id: d.id }) as ItemOf[K]);
  return items.sort((a, b) => a.order - b.order);
}

export async function readOne<K extends CollectionName>(name: K, id: string): Promise<ItemOf[K] | null> {
  const d = await db().collection(name).doc(id).get();
  return d.exists ? ({ ...(d.data() as Doc<ItemOf[K]>), id: d.id } as ItemOf[K]) : null;
}

/** New items go to the top, like the dashboard design. */
export async function createItem<K extends CollectionName>(name: K, data: Omit<ItemOf[K], "id" | "order">): Promise<string> {
  const all = await readAll(name);
  const order = all.length ? Math.min(...all.map((i) => i.order)) - 1 : 0;
  const ref = await db().collection(name).add({ ...data, order });
  return ref.id;
}

export async function updateItem<K extends CollectionName>(name: K, id: string, data: Partial<Omit<ItemOf[K], "id" | "order">>): Promise<void> {
  await db().collection(name).doc(id).update(data as Record<string, unknown>);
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

export async function readConfig<T extends Record<string, string>>(doc: "pages" | "settings"): Promise<Partial<T>> {
  const d = await db().collection("config").doc(doc).get();
  return (d.exists ? (d.data() as Partial<T>) : {}) ?? {};
}

export async function writeConfig(doc: "pages" | "settings", values: PageContent | Settings): Promise<void> {
  await db().collection("config").doc(doc).set(values);
}

/** True once the starter content has been written (`npm run seed`); an empty list is then a real empty list. */
export async function isSeeded(): Promise<boolean> {
  const d = await db().collection("config").doc("meta").get();
  return Boolean(d.exists && d.data()?.seeded);
}

export { firebaseReady };
