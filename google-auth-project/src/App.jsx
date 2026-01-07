import { useState, useEffect } from "react";
import { auth } from "./firebase/firebase";
import { onAuthStateChanged } from "firebase/auth";
import AuthForm from "./components/AuthForm";
import GoogleLogin from "./components/GoogleLogin";
import UserProfile from "./components/UserProfile";
import { logout } from "./firebase/auth";
import "./styles/App.css";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="app-container">
      {!user ? (
        <>
          <GoogleLogin />
          <AuthForm />
        </>
      ) : (
        <UserProfile user={user} onLogout={logoutUser} />
      )}
    </div>
  );
}

export default App;
