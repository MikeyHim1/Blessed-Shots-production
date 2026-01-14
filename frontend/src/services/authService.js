import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, signOut, sendPasswordResetEmail, sendEmailVerification,} from "firebase/auth";
import { auth } from "./firebase";

const googleProvider = new GoogleAuthProvider();

async function loginWithGoogle() {
  const cred = await signInWithPopup(auth, googleProvider);
  return cred.user;
} 

async function register(email, password) {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  // Optional but recommended for MVP trust: email verification
  await sendEmailVerification(cred.user);
  return cred.user;
}

async function login(email, password) {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
}

async function logout() {
  await signOut(auth);
}

async function getIdToken(forceRefresh = false) {
  const user = auth.currentUser;
  if (!user) return null;
  return user.getIdToken(forceRefresh);
}

async function resetPassword(email) {
  await sendPasswordResetEmail(auth, email);
}

export default {
  register,
  login,
  loginWithGoogle,
  logout,
  getIdToken,
  resetPassword,
};
