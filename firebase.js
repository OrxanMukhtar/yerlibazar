import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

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
export const storage = getStorage(app);
