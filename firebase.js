import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth, signInAnonymously, onAuthStateChanged,
  GoogleAuthProvider, signInWithPopup, signOut,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  getFirestore, doc, getDoc, setDoc, deleteDoc, onSnapshot,
  collection, query, where, getDocs, writeBatch, serverTimestamp,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { firebaseConfig, ADMIN_EMAILS } from "./config.js";

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export const stateRef = doc(db, "control", "state");

// Resolves with the signed-in user (anonymous for voters).
export function ensureAnonymous() {
  return new Promise((resolve, reject) => {
    const stop = onAuthStateChanged(auth, async (u) => {
      if (u) { stop(); resolve(u); return; }
      try { await signInAnonymously(auth); } catch (e) { stop(); reject(e); }
    });
  });
}

export const isAdminUser = (u) =>
  !!u && !u.isAnonymous && ADMIN_EMAILS.map((e) => e.toLowerCase()).includes((u.email || "").toLowerCase());

// Calls cb(user) once an admin is signed in; shows the given sign-in button otherwise.
export function requireAdmin(button, statusEl, cb) {
  button.onclick = async () => {
    try { await signInWithPopup(auth, new GoogleAuthProvider()); }
    catch (e) { statusEl.textContent = "Sign-in failed: " + e.message; }
  };
  onAuthStateChanged(auth, async (u) => {
    if (isAdminUser(u)) { button.hidden = true; statusEl.textContent = ""; cb(u); return; }
    button.hidden = false;
    if (u && !u.isAnonymous) {
      statusEl.textContent = `${u.email} is not an admin.`;
      await signOut(auth);
    }
  });
}

export {
  doc, getDoc, setDoc, deleteDoc, onSnapshot, collection, query, where,
  getDocs, writeBatch, serverTimestamp,
};

// Count votes per nominee for one award; returns [{id, count}] sorted desc.
export function tally(snapshot) {
  const counts = {};
  snapshot.forEach((d) => {
    const n = d.data().nomineeId;
    counts[n] = (counts[n] || 0) + 1;
  });
  return Object.entries(counts)
    .map(([id, count]) => ({ id, count }))
    .sort((a, b) => b.count - a.count);
}
