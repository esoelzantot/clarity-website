import { getFirestore } from "firebase-admin/firestore";
import { connect } from "./_firebase.mjs";
const db = getFirestore(connect()); const s = await db.collection("rateLimits").get(); await Promise.all(s.docs.map((d) => d.ref.delete())); console.log("cleared", s.size);
