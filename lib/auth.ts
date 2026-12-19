import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { adminAuth } from "@/lib/firebase/admin";

/*
 * Email + password sign-in with Firebase Auth, then a Firebase session cookie (httpOnly, SameSite=Lax,
 * Secure in production). Only users with the custom claim `admin: true` get in — set it with
 * `npm run admin:create`. Every server action and every admin page re-checks the cookie on the server.
 */
const COOKIE = process.env.NODE_ENV === "production" ? "__Host-clarity-session" : "clarity-session";
const DAY = 24 * 60 * 60 * 1000;

export const SESSION_COOKIE = COOKIE;
export type Admin = { uid: string; email: string };

const identityBase = () => {
  const emulator = process.env.FIREBASE_AUTH_EMULATOR_HOST;
  return `${emulator ? `http://${emulator}/` : "https://"}identitytoolkit.googleapis.com/v1`;
};
const apiKey = () => process.env.FIREBASE_WEB_API_KEY || (process.env.FIREBASE_AUTH_EMULATOR_HOST ? "emulator" : "");

async function identity(path: string, body: Record<string, unknown>): Promise<{ ok: boolean; json: Record<string, unknown> }> {
  const key = apiKey();
  if (!key) throw new Error("FIREBASE_WEB_API_KEY is missing.");
  const res = await fetch(`${identityBase()}/${path}?key=${key}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10_000),
  });
  return { ok: res.ok, json: (await res.json().catch(() => ({}))) as Record<string, unknown> };
}

/** Checks the password with Firebase, then starts a session. Returns false for any failure (no detail leaks). */
export async function signIn(email: string, password: string, remember: boolean): Promise<boolean> {
  const { ok, json } = await identity("accounts:signInWithPassword", { email, password, returnSecureToken: true });
  if (!ok || typeof json.idToken !== "string") return false;
  const decoded = await (await adminAuth()).verifyIdToken(json.idToken).catch(() => null);
  if (!decoded || decoded.admin !== true) return false;

  const expiresIn = remember ? 14 * DAY : DAY / 2; // Firebase allows 5 minutes to 14 days
  const session = await (await adminAuth()).createSessionCookie(json.idToken, { expiresIn });
  (await cookies()).set(COOKIE, session, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    ...(remember ? { maxAge: expiresIn / 1000 } : {}), // otherwise a browser-session cookie
  });
  return true;
}

/** Expires the cookie with the same attributes it was set with (a `__Host-` cookie is ignored without `Secure`). */
export async function signOut(): Promise<void> {
  (await cookies()).set(COOKIE, "", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 0 });
}

/** Asks Firebase to email a password reset link. The caller never learns whether the address exists. */
export async function sendPasswordReset(email: string): Promise<void> {
  await identity("accounts:sendOobCode", { requestType: "PASSWORD_RESET", email });
}

/** The signed-in admin, or null. Cached for the duration of one request. */
export const getAdmin = cache(async (): Promise<Admin | null> => {
  const session = (await cookies()).get(COOKIE)?.value;
  if (!session) return null;
  try {
    const decoded = await (await adminAuth()).verifySessionCookie(session, true);
    return decoded.admin === true && decoded.email ? { uid: decoded.uid, email: decoded.email } : null;
  } catch {
    return null;
  }
});

/** For admin pages: send visitors who are not signed in to the login screen. */
export async function requireAdmin(): Promise<Admin> {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}

/** For server actions: stop right here unless an admin is signed in. */
export async function assertAdmin(): Promise<Admin> {
  const admin = await getAdmin();
  if (!admin) throw new Error("Not signed in.");
  return admin;
}
