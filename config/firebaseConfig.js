// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth"; // Import Firebase Auth

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBki3k1rbKdDF4zrzRofHY95VdvDQbaLV8",
  authDomain: "themovie-veritas.firebaseapp.com",
  projectId: "themovie-veritas",
  storageBucket: "themovie-veritas.firebasestorage.app",
  messagingSenderId: "120091490563",
  appId: "1:120091490563:web:92d8738781d10fddb1d136",
  measurementId: "G-8W5FK277CK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app); // Initialize Firebase Auth

export { auth }; // Export auth object
