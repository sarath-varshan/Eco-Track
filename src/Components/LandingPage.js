import React from "react";
import { Link } from "react-router-dom";
import "./LandingPage.css"; // Make sure to create this CSS file and link it to the component

function LandingPage() {
  return (
    <div className="landing-page">
      {/* Background image layer */}
      <div className="background-image"></div>

      {/* Semi-transparent overlay */}
      <div className="overlay"></div>

      {/* Main content card */}
      <div className="card">
        <h1 className="title">
          Welcome to <span className="highlight">EcoTrack 🌱</span>
        </h1>

        <p className="description">
          Track your sustainable actions, earn EcoPoints, and become a <span className="font-bold highlight">Planet Protector 🌍</span>
        </p>

        <Link to="/auth">
          <button className="get-started-btn">
            🚀 Get Started
          </button>
        </Link>

        <div className="features">
          <p className="feature-item">
            🌳 <span>Log eco-friendly actions like <strong>tree planting</strong> or <strong>carpooling</strong></span>
          </p>
          <p className="feature-item">
            📊 <span>Earn points, <strong>level up</strong>, and see your impact grow</span>
          </p>
          <p className="feature-item">
            🏆 <span>Compete on the <strong>leaderboard</strong> or track your personal journey</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
