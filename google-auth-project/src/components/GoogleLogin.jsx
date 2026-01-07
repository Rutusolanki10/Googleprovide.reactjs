import "../styles/GoogleLogin.css";
import { signInWithGoogle } from "../firebase/auth";

export default function GoogleLogin() {
  const handleGoogleLogin = async () => {
    try {
      await signInWithGoogle();
    } catch (err) {
      alert("Login failed: " + err.message);
    }
  };

  return (
      <>
      <button className="google-btn" onClick={handleGoogleLogin}>
        Sign in with Google
      </button>

      
    </>

  )
}  