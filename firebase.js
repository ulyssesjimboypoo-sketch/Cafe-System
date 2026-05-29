import {
  initializeApp,
  getApps,
} from 'firebase/app';

import {
  getFirestore,
} from 'firebase/firestore';

import {
  getAuth,
} from 'firebase/auth';

import {
  getStorage,
} from 'firebase/storage';

/* FIREBASE CONFIG */
const firebaseConfig = {

  apiKey:
    "AIzaSyCfQAhzvFdb5W_mZ1feyy0Lv5Fc53bRWa8",

  authDomain:
    "escafein-572c7.firebaseapp.com",

  projectId:
    "escafein-572c7",

  storageBucket:
    "escafein-572c7.firebasestorage.app",

  messagingSenderId:
    "935353623563",

  appId:
    "1:935353623563:web:9698c7bbd49028aaf4d30e"

};

/* INITIALIZE FIREBASE */
const app =

  getApps().length === 0

    ? initializeApp(
        firebaseConfig
      )

    : getApps()[0];

/* FIRESTORE DATABASE */
export const db =
  getFirestore(app);

/* FIREBASE AUTH */
export const auth =
  getAuth(app);

/* FIREBASE STORAGE */
export const storage =
  getStorage(app);

/* EXPORT APP */
export default app;