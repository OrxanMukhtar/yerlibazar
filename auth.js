import { auth } from "./firebase.js";
import {
  RecaptchaVerifier,
  signInWithPhoneNumber,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const status = document.getElementById("status");

let confirmationResult;

// ✅ DÜZGÜN recaptcha init (v9+)
window.recaptchaVerifier = new RecaptchaVerifier(
  auth,
  "recaptcha",
  { size: "normal" }
);

// KOD GÖNDƏR
document.getElementById("sendCode").onclick = async () => {
  const phone = document.getElementById("phone").value;

  try {
    confirmationResult = await signInWithPhoneNumber(
      auth,
      phone,
      window.recaptchaVerifier
    );
    status.innerText = "Kod göndərildi";
  } catch (err) {
    status.innerText = err.message;
  }
};

// KOD YOXLAMA
document.getElementById("verifyCode").onclick = async () => {
  const code = document.getElementById("code").value;

  if (!confirmationResult) {
    alert("Əvvəl kod göndər");
    return;
  }

  try {
    await confirmationResult.confirm(code);
  } catch {
    alert("Kod yalnışdır");
  }
};

// LOGIN OLUNANDA
onAuthStateChanged(auth, (user) => {
  if (user) {
    window.location.href = "dashboard.html";
  }
});
