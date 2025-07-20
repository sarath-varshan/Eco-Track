import React, { useEffect, useState } from 'react';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import './MyActivities.css'; // Optional: create styling if needed

function MyActivities({ user }) {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    if (!user?.uid) return;

    const q = query(
      collection(db, 'activities'),
      where('userId', '==', user.uid),
      orderBy('timestamp', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setActivities(data);
    });

    return () => unsubscribe();
  }, [user]);

  return (
    <div className="my-activities-container">
      <h2>📝 My Activities</h2>
      {activities.length === 0 ? (
        <p>No activities found.</p>
      ) : (
        <ul className="activities-list">
          {activities.map((activity) => (
            <li key={activity.id} className="activity-card">
              <h4>{activity.title}</h4>
              <p><strong>Activity:</strong> {activity.activity || 'Not specified'}</p> {/* Updated to activity.activity */}
              <p><strong>Carbon Points:</strong> {activity.carbonPoints} </p>
              <p><strong>Date:</strong> {new Date(activity.timestamp?.toDate()).toLocaleString()}</p>
              {activity.description && (
                <p><strong>Description:</strong> {activity.description}</p>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default MyActivities;
