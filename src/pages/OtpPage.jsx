import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useZuno } from '../context/ZunoContext';
import { getPatientByAadhaar } from '../database/aadhaarData';
import BackButton from '../components/BackButton';

const OtpPage = () => {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const { getTempTokenCount, isTempTokenLimitReached, TOKEN_LIMIT, saveSessionData, useTempToken } = useZuno();
  
  const nextPath = location.state?.nextPath || '/reason';
  const nextState = location.state?.nextState || {};
  const tokenType = nextState.tokenType || 'temporary';

  // Step management for integrated flow
  const [currentStep, setCurrentStep] = useState('phone'); // 'phone', 'otp', 'data', 'aadhaar'
  
  // Data verification states
  const [data, setData] = useState({
    name: nextState.name || '',
    age: nextState.age || '',
    aadhaar: nextState.aadhaar || '',
    phone: nextState.phone || '',
    visitType: nextState.visitType || 'Follow-up',
    address: nextState.address || '',
    userType: nextState.userType || '',
    tokenType: tokenType,
  });
  const [editing, setEditing] = useState(false);
  const [showAadhaarOtp, setShowAadhaarOtp] = useState(false);
  const [aadhaarOtp, setAadhaarOtp] = useState('');
  const [aadhaarOtpSent, setAadhaarOtpSent] = useState(false);
  const [aadhaarData, setAadhaarData] = useState(null);
  const [aadhaar, setAadhaar] = useState('');

  // Handle phone number input (only numbers, max 10 digits)
  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 10);
    setPhone(value);
    setError('');
  };

  // Handle data field changes
  const handleChange = (field, value) => {
    setData((prev) => ({ ...prev, [field]: value }));
  };

  // Handle Aadhaar input formatting
  const handleAadhaarChange = (value) => {
    const cleaned = value.replace(/\D/g, '').slice(0, 12);
    const formatted = cleaned.replace(/(\d{4})(\d{4})(\d{4})/, '$1-$2-$3');
    handleChange('aadhaar', formatted);
  };

  const handleSendOtp = () => {
    if (!/^\d{10}$/.test(phone)) {
      setError('Please enter a valid 10-digit phone number');
      return;
    }

    // Check temporary token limit for this phone number
    if (tokenType === 'temporary' && isTempTokenLimitReached(phone)) {
      setError(`You have already used ${TOKEN_LIMIT} temporary tokens with this phone number. Please register for a permanent token.`);
      return;
    }

    setError('');
    setLoading(true);
    setTimeout(() => {
      setSent(true);
      setLoading(false);
      setCurrentStep('otp');
    }, 1000);
  };

  const handleVerify = () => {
    if (!/^\d{4,6}$/.test(otp)) {
      setError('Please enter a valid 4-6 digit OTP');
      return;
    }
    setError('');
    setLoading(true);
    setTimeout(() => {
      navigate(nextPath, { 
        state: { 
          ...nextState, 
          phone: tokenType === 'temporary' ? phone : undefined 
        } 
      });
    }, 1000);
  };

  // Validate data
  const validateData = () => {
    if (!data.name.trim()) return 'Name is required.';
    if (!data.age || isNaN(data.age) || data.age < 0) return 'Valid age required.';
    
    if (tokenType === 'permanent') {
      if (!data.aadhaar || !/^\d{4}-\d{4}-\d{4}$/.test(data.aadhaar)) {
        return 'Aadhaar must be in XXXX-XXXX-XXXX format for permanent tokens.';
      }
    } else {
      if (!data.phone || data.phone.length !== 10) {
        return 'Phone number verification required for temporary tokens.';
      }
    }
    
    return '';
  };

  // Handle Aadhaar OTP send
  const handleAadhaarOtpSend = () => {
    if (!data.aadhaar || !/^\d{4}-\d{4}-\d{4}$/.test(data.aadhaar)) {
      setError('Please enter a valid Aadhaar number');
      return;
    }
    
    const patientData = getPatientByAadhaar(data.aadhaar);
    if (!patientData) {
      setError('Aadhaar number not found in our database. Please check and try again.');
      return;
    }
    
    setAadhaarData(patientData);
    setError('');
    setLoading(true);
    setTimeout(() => {
      setAadhaarOtpSent(true);
      setLoading(false);
      // Auto-fill data from Aadhaar lookup
      setData(prev => ({
        ...prev,
        name: patientData.name,
        age: patientData.age,
        phone: patientData.phone,
        address: patientData.address,
        gender: patientData.gender,
        bloodGroup: patientData.bloodGroup,
        medicalHistory: patientData.medicalHistory,
        allergies: patientData.allergies,
      }));
    }, 1000);
  };

  // Handle Aadhaar OTP verify
  const handleAadhaarOtpVerify = () => {
    if (!/^\d{4,6}$/.test(aadhaarOtp)) {
      setError('Please enter a valid 4-6 digit OTP');
      return;
    }
    
    setError('');
    setLoading(true);
    setTimeout(() => {
      saveSessionData(data);
      navigate(nextPath);
    }, 800);
  };

  // Handle data confirmation
  const handleConfirmData = () => {
    const err = validateData();
    if (err) {
      setError(err);
      return;
    }
    
    if (tokenType === 'temporary') {
      setError('');
      setLoading(true);
      saveSessionData(data);
      useTempToken(data.phone);
      setTimeout(() => {
        navigate(nextPath);
      }, 800);
    } else {
      setShowAadhaarOtp(true);
    }
  };

  // For permanent tokens, skip phone number and go directly to Aadhaar
  const handlePermanentToken = () => {
    setCurrentStep('aadhaar');
  };

  // Phone Number Step
  if (currentStep === 'phone') {
    // If permanent token, show Aadhaar input and continue button
    if (tokenType === 'permanent') {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-background transition-all duration-500">
          <BackButton />
          <div className="card w-full max-w-md animate-fade-in text-center">
            <h2 className="text-xl font-bold text-primary-600 mb-4">Permanent Token Registration</h2>
            <p className="text-gray-700 mb-6">For permanent tokens, we'll verify your Aadhaar number.</p>
            <div className="bg-blue-50 rounded-xl p-4 mb-6">
              <p className="text-blue-800 text-sm">
                <strong>Note:</strong> Permanent tokens require Aadhaar verification.
              </p>
            </div>
            <div className="mb-4">
              <input
                className="input-field mb-2"
                placeholder="Aadhaar (XXXX-XXXX-XXXX)"
                value={aadhaar}
                onChange={e => setAadhaar(
                  e.target.value
                    .replace(/\D/g, '')
                    .slice(0, 12)
                    .replace(/(\d{4})(\d{4})(\d{4})/, '$1-$2-$3')
                )}
                maxLength={14}
              />
            </div>
            {error && (
              <div className="text-red-600 mb-4 text-sm bg-red-50 p-3 rounded-lg">
                {error}
              </div>
            )}
            <button
              className="btn-primary w-full py-3 text-lg"
              onClick={() => {
                if (!/^\d{4}-\d{4}-\d{4}$/.test(aadhaar)) {
                  setError('Please enter a valid Aadhaar number in XXXX-XXXX-XXXX format');
                  return;
                }
                const patientData = getPatientByAadhaar(aadhaar);
                if (!patientData) {
                  setError('Aadhaar number not found in our database.');
                  return;
                }
                navigate('/aadhaar-otp', {
                  state: {
                    aadhaar,
                    patientData
                  }
                });
              }}
              disabled={loading || !aadhaar || aadhaar.length !== 14}
            >
              Continue with Aadhaar
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background transition-all duration-500">
        <BackButton />
        <div className="card w-full max-w-md animate-fade-in text-center">
          <h2 className="text-xl font-bold text-primary-600 mb-4">Temporary Token - Phone Verification</h2>
          <p className="text-gray-700 mb-6">Enter your phone number to receive an OTP for temporary token.</p>
          
          {/* Phone number input */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2 text-left">Phone Number</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">+91</span>
              <input
                className="input-field pl-12"
                placeholder="Enter 10-digit number"
                value={phone}
                onChange={handlePhoneChange}
                disabled={loading || sent}
                maxLength={10}
              />
            </div>
            {phone && !sent && (
              <div className="mt-2 text-xs text-gray-500">
                Temporary tokens used with this number: {getTempTokenCount(phone)} / {TOKEN_LIMIT}
              </div>
            )}
          </div>

          {error && (
            <div className="text-red-600 mb-4 text-sm bg-red-50 p-3 rounded-lg">
              {error}
            </div>
          )}

          {/* Action buttons */}
          <button
            className="btn-primary w-full py-3 text-lg"
            onClick={handleSendOtp}
            disabled={loading || !phone || phone.length !== 10}
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span>
                Sending OTP...
              </span>
            ) : (
              'Send OTP'
            )}
          </button>
        </div>
      </div>
    );
  }

  // OTP Step
  if (currentStep === 'otp') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background transition-all duration-500">
        <BackButton />
        <div className="card w-full max-w-md animate-fade-in text-center">
          <h2 className="text-xl font-bold text-primary-600 mb-4">Verify OTP</h2>
          <p className="text-gray-700 mb-6">Enter the OTP sent to +91 {phone}</p>
          
          {/* OTP input */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2 text-left">OTP</label>
            <input
              className="input-field"
              placeholder="Enter 4-6 digit OTP"
              value={otp}
              onChange={e => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              disabled={loading}
              maxLength={6}
            />
            <div className="mt-2 text-xs text-gray-500">
              OTP sent to +91 {phone}
            </div>
          </div>

          {error && (
            <div className="text-red-600 mb-4 text-sm bg-red-50 p-3 rounded-lg">
              {error}
            </div>
          )}

          <button
            className="btn-primary w-full py-3 text-lg"
            onClick={handleVerify}
            disabled={loading || !otp || otp.length < 4}
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span>
                Verifying...
              </span>
            ) : (
              'Verify OTP'
            )}
          </button>

          {/* Resend OTP option */}
          <button
            className="btn-secondary w-full py-2 mt-3 text-sm"
            onClick={() => {
              setCurrentStep('phone');
              setOtp('');
              setError('');
            }}
            disabled={loading}
          >
            Change Phone Number
          </button>
        </div>
      </div>
    );
  }

  // Data Verification Step
  if (currentStep === 'data') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background transition-all duration-500">
        <BackButton />
        <div className="card w-full max-w-lg animate-fade-in">
          <h2 className="text-xl font-bold text-primary-600 mb-4">Verify Patient Details</h2>
          <p className="text-gray-700 mb-6">Please confirm the details below. Edit if needed.</p>
          
          <div className="grid grid-cols-1 gap-4 mb-4">
            <input
              className="input-field"
              placeholder="Full Name"
              value={data.name}
              onChange={e => handleChange('name', e.target.value)}
              disabled={!editing}
            />
            <input
              className="input-field"
              placeholder="Age"
              type="number"
              value={data.age}
              onChange={e => handleChange('age', e.target.value)}
              disabled={!editing}
            />
            
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">+91</span>
              <input
                className="input-field pl-12 bg-gray-50"
                placeholder="Phone Number (10 digits)"
                value={data.phone}
                disabled={true}
                maxLength={10}
              />
              <div className="mt-1 text-xs text-green-600">
                ✓ Phone number verified via OTP
              </div>
            </div>
            
            <select
              className="input-field"
              value={data.visitType}
              onChange={e => handleChange('visitType', e.target.value)}
              disabled={!editing}
            >
              <option value="First Visit">First Visit</option>
              <option value="Follow-up">Follow-up</option>
              <option value="Emergency">Emergency</option>
              <option value="Routine Checkup">Routine Checkup</option>
              <option value="Consultation">Consultation</option>
            </select>
            
            {data.address && (
              <input
                className="input-field"
                placeholder="Address"
                value={data.address}
                onChange={e => handleChange('address', e.target.value)}
                disabled={!editing}
              />
            )}
          </div>
          
          {error && <div className="text-red-600 mb-2 text-sm bg-red-50 p-3 rounded-lg">{error}</div>}
          
          <div className="flex gap-2 mb-2">
            <button
              className="btn-secondary flex-1"
              onClick={() => setEditing((e) => !e)}
              disabled={loading}
            >
              {editing ? 'Cancel' : 'Edit'}
            </button>
            {editing && (
              <button
                className="btn-primary flex-1"
                onClick={handleConfirmData}
                disabled={loading}
              >
                Save
              </button>
            )}
          </div>
          
          {!editing && (
            <button
              className="btn-primary w-full py-3 text-lg"
              onClick={handleConfirmData}
              disabled={loading}
            >
              {loading ? 'Verifying...' : 'Confirm & Continue'}
            </button>
          )}
        </div>
      </div>
    );
  }

  // Aadhaar Verification Step
  if (currentStep === 'aadhaar') {
    if (showAadhaarOtp) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-background transition-all duration-500">
          <BackButton />
          <div className="card w-full max-w-md animate-fade-in text-center">
            <h2 className="text-xl font-bold text-primary-600 mb-4">Aadhaar Verification</h2>
            <p className="text-gray-700 mb-6">Please verify your Aadhaar number to complete permanent token registration.</p>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2 text-left">Aadhaar Number</label>
              <input
                className="input-field"
                placeholder="XXXX-XXXX-XXXX"
                value={data.aadhaar}
                onChange={e => handleAadhaarChange(e.target.value)}
                disabled={aadhaarOtpSent}
              />
            </div>

            {aadhaarOtpSent && (
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2 text-left">OTP</label>
                <input
                  className="input-field"
                  placeholder="Enter 4-6 digit OTP"
                  value={aadhaarOtp}
                  onChange={e => setAadhaarOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  disabled={loading}
                  maxLength={6}
                />
                <div className="mt-2 text-xs text-gray-500">
                  OTP sent to registered mobile number
                </div>
              </div>
            )}

            {error && (
              <div className="text-red-600 mb-4 text-sm bg-red-50 p-3 rounded-lg">
                {error}
              </div>
            )}

            {!aadhaarOtpSent ? (
              <button
                className="btn-primary w-full py-3 text-lg"
                onClick={handleAadhaarOtpSend}
                disabled={loading || !data.aadhaar || !/^\d{4}-\d{4}-\d{4}$/.test(data.aadhaar)}
              >
                {loading ? (
                  <span className="flex items-center justify-center">
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span>
                    Sending OTP...
                  </span>
                ) : (
                  'Send OTP'
                )}
              </button>
            ) : (
              <button
                className="btn-primary w-full py-3 text-lg"
                onClick={handleAadhaarOtpVerify}
                disabled={loading || !aadhaarOtp || aadhaarOtp.length < 4}
              >
                {loading ? (
                  <span className="flex items-center justify-center">
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span>
                    Verifying...
                  </span>
                ) : (
                  'Verify & Continue'
                )}
              </button>
            )}

            <button
              className="btn-secondary w-full py-2 mt-3 text-sm"
              onClick={() => {
                setShowAadhaarOtp(false);
                setAadhaarOtpSent(false);
                setAadhaarOtp('');
                setError('');
              }}
              disabled={loading}
            >
              Back to Details
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background transition-all duration-500">
        <BackButton />
        <div className="card w-full max-w-lg animate-fade-in">
          <h2 className="text-xl font-bold text-primary-600 mb-4">Permanent Token Registration</h2>
          <p className="text-gray-700 mb-6">Please provide your details for permanent token registration.</p>
          
          <div className="grid grid-cols-1 gap-4 mb-4">
            <input
              className="input-field"
              placeholder="Full Name"
              value={data.name}
              onChange={e => handleChange('name', e.target.value)}
              disabled={!editing}
            />
            <input
              className="input-field"
              placeholder="Age"
              type="number"
              value={data.age}
              onChange={e => handleChange('age', e.target.value)}
              disabled={!editing}
            />
            
            <input
              className="input-field"
              placeholder="Aadhaar (XXXX-XXXX-XXXX)"
              value={data.aadhaar}
              onChange={e => handleAadhaarChange(e.target.value)}
              disabled={!editing}
            />
            
            <select
              className="input-field"
              value={data.visitType}
              onChange={e => handleChange('visitType', e.target.value)}
              disabled={!editing}
            >
              <option value="First Visit">First Visit</option>
              <option value="Follow-up">Follow-up</option>
              <option value="Emergency">Emergency</option>
              <option value="Routine Checkup">Routine Checkup</option>
              <option value="Consultation">Consultation</option>
            </select>
            
            {data.address && (
              <input
                className="input-field"
                placeholder="Address"
                value={data.address}
                onChange={e => handleChange('address', e.target.value)}
                disabled={!editing}
              />
            )}
          </div>
          
          {error && <div className="text-red-600 mb-2 text-sm bg-red-50 p-3 rounded-lg">{error}</div>}
          
          <div className="flex gap-2 mb-2">
            <button
              className="btn-secondary flex-1"
              onClick={() => setEditing((e) => !e)}
              disabled={loading}
            >
              {editing ? 'Cancel' : 'Edit'}
            </button>
            {editing && (
              <button
                className="btn-primary flex-1"
                onClick={handleConfirmData}
                disabled={loading}
              >
                Save
              </button>
            )}
          </div>
          
          {!editing && (
            <button
              className="btn-primary w-full py-3 text-lg"
              onClick={handleConfirmData}
              disabled={loading}
            >
              {loading ? 'Verifying...' : 'Continue with Aadhaar'}
            </button>
          )}
        </div>
      </div>
    );
  }

  return null;
};

export default OtpPage; 