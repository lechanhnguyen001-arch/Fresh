import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB1lEGdt87N2G-dUV6ULWi2cFgEU7D_dRc",
  authDomain: "money-41a68.firebaseapp.com",
  projectId: "money-41a68",
  storageBucket: "money-41a68.firebasestorage.app",
  messagingSenderId: "596384788912",
  appId: "1:596384788912:web:ce6608bc025676e1fee675",
  measurementId: "G-R8Z9E5NHSY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);