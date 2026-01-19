// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBiL9hiiHC9hVM-a7KBKMwRMKy2wp0sn9A",
  authDomain: "yerlibazar-7cd88.firebaseapp.com",
  projectId: "yerlibazar-7cd88",
  storageBucket: "yerlibazar-7cd88.firebasestorage.app",
  messagingSenderId: "86290391479",
  appId: "1:86290391479:web:7a4329aa3a404a44f78832"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
