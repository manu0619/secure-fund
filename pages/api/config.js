import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
const firebaseConfig = {
  apiKey: "AIzaSyDfxKaiaLmGit8NFqwd6zovxJsRpg-D3xc",
  authDomain: "fund-36b9e.firebaseapp.com",
  projectId: "fund-36b9e",
  storageBucket: "fund-36b9e.firebasestorage.app",
  messagingSenderId: "70240103822",
  appId: "1:70240103822:web:7753fa8aa63e20c55208df",
  measurementId: "G-ZS55J7G8TB"
};
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
export { auth, provider };




