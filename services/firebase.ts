// lib - firabase daanna puluwan services folder eka wenuwata .  mobile karanakota use karanawa 

import { initializeApp } from "firebase/app";
//@ts-ignore
import { initializeAuth , getReactNativePersistence } from "firebase/auth"
import { getFirestore } from "firebase/firestore"
import AsyncStorage from "@react-native-async-storage/async-storage"

const firebaseConfig = {
  apiKey: "AIzaSyDBSNYRBIAMfCqH4kjtMvKQYY0cpKzmrHs",
  authDomain: "task-manager-83d27.firebaseapp.com",
  projectId: "task-manager-83d27",
  storageBucket: "task-manager-83d27.firebasestorage.app",
  messagingSenderId: "108277712450",
  appId: "1:108277712450:web:74007d77520e5f19434fdb",
};

const app = initializeApp(firebaseConfig);

// for authenticate
// const auth = initializeAuth(app)

// only need for before firebase 9v
export const auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage)
})

// for firestore
export const db = getFirestore(app)

