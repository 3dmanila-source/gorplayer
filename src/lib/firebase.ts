import { initializeApp, getApps, getApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyC3SCZVLOvCrGuhpo0LgGH766Cj1q91gt0",
    authDomain: "gor-player-6c368.firebaseapp.com",
    projectId: "gor-player-6c368",
    storageBucket: "gor-player-6c368.firebasestorage.app",
    messagingSenderId: "468970975505",
    appId: "1:468970975505:web:651eedfc46b883e1299cb0",
    measurementId: "G-REH9QM7VDF"
};

// Initialize Firebase
// Use getApps() to check if apps are already initialized (SSR safety)
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Initialize Firestore
const db = getFirestore(app);

// Initialize Storage
const storage = getStorage(app);

// Initialize Authentication
const auth = getAuth(app);

// Initialize Analytics conditionally (only in browser)
let analytics;

if (typeof window !== 'undefined') {
    isSupported().then((supported) => {
        if (supported) {
            analytics = getAnalytics(app);
        }
    });
}

export { app, analytics, db, storage, auth };
