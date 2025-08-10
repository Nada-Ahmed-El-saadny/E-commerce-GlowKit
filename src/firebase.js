// src/firebase.js
import { initializeApp } from "firebase/app";
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  FacebookAuthProvider,
  updateProfile,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCRgW9sCMwCR6fuXWmgyVOreGc7xxZ7FVA",
  authDomain: "ecommerceapp-a71fb.firebaseapp.com",
  projectId: "ecommerceapp-a71fb",
  storageBucket: "ecommerceapp-a71fb.appspot.com",
  messagingSenderId: "197319691130",
  appId: "1:197319691130:web:25d2580fc10d58150fa4c3",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
const facebookProvider = new FacebookAuthProvider();
const db = getFirestore(app);

export {
  auth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  googleProvider,
  facebookProvider,
  updateProfile,
  db,
};
