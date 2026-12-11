// TEMPLATE INTEGRASI — belum dipakai oleh mode simulasi.
// 1) Buat project Firebase milik organisasi dengan izin pembina.
// 2) Aktifkan Authentication (Email/Password) dan Cloud Firestore.
// 3) Ganti nilai konfigurasi dengan konfigurasi web dari Firebase Console.
// 4) Terapkan firestore.rules sebelum menyimpan data sungguhan.
// Jangan pernah menaruh service-account key atau private key di frontend.

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "GANTI_DENGAN_API_KEY_WEB",
  authDomain: "GANTI_DENGAN_PROJECT.firebaseapp.com",
  projectId: "GANTI_DENGAN_PROJECT_ID",
  storageBucket: "GANTI_DENGAN_PROJECT.appspot.com",
  messagingSenderId: "GANTI_DENGAN_SENDER_ID",
  appId: "GANTI_DENGAN_APP_ID"
};

export function initializeOSSFirebase() {
  if (Object.values(firebaseConfig).some(v => String(v).startsWith("GANTI_"))) {
    throw new Error("Konfigurasi Firebase belum diisi.");
  }
  const app = initializeApp(firebaseConfig);
  return { auth: getAuth(app), db: getFirestore(app) };
}
