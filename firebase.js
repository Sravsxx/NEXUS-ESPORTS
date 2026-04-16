// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyDoA0_SP9QcxA5qUbbsGObrELAIUcbHk2U",
    authDomain: "esportsnexus-773ea.firebaseapp.com",
    projectId: "esportsnexus-773ea",
    storageBucket: "esportsnexus-773ea.firebasestorage.app",
    messagingSenderId: "154101113748",
    appId: "1:154101113748:web:ed78b4de417ac0b09f6581",
    measurementId: "G-KGPJPF22EH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);