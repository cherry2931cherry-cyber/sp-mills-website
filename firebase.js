import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCF7gnZGfFeSJWeDM7-nZ6kLw9wSnGK2D0",
  authDomain: "sp-mills.firebaseapp.com",
  projectId: "sp-mills",
  storageBucket: "sp-mills.firebasestorage.app",
  messagingSenderId: "1005287706499",
  appId: "1:1005287706499:web:a5181a039e7b0edd6270b6",
  measurementId: "G-L9FR6YB1J4"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
