// Import the basic Firebase stuff
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your web app Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCpP8xyUecO581hVVaZd9CNz3uy2dGNHrE",
  authDomain: "authentication-c8c18.firebaseapp.com",
  projectId: "authentication-c8c18",
  storageBucket: "authentication-c8c18.appspot.com",
  messagingSenderId: "606591801112",
  appId: "1:606591801112:web:a1d9afcee45889c92d306d",
  measurementId: "G-95G7Y9EVK5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export the auth instance
export const auth = getAuth(app);

// ✅ Create and export the Google provider
export const googleProvider = new GoogleAuthProvider();

// Optional: analytics
export const analytics = getAnalytics(app);
