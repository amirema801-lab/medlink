import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signOut,
  onAuthStateChanged as firebaseOnAuthStateChanged 
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import firebaseConfig from "../firebase-applet-config.json";

// Initialize Firebase only if we have a valid API Key
const isMockConfig = firebaseConfig.apiKey === "MOCK_API_KEY" || !firebaseConfig.apiKey;

let app: any = {};
let auth: any = {};
let db: any = {};
let googleProvider: any = {};

if (!isMockConfig) {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
  googleProvider = new GoogleAuthProvider();
}

export { app, auth, db, googleProvider, isMockConfig };

// Wrapper for onAuthStateChanged to handle mock mode
export const onAuthStateChanged = (authInstance: any, callback: any) => {
  if (isMockConfig) {
    // In mock mode, we immediately trigger with null (our AuthContext handles the guest)
    callback(null);
    return () => {};
  }
  return firebaseOnAuthStateChanged(authInstance, callback);
};

export const signInWithGoogle = async () => {
  if (isMockConfig) {
    console.warn("Sign-in is disabled in mock mode.");
    return null;
  }
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error) {
    console.error("Auth error:", error);
    throw error;
  }
};

export const logout = () => {
  if (isMockConfig) return Promise.resolve();
  return signOut(auth);
};
