import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useZuno } from '../context/ZunoContext';
import BackButton from '../components/BackButton';

function getRandomPatient() {
  const names = ['Aryan Sharma', 'Priya Verma', 'Rohit Singh', 'Anjali Patel', 'Vikram Rao', 'Meena Joshi'];
  const name = names[Math.floor(Math.random() * names.length)];
  const age = Math.floor(Math.random() * 60) + 18;
  const phone = `+91 ${Math.floor(9000000000 + Math.random() * 1000000000)}`;
  return { name, age, phone };
}

const WhoIsUsingPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { lookupAadhaar, saveSessionData, getTempTokenCount, isTempTokenLimitReached, TOKEN_LIMIT } = useZuno();
  const tokenType = location.state?.tokenType || 'temporary';

  const [userType, setUserType] = useState('');
  const [aadhaar, setAadhaar] = useState('');
  const [aadhaarError, setAadhaarError] = useState('');
  const [aadhaarData, setAadhaarData] = useState(null);
  const [manualData, setManualData] = useState(getRandomPatient());
  const [gender, setGender] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [otpError, setOtpError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showManualPatient, setShowManualPatient] = useState(false);

  const handleAadhaarLookup = () => {
    setAadhaarError('');
    if (!/^\d{4}-\d{4}-\d{4}$/.test(aadhaar)) {
      setAadhaarError('Aadhaar must be in XXXX-XXXX-XXXX format.');
      setShowManualPatient(true);
      setManualData(getRandomPatient());
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const data = lookupAadhaar(aadhaar);
      if (data) {
        setAadhaarData(data);
        setShowManualPatient(false);
        saveSessionData({
          userType: 'patient',
          aadhaar,
          ...data,
          loginId: `ZUNO${aadhaar.replace(/-/g, '').slice(-6)}`,
          password: Math.random().toString(36).slice(-8),
        });
      } else {
        setAadhaarError('Aadhaar not found. Please enter details manually.');
        setShowManualPatient(true);
        setManualData(getRandomPatient());
      }
      setLoading(false);
    }, 1000);
  };

  const handleManualChange = (field, value) => {
    setManualData((prev) => ({ ...prev, [field]: value }));
  };

  // Phone and gender for temporary tokens
  const handlePhoneChange = (value) => {
    setPhone(value.replace(/\D/g, '').slice(0, 10));
    setOtpError('');
  };
  const handleGenderChange = (value) => setGender(value);

  // OTP logic
  const handleSendOtp = () => {
    if (!/^\d{10}$/.test(phone)) {
      setOtpError('Please enter a valid 10-digit phone number');
      return;
    }
    if (isTempTokenLimitReached(phone)) {
      setOtpError(`You have already used ${TOKEN_LIMIT} temporary tokens with this phone number. Please register for a permanent token.`);
      return;
    }
    setOtpError('');
    setOtpLoading(true);
    setTimeout(() => {
      setOtpSent(true);
      setOtpLoading(false);
    }, 1000);
  };
  const handleVerifyOtp = () => {
    if (!/^\d{4,6}$/.test(otp)) {
      setOtpError('Please enter a valid 4-6 digit OTP');
      return;
    }
    setOtpError('');
    setOtpLoading(true);
    setTimeout(() => {
      // Save and proceed
      saveSessionData({ userType, name: manualData.name, age: manualData.age, phone, gender, tokenType });
      navigate('/reason');
    }, 1000);
  };

  const handleContinue = () => {
    if (userType === 'patient' && tokenType === 'temporary') {
      if (!manualData.name || !manualData.age || !phone || !gender) return;
      handleSendOtp();
      return;
    }
    if (userType === 'patient') {
      if (aadhaarData) {
        navigate('/otp', {
          state: {
            nextPath: '/reason',
            nextState: { userType: 'patient', aadhaar, ...aadhaarData, tokenType },
          },
        });
      } else {
        if (!manualData.name || !manualData.age || !manualData.phone) return;
        saveSessionData({ userType: 'patient', ...manualData, tokenType });
        navigate('/otp', {
          state: {
            nextPath: '/reason',
            nextState: { userType: 'patient', ...manualData, tokenType },
          },
        });
      }
    } else {
      if (!manualData.name || !manualData.age || !manualData.phone) return;
      saveSessionData({ userType: 'applicant', ...manualData, tokenType });
      navigate('/otp', {
        state: {
          nextPath: '/reason',
          nextState: { userType: 'applicant', ...manualData, tokenType },
        },
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background transition-all duration-500">
      <BackButton />
      <div className="card w-full max-w-md text-center animate-fade-in">
        <h2 className="text-xl font-bold text-primary-600 mb-4">Who is using Zuno?</h2>
        <p className="text-gray-700 mb-6">Please select the option that best describes you.</p>
        <div className="flex flex-col gap-4 mb-6">
          <button
            className={`btn-primary py-3 text-lg ${userType === 'patient' ? 'ring-2 ring-primary-500' : ''}`}
            onClick={() => { setUserType('patient'); setAadhaarData(null); setShowManualPatient(false); setManualData(getRandomPatient()); }}
          >
            I am the Patient
          </button>
          <button
            className={`btn-secondary py-3 text-lg ${userType === 'applicant' ? 'ring-2 ring-primary-500' : ''}`}
            onClick={() => { setUserType('applicant'); setShowManualPatient(false); setManualData(getRandomPatient()); }}
          >
            I am Applying for the Patient
          </button>
        </div>
        {/* PATIENT - TEMPORARY TOKEN */}
        {userType === 'patient' && tokenType === 'temporary' && (
          <>
            <input
              className="input-field mb-2"
              placeholder="Full Name"
              value={manualData.name}
              onChange={e => handleManualChange('name', e.target.value)}
            />
            <input
              className="input-field mb-2"
              placeholder="Age"
              type="number"
              value={manualData.age}
              onChange={e => handleManualChange('age', e.target.value)}
            />
            <input
              className="input-field mb-2"
              placeholder="Phone (10 digits)"
              value={phone}
              onChange={e => handlePhoneChange(e.target.value)}
              maxLength={10}
            />
            <select
              className="input-field mb-2"
              value={gender}
              onChange={e => handleGenderChange(e.target.value)}
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
            {/* OTP Section */}
            {otpSent && (
              <div className="mb-2">
                <input
                  className="input-field mb-2"
                  placeholder="Enter 4-6 digit OTP"
                  value={otp}
                  onChange={e => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  maxLength={6}
                  disabled={otpLoading}
                />
                <button
                  className="btn-primary w-full mb-2"
                  onClick={handleVerifyOtp}
                  disabled={otpLoading || !otp || otp.length < 4}
                >
                  {otpLoading ? 'Verifying...' : 'Verify OTP'}
                </button>
                {otpError && <div className="text-red-600 text-sm mb-2">{otpError}</div>}
              </div>
            )}
            {!otpSent && (
              <button
                className="btn-primary w-full py-3 text-lg mt-2"
                onClick={handleContinue}
                disabled={!manualData.name || !manualData.age || !phone || !gender}
              >
                Continue
              </button>
            )}
            {otpError && !otpSent && <div className="text-red-600 text-sm mb-2">{otpError}</div>}
          </>
        )}
        {/* PATIENT - PERMANENT TOKEN (AADHAAR) */}
        {userType === 'patient' && !showManualPatient && !aadhaarData && tokenType !== 'temporary' && (
          <div className="mb-4">
            <input
              className="input-field mb-2"
              placeholder="Aadhaar (optional, XXXX-XXXX-XXXX)"
              value={aadhaar}
              onChange={e => setAadhaar(e.target.value)}
              disabled={loading || !!aadhaarData}
            />
            <button
              className="btn-primary w-full mb-2"
              onClick={handleAadhaarLookup}
              disabled={loading || !!aadhaarData}
            >
              {loading ? 'Looking up...' : 'Lookup Aadhaar'}
            </button>
            {aadhaarError && <div className="text-red-600 text-sm mb-2">{aadhaarError}</div>}
          </div>
        )}
        {/* APPLICANT */}
        {userType === 'applicant' && (
          <>
            <input
              className="input-field mb-2"
              placeholder="Full Name"
              value={manualData.name}
              onChange={e => handleManualChange('name', e.target.value)}
            />
            <input
              className="input-field mb-2"
              placeholder="Age"
              type="number"
              value={manualData.age}
              onChange={e => handleManualChange('age', e.target.value)}
            />
            <input
              className="input-field mb-2"
              placeholder="Phone (10 digits)"
              value={manualData.phone}
              onChange={e => handleManualChange('phone', e.target.value.replace(/[^0-9]/g, '').slice(0, 10))}
              maxLength={10}
            />
            <button
              className="btn-primary w-full py-3 text-lg mt-2"
              onClick={handleContinue}
              disabled={!manualData.name || !manualData.age || !manualData.phone}
            >
              Continue
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default WhoIsUsingPage; 