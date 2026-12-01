// ============================================================
//  EDIT THIS FILE BEFORE DEPLOYING
// ============================================================

// 1) Paste your Firebase web app config here
//    (Firebase console → Project settings → Your apps → Web app → SDK setup → Config)
export const firebaseConfig = {
  apiKey: "AIzaSyAmIA8xfg3BacjAB7HQwwRP-dSTZtKuqrQ",
  authDomain: "bni-dynamic-awards.firebaseapp.com",
  projectId: "bni-dynamic-awards",
  storageBucket: "bni-dynamic-awards.firebasestorage.app",
  messagingSenderId: "637178854423",
  appId: "1:637178854423:web:1530bd8758c7f753393052",
};

// 2) Google account(s) allowed to run the admin + projector screens.
//    Must ALSO be set in firestore.rules (isAdmin function).
export const ADMIN_EMAILS = ["contact@printking.in"];

// 3) Event settings
export const EVENT = {
  chapter: "BNI Dynamic",
  title: "Members' Choice Awards",
  subtitle: "1st Anniversary · December 2026",
  // true  = projector shows names + bars live while voting
  // false = projector shows only the vote count until you press Reveal (more suspense)
  showNamesWhileVoting: false,
  // seconds of drumroll before the winner appears
  drumrollSeconds: 4,
};
