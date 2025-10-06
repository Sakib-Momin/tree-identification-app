// src/firebase/firebaseConfig.js

import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import { getFirestore, setDoc, doc } from "firebase/firestore";
import { getStorage } from "firebase/storage"; // ✅ Add Storage

const firebaseConfig = {
  apiKey: "AIzaSyBt1Kt4e3mzs-IpmYOYca6C77-6IqdKWa4",
  authDomain: "treeidentificationapp-21331.firebaseapp.com",
  projectId: "treeidentificationapp-21331",
  storageBucket: "treeidentificationapp-21331.appspot.com", // ✅ FIXED storageBucket
  messagingSenderId: "84553737364",
  appId: "1:84553737364:web:7a76a0f3832fdeb92a4081",
  measurementId: "G-D7KX5T5XTS",
};

const app = initializeApp(firebaseConfig);

// Initialize services
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app); // ✅ Initialize Firebase Storage

// ✅ Optional: Register user helper
const registerUser = async (email, password) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Save the user to Firestore
    await setDoc(doc(db, "users", user.uid), {
      email: user.email,
      uid: user.uid,
      createdAt: new Date().toISOString(),
    });

    console.log("User created and saved to Firestore!");
  } catch (error) {
    console.error("Error creating user:", error.message);
  }
};

export { auth, db, storage, registerUser }; // ✅ Export storage too
