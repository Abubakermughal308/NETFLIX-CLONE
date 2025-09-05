// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyADrHWKHINpUBI-f1SNYwQhz0h9Ce4Ye2k",
  authDomain: "netflixgpt-clone-1edbd.firebaseapp.com",
  projectId: "netflixgpt-clone-1edbd",
  storageBucket: "netflixgpt-clone-1edbd.firebasestorage.app",
  messagingSenderId: "267923431674",
  appId: "1:267923431674:web:e5241a482fc80c32fae943",
  measurementId: "G-7TNNCEPPH9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);