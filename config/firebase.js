// config/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// ✅ Your Firebase web app config
const firebaseConfig = {
  apiKey: "AIzaSyB-3WVKjZ3XPJNerpUsZLiY0BWjSGOOJwU",
  authDomain: "rentsmart-e154f.firebaseapp.com",
  projectId: "rentsmart-e154f",
  storageBucket: "rentsmart-e154f.firebasestorage.app",
  messagingSenderId: "707698597039",
  appId: "1:707698597039:web:e6b9310b79ed62a713085a",
};

// ✅ Initialize Firebase app only once
const app = initializeApp(firebaseConfig);

// ✅ Export Auth instance
export const auth = getAuth(app);
