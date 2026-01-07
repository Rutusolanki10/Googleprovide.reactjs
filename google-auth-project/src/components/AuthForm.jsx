import { useState } from "react";
import "../styles/AuthForm.css";
import { signUpWithEmail, signInWithEmailPwd } from "../firebase/auth";

export default function AuthForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignUp = async () => {
    try {
      await signUpWithEmail(email, password);
      alert("Signup Successful!");
    } catch (err) {
      alert(err.message);
    }
  };

  const handleSignIn = async () => {
    try {
      await signInWithEmailPwd(email, password);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="auth-form">
      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleSignUp}>Sign Up</button>
      <button onClick={handleSignIn}>Sign In</button>
    </div>
  );
}
