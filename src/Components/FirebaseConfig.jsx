// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth"
import {getDatabase} from "firebase/database"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBNPsVp9Z3SEUGDYF5f5U7117OfOgBSVKo",
  authDomain: "shilohschoolfeespaymentportal.firebaseapp.com",
  databaseURL: "https://shilohschoolfeespaymentportal-default-rtdb.firebaseio.com",
  projectId: "shilohschoolfeespaymentportal",
  storageBucket: "shilohschoolfeespaymentportal.firebasestorage.app",
  messagingSenderId: "551646649482",
  appId: "1:551646649482:web:20eb1eb898bb818a91a173"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)
export const db = getDatabase(app)