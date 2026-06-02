// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD8rhm5TevnTydmnW1v-Jy7Q7ZKV6uVsDQ",
  authDomain: "micrudapp-b9fc2.firebaseapp.com",
  projectId: "micrudapp-b9fc2",
  storageBucket: "micrudapp-b9fc2.firebasestorage.app",
  messagingSenderId: "134131968723",
  appId: "1:134131968723:web:328ff41df48e9384a34226"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);