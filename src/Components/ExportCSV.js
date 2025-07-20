import React from 'react';
import { saveAs } from 'file-saver';
import Papa from 'papaparse';

function ExportCSV({ data }) {
  const handleExport = () => {
    const formattedData = data.map(item => ({
      activity: item.activity,
      carbonPoints: item.carbonPoints,
      timestamp: new Date(item.timestamp?.seconds * 1000).toLocaleDateString(),
    }));

    const csv = Papa.unparse(formattedData);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    saveAs(blob, 'carbon_activities.csv');
  };

  return (
    <button onClick={handleExport} style={{ padding: '8px 16px', margin: '20px 0', backgroundColor: '#4CAF50', color: '#fff', border: 'none', borderRadius: '5px' }}>
      ⬇️ Export Activity as CSV
    </button>
  );
}

export default ExportCSV;
