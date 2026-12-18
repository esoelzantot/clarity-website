import { getFirestore } from "firebase-admin/firestore";
import { connect } from "./_firebase.mjs";
const db = getFirestore(connect()); const s = await db.collection("messages").where("name", "==", "Flow Tester").get(); await Promise.all(s.docs.map((d) => d.ref.delete())); console.log("removed", s.size);
