import React, { useEffect, useState, useCallback, useRef } from 'react';
import { db } from '../firebase';
import { collection, query, orderBy, onSnapshot, doc, getDoc } from 'firebase/firestore';
import moment from 'moment';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
 // ✅ Import Link
import './Dashboard.css';

function Dashboard({ user }) {
  const userEmail = user?.email || 'No user email';
  const [totalCO2, setTotalCO2] = useState(0);
  const certRef = useRef();

  const fetchPoints = useCallback(async () => {
    if (!user?.uid) return;
    const userRef = doc(db, 'users', user.uid);
    const userSnap = await getDoc(userRef);
    if (userSnap.exists()) {
      // You can process additional data if needed
    }
  }, [user?.uid]);

  useEffect(() => {
    fetchPoints();
  }, [fetchPoints]);

  useEffect(() => {
    if (!user) return;

    const q = query(collection(db, 'activities'), orderBy('timestamp', 'desc'));
    const unsubscribe = onSnapshot(q, async (querySnapshot) => {
      const data = querySnapshot.docs
        .map((doc) => ({ id: doc.id, ...doc.data() }))
        .filter((item) => item.userId === user.uid);

      const total = data.reduce((acc, activity) => acc + (activity.carbonPoints || 0), 0);
      setTotalCO2(total);

      await fetchPoints();
    });

    return () => unsubscribe();
  }, [user, fetchPoints]);

  const handleDownloadCertificate = () => {
    if (certRef.current) {
      html2canvas(certRef.current).then((canvas) => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('landscape', 'mm', 'a4');
        pdf.addImage(imgData, 'PNG', 10, 10, 280, 150);
        pdf.save(`EcoTrack_Certificate_${moment().format('MMMM YYYY')}.pdf`);
      }).catch(err => {
        console.error('Error generating certificate:', err);
      });
    }
  };

  return (
    <div className="dashboard-container">
      {/* Profile Info */}
      <div className="profile-info-card">
        <h3 className="profile-heading">👤 Your Profile</h3>
        <p><strong>Email:</strong> {userEmail}</p>
        <p><strong>Total CO₂ Saved:</strong> {totalCO2.toFixed(2)} kg</p>

        
      </div>

      {/* Certificate Section */}
      <div className="certificate-section">
        <h3 className="profile-heading">📜 Download Your Certificate</h3>
        <div ref={certRef} className="certificate-content">
          <h2 className="certificate-title">EcoTrack Certificate of Contribution</h2>
          <p>This certificate is proudly presented to</p>
          <h3>{userEmail}</h3>
          <p>For your eco-friendly contributions in</p>
          <p>{moment().format('MMMM YYYY')}</p>
          <p>EcoTrack Team 🌍</p>
        </div>
        <button onClick={handleDownloadCertificate} className="download-button">
          Download Certificate
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
