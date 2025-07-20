import React from 'react';
import './Profile.css'; // Link to the updated CSS file

const Profile = ({ user }) => {
  if (!user) return <h2 className="text-center">Please log in to view your profile.</h2>;

  return (
    <div className="profile-container">
      <div className="profile-card">
        {user.photoURL && (
          <img
            src={user.photoURL}
            alt="Profile"
            className="profile-image"
          />
        )}
        <h2 className="profile-name">
          {user.displayName || user.email.split('@')[0]}
        </h2>
        <p className="profile-email"><strong>Email:</strong> {user.email}</p>
        <p className="profile-message">🌿 Keep up the great work!</p>
      </div>
    </div>
  );
};

export default Profile;
