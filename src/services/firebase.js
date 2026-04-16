/* eslint-disable no-unused-vars */
// Firebase initialization file
// To activate the real database, replace these placeholder values with your Firebase Project config

import { initializeApp } from 'firebase/app';
// import { getFirestore } from 'firebase/firestore'; 
// import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "YOUR_API_KEY_HERE",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "1234567890",
  appId: "YOUR_APP_ID_HERE"
};

// Uncomment the following lines when you put your keys above:
// const app = initializeApp(firebaseConfig);
// export const db = getFirestore(app);
// export const auth = getAuth(app);

export const isFirebaseConfigured = firebaseConfig.apiKey !== "YOUR_API_KEY_HERE";
