import "server-only";
import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { db, firebaseReady } from "@/lib/firebase/admin";

/** The caller's IP as the host reports it. Used only as a throttle key. */
export async function clientIp(): Promise<string> {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
}

const memory = new Map<string, { count: number; resetAt: number }>();

/**
 * Fixed-window counter. Returns true when the call is allowed. Counts live in Firestore (functions do not
 * share memory); without Firebase (local work) an in-process map is used.
 */
export async function allow(key: string, limit: number, windowMs: number): Promise<boolean> {
  const now = Date.now();
  if (!firebaseReady()) {
    const hit = memory.get(key);
    if (!hit || hit.resetAt <= now) {
      memory.set(key, { count: 1, resetAt: now + windowMs });
      return true;
    }
    return ++hit.count <= limit;
  }
  const ref = db().collection("rateLimits").doc(createHash("sha256").update(key).digest("hex"));
  return db().runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const data = snap.data() as { count: number; resetAt: number } | undefined;
    if (!data || data.resetAt <= now) {
      tx.set(ref, { count: 1, resetAt: now + windowMs });
      return true;
    }
    tx.update(ref, { count: data.count + 1 });
    return data.count + 1 <= limit;
  });
}
