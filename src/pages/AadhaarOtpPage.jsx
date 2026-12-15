import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const AadhaarOtpPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const aadhaar = location.state?.aadhaar || '';
  const patientData = location.state?.patientData || {};

  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [otpSent, setOtpSent] = useState(true); // Assume OTP is sent on page load

  const handleVerify = () => {
    if (!/^\d{4,6}$/.test(otp)) {
      setError('Please enter a valid 4-6 digit OTP');
      return;
    }
    setError('');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // On success, go to review page with patient data
      navigate('/aadhaar-review', { state: { aadhaar, patientData } });
    }, 1000);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background transition-all duration-500">
      <div className="card w-full max-w-md animate-fade-in text-center">
        <h2 className="text-xl font-bold text-primary-600 mb-4">Aadhaar OTP Verification</h2>
        <p className="text-gray-700 mb-4">Enter the OTP sent to the mobile number linked with Aadhaar <b>{aadhaar}</b>.</p>
        <div className="mb-4">
          <input
            className="input-field"
            placeholder="Enter 4-6 digit OTP"
            value={otp}
            onChange={e => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
            disabled={loading}
            maxLength={6}
          />
          <div className="mt-2 text-xs text-gray-500">
            OTP sent to registered mobile number
          </div>
        </div>
        {error && (
          <div className="text-red-600 mb-4 text-sm bg-red-50 p-3 rounded-lg">{error}</div>
        )}
        <button
          className="btn-primary w-full py-3 text-lg"
          onClick={handleVerify}
          disabled={loading || !otp || otp.length < 4}
        >
          {loading ? 'Verifying...' : 'Verify & Continue'}
        </button>
      </div>
    </div>
  );
};

export default AadhaarOtpPage; 