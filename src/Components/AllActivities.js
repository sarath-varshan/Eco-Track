// AllActivities.js
import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import './AllActivities.css'; // Optional if you have specific styles

function AllActivities() {
  const [activities, setActivities] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      const q = query(collection(db, "activities"), orderBy("timestamp", "desc"));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setActivities(data);
    };

    fetchData();
  }, []);

  const filteredActivities = activities.filter(activity =>
    activity.activity?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    activity.userName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    activity.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="all-activities-container">
      <h2 className="heading">🌍 All Logged Eco Activities</h2>

      {/* Search Box */}
      <input
        type="text"
        placeholder="Search by activity, user, or description..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />

      {/* Activity List */}
      {filteredActivities.length === 0 ? (
        <p>No activities found.</p>
      ) : (
        <ul className="activities-list">
          {filteredActivities.map((activity) => (
            <li key={activity.id} className="activity-item">
              <div>
                <strong>{activity.activity}</strong>
                <p>{activity.description || 'No description provided'}</p>
                <small>
                  By: {activity.userName} | Date: {new Date(activity.activityDate).toLocaleDateString()} | Points: {activity.carbonPoints}
                </small>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default AllActivities;
