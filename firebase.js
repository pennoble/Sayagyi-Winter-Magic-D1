// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";
import {
  getDatabase,
  ref,
  get,
  set,
  update,
  onValue,
  runTransaction,
  onDisconnect
} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-database.js";
import {
  getFirestore,
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc
} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCkmsdRhd--ZxiTgdDv1v3Lz73mW2kxSE0",
  authDomain: "d1-winter-2025.firebaseapp.com",
  databaseURL: "https://d1-winter-2025-default-rtdb.firebaseio.com",
  projectId: "d1-winter-2025",
  storageBucket: "d1-winter-2025.firebasestorage.app",
  messagingSenderId: "614673430472",
  appId: "1:614673430472:web:ace701ce6f1f99a178b2fd",
  measurementId: "G-9LTCKC2ETN"
};


export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);
export const fs = getFirestore(app);


export {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  ref,
  get,
  set,
  update,
  onValue,
  runTransaction,
  onDisconnect,
  
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc
};
