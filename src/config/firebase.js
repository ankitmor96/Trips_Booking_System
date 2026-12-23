
import { initializeApp } from "firebase/app";
import {getFirestore} from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";



const firebaseConfig = {
    apiKey: import.meta.env.VITE_YOUR_API_KEY,
    authDomain: import.meta.env.VITE_YOUR_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_YOUR_PROJECT_ID,
    storageBucket: import.meta.env.VITE_YOUR_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_YOUR_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_YOUR_APP_ID,
    measurementId: import.meta.env.VITE_YOUR_MEASUREMENT_ID
};

console.log(
    "Firebase API Key:",
    import.meta.env.VITE_YOUR_API_KEY
);

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

export const firebaseAuth = getAuth(app);

export const googleAuthProvider = new GoogleAuthProvider();



