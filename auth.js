import { auth, db } from "./firebase.js";
import {
  signInWithPhoneNumber,
  RecaptchaVerifier,
  onAuthStateChanged
} from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

window.recaptchaVerifier = new RecaptchaVerifier(
  "recaptcha",
  { size: "normal" },
  auth
);

let confirmationResult;

document.getElementById("sendCode").onclick = async () => {
  const phone = document.getElementById("phone").value;
  confirmationResult = await signInWithPhoneNumber(
    auth,
    phone,
    window.recaptchaVerifier
  );
  alert("Kod göndərildi");
};

document.getElementById("verifyCode").onclick = async () => {
  const code = document.getElementById("code").value;
  await confirmationResult.confirm(code);
};

onAuthStateChanged(auth, async (user) => {
  if (!user) return;

  const ref = doc(db, "users", user.uid);
  const snap = await getDoc(ref);

  if (snap.exists()) {
    window.location.href = "dashboard.html";
  } else {
    window.location.href = "dashboard.html?new=true";
  }
});
