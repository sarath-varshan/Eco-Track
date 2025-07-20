import React, { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import './Leaderboard.css';  // Import your custom CSS file

function Leaderboard() {
  const [topUsers, setTopUsers] = useState([]);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const usersSnapshot = await getDocs(collection(db, 'users'));
        const users = [];

        usersSnapshot.forEach((doc) => {
          const data = doc.data();
          const email = data.email || "unknown@example.com";
          const emailName = email.split('@')[0];

          users.push({
            name: data.displayName || emailName,
            points: data.points || 0,
            photoURL: data.photoURL || null,
          });
        });

        users.sort((a, b) => b.points - a.points);
        setTopUsers(users.slice(0, 10));
      } catch (error) {
        console.error('Error fetching leaderboard:', error);
      }
    };

    fetchLeaderboard();
  }, []);

  // Badge based on points
  const getBadge = (points) => {
    if (points >= 1000) return '🌍 Eco Legend';
    if (points >= 500) return '🌿 Eco Hero';
    if (points >= 100) return '🌱 Eco Starter';
    return '🍃 Beginner';
  };

  return (
    <div className="leaderboard-container">
      <div className="leaderboard-card">
        <h2 className="leaderboard-title">
          <span role="img" aria-label="trophy">🏆</span> EcoTrack Leaderboard
        </h2>
        <div className="table-container">
          <table className="leaderboard-table">
            <thead>
              <tr className="table-header">
                <th>🏅 Rank</th>
                <th>👤 User</th>
                <th>🥇 Badge</th>
                <th>🌱 EcoPoints</th>
              </tr>
            </thead>
            <tbody>
              {topUsers.length === 0 ? (
                <tr>
                  <td colSpan="4" className="no-users">
                    No users found.
                  </td>
                </tr>
              ) : (
                topUsers.map((user, index) => (
                  <tr key={index} className="user-row">
                    <td className="rank">
                      {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                    </td>
                    <td className="user">
                      <div className="user-info">
                        {user.photoURL ? (
                          <img
                            src={user.photoURL}
                            alt={user.name}
                            className="user-photo"
                          />
                        ) : (
                          <div className="user-photo-placeholder">
                            {user.name[0].toUpperCase()}
                          </div>
                        )}
                        <span className="user-name">{user.name}</span>
                      </div>
                    </td>
                    <td className="badge">
                      {getBadge(user.points)}
                    </td>
                    <td className="points">
                      {user.points}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Leaderboard;
