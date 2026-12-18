// Shared by the admin scripts: connects with the same environment variables the app uses.
import { cert, getApps, initializeApp } from "firebase-admin/app";

export function connect() {
  const { FIREBASE_PROJECT_ID: projectId, FIREBASE_CLIENT_EMAIL: clientEmail, FIREBASE_PRIVATE_KEY: privateKey, FIRESTORE_EMULATOR_HOST: emulator } = process.env;
  if (!projectId) throw new Error("FIREBASE_PROJECT_ID is not set. Put the Firebase values in .env.local (see .env.example).");
  if (!emulator && !(clientEmail && privateKey)) throw new Error("FIREBASE_CLIENT_EMAIL and FIREBASE_PRIVATE_KEY are not set.");
  return getApps()[0] ?? initializeApp(emulator ? { projectId } : { projectId, credential: cert({ projectId, clientEmail, privateKey: privateKey.replace(/\\n/g, "\n") }) });
}
