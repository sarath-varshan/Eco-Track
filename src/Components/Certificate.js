import React, { useRef } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const Certificate = ({ name, month }) => {
  const certRef = useRef();

  const downloadPDF = () => {
    html2canvas(certRef.current).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('landscape', 'mm', 'a4');
      pdf.addImage(imgData, 'PNG', 10, 10, 280, 150);
      pdf.save(`EcoTrack_Certificate_${month}.pdf`);
    });
  };

  return (
    <div className="text-center my-6">
      <div ref={certRef} className="bg-white p-6 rounded-xl shadow-xl border-4 border-green-500 inline-block w-full max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold mb-2 text-green-700">EcoTrack Certificate of Contribution</h2>
        <p className="text-xl">This certificate is proudly presented to</p>
        <h3 className="text-3xl font-bold mt-2">{name}</h3>
        <p className="text-lg mt-4">For your eco-friendly contributions in</p>
        <p className="text-xl font-semibold">{month}</p>
        <p className="text-sm text-gray-500 mt-4">EcoTrack Team 🌍</p>
      </div>

      <button
        onClick={downloadPDF}
        className="mt-4 px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700"
      >
        Download Certificate
      </button>
    </div>
  );
};

export default Certificate;
