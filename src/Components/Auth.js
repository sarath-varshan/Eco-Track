import React, { useState } from 'react';
import { auth, db } from '../firebase';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import './Auth.css';

function Auth({ setUser }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState(null);
  const [isSigningIn, setIsSigningIn] = useState(false); // New state to prevent double sign-ins

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      let userCredential;
      if (isLogin) {
        userCredential = await signInWithEmailAndPassword(auth, email, password);
      } else {
        userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await setDoc(doc(db, 'users', userCredential.user.uid), {
          email,
          points: 0,
          displayName: email.split('@')[0]
        });
      }
      setUser(userCredential.user);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleGoogleSignIn = async () => {
    if (isSigningIn) return; // Prevent duplicate clicks
    setIsSigningIn(true);

    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      const userRef = doc(db, 'users', user.uid);
      const userSnap = await getDoc(userRef);
      if (!userSnap.exists()) {
        await setDoc(userRef, {
          email: user.email,
          points: 0,
          displayName: user.displayName || user.email.split('@')[0]
        });
      }

      setUser(user);
    } catch (err) {
      setError('Google Sign-In Error: ' + err.message);
    } finally {
      setIsSigningIn(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">
          {isLogin ? 'Login to EcoTrack' : 'Create an EcoTrack Account'}
        </h2>

        {error && <p className="error-message">{error}</p>}

        <form onSubmit={handleSubmit} className="auth-form">
          <input
            type="email"
            placeholder="Email"
            value={email}
            required
            onChange={(e) => setEmail(e.target.value)}
            className="input-field"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            required
            onChange={(e) => setPassword(e.target.value)}
            className="input-field"
          />
          <button type="submit" className="submit-button">
            {isLogin ? 'Login' : 'Register'}
          </button>
        </form>

        <div className="google-signin">
          <button
            onClick={handleGoogleSignIn}
            className="google-button"
            disabled={isSigningIn}
          >
            🔐 Continue with Google
          </button>
        </div>

        <p
          className="switch-auth"
          onClick={() => setIsLogin(!isLogin)}
        >
          {isLogin ? "New here? Create an account" : "Already have an account? Login"}
        </p>
      </div>
    </div>
  );
}

export default Auth;
