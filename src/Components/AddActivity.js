import React, { useState } from 'react';
import { db } from '../firebase';
import {
  collection,
  addDoc,
  serverTimestamp,
  doc,
  updateDoc,
  increment,
  getDoc,
  setDoc,
} from 'firebase/firestore';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './AddActivity.css';  // Adjust the path if necessary

const activityOptions = {
  "🌳 Planted a tree": 50,
  "🚌 Used public transport": 20,
  "♻️ Recycled waste": 15,
  "☀️ Installed solar panels": 100,
  "🚗 Carpooled with friends": 25,
  "🌱 Composted kitchen waste": 30,
  "🚯 Avoided single-use plastic": 10,
  "💡 Conserved electricity": 20,
  "💧 Collected rainwater": 40,
  "🚴 Biked instead of driving": 30,
  "Other": 0,
};

function AddActivity({ user }) {
  const [activity, setActivity] = useState('');
  const [customActivity, setCustomActivity] = useState('');
  const [description, setDescription] = useState('');
  const [activityDate, setActivityDate] = useState(new Date());
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    let finalActivity = activity;
    let finalPoints = activityOptions[activity];

    if (activity === 'Other') {
      if (!customActivity.trim()) {
        toast.warning('Please provide a custom activity name.');
        return;
      }
      finalActivity = customActivity.trim();
      finalPoints = 10;
    }

    setLoading(true);
    try {
      const userRef = doc(db, 'users', user.uid);
      const userSnap = await getDoc(userRef);

      if (userSnap.exists()) {
        await updateDoc(userRef, { points: increment(finalPoints) });
      } else {
        await setDoc(userRef, {
          email: user.email,
          points: finalPoints,
        });
      }

      await addDoc(collection(db, 'activities'), {
        activity: finalActivity,
        carbonPoints: finalPoints,
        userId: user.uid,
        userName: user.displayName || user.email.split('@')[0],
        description: description.trim(),
        timestamp: serverTimestamp(),
        activityDate: activityDate.toISOString(),
      });

      toast.success('✅ Activity submitted!');
      setActivity('');
      setCustomActivity('');
      setDescription('');
      setActivityDate(new Date());
    } catch (error) {
      console.error('Error adding activity:', error.message);
      toast.error('❌ Submission failed.');
    }
    setLoading(false);
  };

  return (
    <div className="add-activity-container">
      <ToastContainer position="top-center" autoClose={3000} hideProgressBar />
      <h2 className="heading">➕ Add Eco Activity</h2>

      <div className="form-container">
        <form onSubmit={handleSubmit} className="activity-form">
          <div className="form-group">
            <label className="form-label">Activity</label>
            <select
              className="form-input"
              value={activity}
              onChange={(e) => setActivity(e.target.value)}
              required
            >
              <option value="">-- Select an activity --</option>
              {Object.entries(activityOptions)
                .sort((a, b) => a[0].localeCompare(b[0]))
                .map(([name, points]) => (
                  <option key={name} value={name}>
                    {name !== "Other" ? `${name} (+${points} pts)` : "Other (Specify below)"}
                  </option>
                ))}
            </select>
          </div>

          {activity === 'Other' && (
            <div className="form-group">
              <label className="form-label">Custom Activity</label>
              <input
                type="text"
                className="form-input"
                value={customActivity}
                onChange={(e) => setCustomActivity(e.target.value)}
                placeholder="Describe your custom action"
                required
              />
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Short Description (Optional)</label>
            <input
              type="text"
              className="form-input"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="E.g., Recycled office paper and plastics"
            />
          </div>

          <div className="form-submit">
            <button
              type="submit"
              className={`submit-btn ${loading ? 'disabled' : ''}`}
              disabled={loading}
            >
              {loading ? 'Submitting...' : 'Submit Activity'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddActivity;
