import "server-only";
import { cert, getApps, initializeApp, type App } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

/**
 * Firebase on the server (Admin SDK). Credentials come from environment variables, never from the repo:
 *   FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY   (service account)
 *   FIREBASE_WEB_API_KEY                                                  (email + password sign-in)
 * For local work, FIRESTORE_EMULATOR_HOST / FIREBASE_AUTH_EMULATOR_HOST point at the emulators instead.
 */
export function firebaseReady(): boolean {
  const { FIREBASE_PROJECT_ID: id, FIREBASE_CLIENT_EMAIL: mail, FIREBASE_PRIVATE_KEY: key, FIRESTORE_EMULATOR_HOST: emulator } = process.env;
  return Boolean(id && ((mail && key) || emulator));
}

function app(): App {
  const existing = getApps()[0];
  if (existing) return existing;
  const { FIREBASE_PROJECT_ID: projectId, FIREBASE_CLIENT_EMAIL: clientEmail, FIREBASE_PRIVATE_KEY: privateKey } = process.env;
  if (!projectId) throw new Error("Firebase is not configured (FIREBASE_PROJECT_ID is missing).");
  if (clientEmail && privateKey) {
    // Hosting dashboards store the key with literal "\n" sequences.
    return initializeApp({ projectId, credential: cert({ projectId, clientEmail, privateKey: privateKey.replace(/\\n/g, "\n") }) });
  }
  return initializeApp({ projectId }); // emulators need no credential
}

export const db = () => getFirestore(app());
/**
 * Loaded on demand: firebase-admin/auth pulls in jwks-rsa -> jose (ES module only). Importing it at the top would
 * make every page that reads Firestore load it too, so a problem there would take down the whole public site.
 */
export const adminAuth = async () => (await import("firebase-admin/auth")).getAuth(app());
