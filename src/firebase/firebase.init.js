// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCI7wR8ErudptJpiYE9IyZh9Q4sFoCuMLc",
  authDomain: "smart-deals-dd5af.firebaseapp.com",
  projectId: "smart-deals-dd5af",
  storageBucket: "smart-deals-dd5af.firebasestorage.app",
  messagingSenderId: "316794973480",
  appId: "1:316794973480:web:ed32695b88fac17c2bb41d",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
