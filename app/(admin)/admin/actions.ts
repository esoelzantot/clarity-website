"use server";

import { revalidatePath } from "next/cache";
import { assertAdmin, sendPasswordReset, signIn, signOut } from "@/lib/auth";
import { firebaseReady } from "@/lib/firebase/admin";
import { allow, clientIp } from "@/lib/rate-limit";
import { contentDefaults, contentPages } from "@/content/page-content";
import { collectionSchemas, loginSchema, messagePatchSchema, pageContentSchema, settingsSchema } from "@/lib/schemas";
import * as store from "@/lib/store";
import type { CollectionName } from "@/lib/store";
import type { Message } from "@/lib/types";
import { redirect } from "next/navigation";

export type ActionResult = { ok: boolean; message?: string; errors?: Record<string, string> };
const done = (message: string): ActionResult => ({ ok: true, message });
const failed = (message: string): ActionResult => ({ ok: false, message });

const fieldErrors = (issues: { path: PropertyKey[]; message: string }[]): ActionResult => {
  const errors: Record<string, string> = {};
  for (const i of issues) if (typeof i.path[0] === "string" && !errors[i.path[0]]) errors[i.path[0]] = i.message;
  return { ok: false, message: "Check the highlighted fields.", errors };
};

/** What changed on the dashboard must show on the website straight away. */
const refresh = () => {
  revalidatePath("/", "layout");
};

const isCollection = (v: string): v is CollectionName => v in collectionSchemas;
const isId = (v: string) => /^[\w-]{1,40}$/.test(v);

const slugify = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "project";

/* ── Sign in / out ────────────────────────────────────── */

export async function loginAction(_prev: ActionResult, formData: FormData): Promise<ActionResult> {
  const parsed = loginSchema.safeParse({ email: formData.get("email"), password: formData.get("password"), remember: formData.get("remember") });
  if (!parsed.success) return fieldErrors(parsed.error.issues);
  if (!firebaseReady()) return failed("The dashboard is not connected to Firebase yet.");

  const { email, password, remember } = parsed.data;
  const ip = await clientIp();
  const allowed = (await allow(`login-ip:${ip}`, 20, 15 * 60_000)) && (await allow(`login:${ip}:${email.toLowerCase()}`, 5, 15 * 60_000));
  if (!allowed) return failed("Too many attempts. Try again in a few minutes.");

  try {
    if (!(await signIn(email, password, remember))) return failed("Incorrect email or password.");
  } catch (error) {
    console.error("[admin] sign-in failed", error);
    return failed("Sign-in is unavailable right now. Try again in a moment.");
  }
  return done("Signed in.");
}

export async function resetPasswordAction(_prev: ActionResult, formData: FormData): Promise<ActionResult> {
  const email = String(formData.get("email") ?? "").trim();
  const parsed = loginSchema.shape.email.safeParse(email);
  if (!parsed.success) return failed("Enter your email address above first.");
  if (!firebaseReady()) return failed("The dashboard is not connected to Firebase yet.");
  if (await allow(`reset:${await clientIp()}`, 3, 60 * 60_000)) {
    try {
      await sendPasswordReset(parsed.data);
    } catch (error) {
      console.error("[admin] password reset failed", error);
    }
  }
  // Same answer whether or not the address has an account.
  return done("If that address has an account, a reset link is on its way.");
}

export async function signOutAction(): Promise<void> {
  await signOut();
  redirect("/admin/login");
}

/* ── Projects, services, brands, feedback ─────────────── */

export async function saveItemAction(collection: string, id: string, _prev: ActionResult, formData: FormData): Promise<ActionResult> {
  await assertAdmin();
  if (!isCollection(collection) || (id && !isId(id))) return failed("Unknown item.");

  const parsed = collectionSchemas[collection].safeParse(Object.fromEntries(formData));
  if (!parsed.success) return fieldErrors(parsed.error.issues);
  const data = parsed.data as Record<string, unknown>;

  if (id) {
    if (!(await store.readOne(collection, id))) return failed("That item no longer exists.");
    await store.updateItem(collection, id, data);
  } else if (collection === "projects") {
    const taken = new Set((await store.readAll("projects")).map((p) => p.slug));
    const base = slugify(String(data.title));
    let slug = base;
    for (let n = 2; taken.has(slug); n++) slug = `${base}-${n}`;
    await store.createItem("projects", { ...data, slug } as never);
  } else {
    await store.createItem(collection, data as never);
  }
  refresh();
  return done(id ? "Saved" : "Added");
}

export async function deleteItemAction(collection: string, id: string): Promise<ActionResult> {
  await assertAdmin();
  if (!isCollection(collection) || !isId(id)) return failed("Unknown item.");
  await store.deleteItem(collection, id);
  refresh();
  return done("Deleted");
}

export async function moveItemAction(collection: string, id: string, direction: "up" | "down"): Promise<ActionResult> {
  await assertAdmin();
  if (!isCollection(collection) || !isId(id) || (direction !== "up" && direction !== "down")) return failed("Unknown item.");
  await store.moveItem(collection, id, direction);
  refresh();
  return done("Order updated");
}

/* ── Messages ─────────────────────────────────────────── */

export async function updateMessageAction(id: string, patch: Partial<Pick<Message, "status" | "read" | "notes">>): Promise<ActionResult> {
  await assertAdmin();
  const parsed = messagePatchSchema.safeParse(patch);
  if (!isId(id) || !parsed.success) return failed("Could not update the message.");
  await store.updateMessage(id, parsed.data);
  revalidatePath("/admin", "layout");
  return done("Saved");
}

export async function deleteMessageAction(id: string): Promise<ActionResult> {
  await assertAdmin();
  if (!isId(id)) return failed("Unknown message.");
  await store.deleteMessage(id);
  revalidatePath("/admin", "layout");
  return done("Message deleted");
}

/* ── Page content and settings ────────────────────────── */

export async function saveContentAction(kind: string, _prev: ActionResult, formData: FormData): Promise<ActionResult> {
  await assertAdmin();
  if (kind !== "settings") return failed("Unknown form.");
  const parsed = settingsSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return fieldErrors(parsed.error.issues);
  await store.writeConfig(kind, parsed.data);
  refresh();
  return done("Saved");
}

/** Saves every text of one page. Empty fields go back to their default. */
export async function savePageContentAction(pageId: string, _prev: ActionResult, formData: FormData): Promise<ActionResult> {
  await assertAdmin();
  const page = contentPages.find((p) => p.id === pageId);
  if (!page) return failed("Unknown page.");
  const parsed = pageContentSchema(page.id).safeParse(Object.fromEntries(formData));
  if (!parsed.success) return fieldErrors(parsed.error.issues);
  // Only what differs from the default is stored; an empty or unchanged field goes back to following the default.
  const changed = Object.fromEntries(Object.entries(parsed.data).map(([key, value]) => [key, value === contentDefaults[key] ? "" : value]));
  await store.writePageValues(changed);
  refresh();
  return done(`${page.name} saved`);
}

export async function resetPageContentAction(pageId: string): Promise<ActionResult> {
  await assertAdmin();
  const page = contentPages.find((p) => p.id === pageId);
  if (!page) return failed("Unknown page.");
  await store.resetPageValues(page.sections.flatMap((s) => s.fields.map((f) => f.key)));
  refresh();
  return done(`${page.name} reset to defaults`);
}
