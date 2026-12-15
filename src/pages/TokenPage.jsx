import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useZuno } from '../context/ZunoContext';
import { generateMultiTokens, generateQRData } from '../utils/tokenGenerator';
import { getPatientByAadhaar } from '../database/aadhaarData';
import BackButton from '../components/BackButton';

const TokenPage = () => {
  const [loading, setLoading] = useState(true);
  const [tokens, setTokens] = useState([]);
  const [showQR, setShowQR] = useState(true);
  const navigate = useNavigate();
  const { session, saveSessionData } = useZuno();
  
  const departments = session.departments || [{ department: 'General Physician', reason: 'Default' }];
  const multiToken = session.multiToken;

  // Get patient data
  const getPatientData = () => {
    if (session.aadhaar) {
      const aadhaarPatient = getPatientByAadhaar(session.aadhaar);
      if (aadhaarPatient) {
        return {
          name: aadhaarPatient.name,
          age: aadhaarPatient.age,
          gender: aadhaarPatient.gender,
          aadhaar: aadhaarPatient.aadhaar,
          phone: aadhaarPatient.phone,
          address: aadhaarPatient.address,
          visitType: aadhaarPatient.visitType || 'First Visit'
        };
      }
    }
    
    // Fallback to session data
    return {
      name: session.name || 'Unknown Patient',
      age: session.age || 30,
      gender: session.gender || 'Not specified',
      aadhaar: session.aadhaar || 'Not provided',
      phone: session.phone || 'Not provided',
      address: session.address || 'Not provided',
      visitType: session.visitType || 'First Visit'
    };
  };

  useEffect(() => {
    setTimeout(() => {
      const patientData = getPatientData();
      const timestamp = new Date();
      
      if (multiToken) {
        // Generate multiple tokens for different departments
        const generatedTokens = generateMultiTokens(patientData, departments, timestamp);
        setTokens(generatedTokens);
      } else {
        // Generate single token
        const singleToken = {
          tokenId: generateMultiTokens(patientData, [departments[0]], timestamp)[0].tokenId,
          department: departments[0].department,
          reason: departments[0].reason,
          confidence: departments[0].confidence || 70,
          urgency: departments[0].urgency || 'routine',
          timestamp: timestamp
        };
        setTokens([singleToken]);
      }
      
      setLoading(false);
    }, 1200);
  }, [multiToken, departments]);

  const handleFinish = () => {
    // Save visit record with stable tokens
    saveSessionData({
      visitRecord: {
        date: new Date().toLocaleString(),
        departments,
        tokens,
        patientData: getPatientData(),
        summary: session.otherText || departments.map(d => d.reason).join(', '),
      },
    });
    navigate('/finish');
  };

  const generateQRCodeSVG = (qrData) => {
    // Simple QR code representation using SVG
    const size = 200;
    const cellSize = 8;
    const cells = Math.floor(size / cellSize);
    
    // Generate a simple pattern based on the data
    const hash = qrData.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const pattern = [];
    
    for (let i = 0; i < cells; i++) {
      pattern[i] = [];
      for (let j = 0; j < cells; j++) {
        pattern[i][j] = (hash + i * 31 + j * 17) % 2 === 0;
      }
    }
    
    return (
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <rect width={size} height={size} fill="white" stroke="black" strokeWidth="1"/>
        {pattern.map((row, i) =>
          row.map((cell, j) =>
            cell ? (
              <rect
                key={`${i}-${j}`}
                x={j * cellSize}
                y={i * cellSize}
                width={cellSize}
                height={cellSize}
                fill="black"
              />
            ) : null
          )
        )}
      </svg>
    );
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background transition-all duration-500">
      <BackButton />
      <div className="card w-full max-w-lg animate-fade-in">
        <h2 className="text-xl font-bold text-primary-600 mb-4">Your Tokens</h2>
        {loading ? (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mb-4"></div>
            <div className="text-primary-600 font-medium">Generating your tokens...</div>
          </div>
        ) : (
          <>
            {tokens.map((token, i) => {
              const qrData = generateQRData(token.tokenId, getPatientData(), token.department);
              
              return (
                <div key={i} className="mb-6 p-4 border border-gray-200 rounded-xl">
                  <div className="text-sm text-gray-600 mb-1">Department</div>
                  <div className="font-semibold text-text text-lg mb-2">{token.department}</div>
                  
                  <div className="text-sm text-gray-600 mb-1">Token ID</div>
                  <div className="font-bold text-green-700 text-2xl mb-2">{token.tokenId}</div>
                  
                  <div className="flex items-center space-x-2 mb-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      token.confidence >= 80 ? 'bg-green-100 text-green-700' :
                      token.confidence >= 60 ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {Math.round(token.confidence)}% confidence
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      token.urgency === 'critical' ? 'bg-red-100 text-red-700' :
                      token.urgency === 'urgent' ? 'bg-orange-100 text-orange-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {token.urgency}
                    </span>
                  </div>
                  
                  {showQR && (
                    <div className="bg-gray-50 rounded-lg p-4 flex flex-col items-center mb-3">
                      <div className="mb-2">
                        {generateQRCodeSVG(qrData)}
                      </div>
                      <div className="text-xs text-gray-600 text-center">
                        Scan to verify token<br/>
                        <span className="text-xs text-gray-500">{token.timestamp.toLocaleTimeString()}</span>
                      </div>
                    </div>
                  )}
                  
                  <div className="text-sm text-gray-600">
                    <div>Reason: {token.reason}</div>
                    <div>Generated: {token.timestamp.toLocaleString()}</div>
                  </div>
                </div>
              );
            })}
            
            <div className="flex gap-3 mb-4">
              <button 
                className={`btn-secondary flex-1 ${showQR ? 'ring-2 ring-primary-500' : ''}`}
                onClick={() => setShowQR(!showQR)}
              >
                {showQR ? 'Hide QR' : 'Show QR'}
              </button>
            </div>
            
            <button
              className="btn-primary w-full py-3 text-lg"
              onClick={handleFinish}
            >
              Finish
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default TokenPage; 