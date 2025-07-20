import React, { useState, useEffect } from "react";
import "./App.css";
import Dashboard from "./Components/Dashboard";
import AddActivity from "./Components/AddActivity";
import Profile from "./Components/Profile";
import Auth from "./Components/Auth";
import LandingPage from "./Components/LandingPage";
import Leaderboard from "./Components/Leaderboard";
import AllActivities from "./Components/AllActivities";
import MyActivities from "./Components/MyActivities";
import EcoNewsFeed from "./Components/EcoNewsFeed";
import EcoLearningHub from "./Components/EcoLearningHub"; // ✅ EcoLearning Hub
import { auth } from "./firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  Link,
} from "react-router-dom";

const adminEmails = ["admin@example.com"];

function App() {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState("light");

  const isAdmin = user && adminEmails.includes(user.email);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) setTheme(savedTheme);

    return () => unsubscribe();
  }, []);

  const handleThemeToggle = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  const handleLogout = () => {
    signOut(auth);
  };

  return (
    <div className={`app ${theme}`}>
      <Router>
        <div className="container">
          {/* Theme Toggle Button */}
          <button onClick={handleThemeToggle} className="theme-btn">
            {theme === "light" ? "🌙 Dark Mode" : "🌞 Light Mode"}
          </button>

          {/* Navigation Links */}
          {user && (
            <nav className="nav">
              <Link to="/profile" className="nav-link">👤 My Profile</Link>
              <Link to="/leaderboard" className="nav-link">🏆 View Leaderboard</Link>
              <Link to="/my-activities" className="nav-link">📝 My Activities</Link>
              <Link to="/eco-news" className="nav-link">📰 Eco News</Link>
              <Link to="/eco-learning" className="nav-link">📚 Eco Learning Hub</Link>
              {isAdmin && (
                <>
                  <Link to="/admin" className="nav-link">🛠️ Admin Panel</Link>
                  <Link to="/all-activities" className="nav-link">📋 All Activities</Link>
                </>
              )}
              <button onClick={handleLogout} className="logout-btn">Logout</button>
            </nav>
          )}

          {/* Routes */}
          <Routes>
            <Route
              path="/"
              element={
                user ? (
                  <>
                    <AddActivity user={user} />
                    <Dashboard user={user} />
                  </>
                ) : (
                  <LandingPage />
                )
              }
            />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/eco-news" element={<EcoNewsFeed />} />
            <Route path="/eco-learning" element={<EcoLearningHub />} />
            <Route
              path="/auth"
              element={user ? <Navigate to="/" /> : <Auth setUser={setUser} />}
            />
            <Route
              path="/profile"
              element={user ? <Profile user={user} /> : <Navigate to="/auth" />}
            />
            <Route
              path="/my-activities"
              element={user ? <MyActivities user={user} /> : <Navigate to="/auth" />}
            />
            <Route
              path="/admin"
              element={
                user && isAdmin ? (
                  <div>
                    <h2>Admin Dashboard</h2>
                    <p>Only visible to admins.</p>
                  </div>
                ) : (
                  <Navigate to="/" replace />
                )
              }
            />
            <Route
              path="/all-activities"
              element={
                user && isAdmin ? (
                  <AllActivities />
                ) : (
                  <Navigate to="/" replace />
                )
              }
            />
          </Routes>
        </div>
      </Router>
    </div>
  );
}

export default App;
