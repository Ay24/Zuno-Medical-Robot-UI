import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useZuno } from '../context/ZunoContext';
import BackButton from '../components/BackButton';

const AadhaarReviewPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { saveSessionData } = useZuno();
  const aadhaar = location.state?.aadhaar || '';
  const patientData = location.state?.patientData || {};

  const [visitType, setVisitType] = useState('Follow-up');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleContinue = () => {
    if (!visitType) {
      setError('Please select a visit type.');
      return;
    }
    setError('');
    setLoading(true);
    // Save all data to session
    saveSessionData({ ...patientData, aadhaar, visitType, tokenType: 'permanent' });
    setTimeout(() => {
      navigate('/reason');
    }, 500);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background transition-all duration-500">
      <BackButton />
      <div className="card w-full max-w-md animate-fade-in text-center">
        <h2 className="text-xl font-bold text-primary-600 mb-4">Confirm Your Details</h2>
        <p className="text-gray-700 mb-4">Please review your details and select the type of visit.</p>
        <div className="mb-4 text-left">
          <div className="mb-2"><b>Name:</b> {patientData.name}</div>
          <div className="mb-2"><b>Age:</b> {patientData.age}</div>
          <div className="mb-2"><b>Gender:</b> {patientData.gender}</div>
          <div className="mb-2"><b>Phone:</b> {patientData.phone}</div>
          <div className="mb-2"><b>Address:</b> {patientData.address}</div>
          <div className="mb-2"><b>Aadhaar:</b> {aadhaar}</div>
        </div>
        <div className="mb-4">
          
        </div>
        {error && <div className="text-red-600 mb-2 text-sm bg-red-50 p-3 rounded-lg">{error}</div>}
        <button
          className="btn-primary w-full py-3 text-lg"
          onClick={handleContinue}
          disabled={loading}
        >
          {loading ? 'Saving...' : 'Confirm & Continue'}
        </button>
      </div>
    </div>
  );
};

export default AadhaarReviewPage; 