import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyD5cwTIrR0sfIH4hA2hyvsgGfiuk8RqJjE",
  authDomain: "ecotrack1-86377.firebaseapp.com",
  projectId: "ecotrack1-86377",
  storageBucket: "ecotrack1-86377.appspot.com", // Corrected storageBucket URL
  messagingSenderId: "1039053570621",
  appId: "1:1039053570621:web:23638be4dbe054f8152054"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
export { db };


export const auth = getAuth(app);
