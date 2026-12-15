import React, { useState } from 'react';
import { getDepartmentRecommendations } from '../utils/diseaseCorrelation';
import { generateStableTokenId, generateQRData } from '../utils/tokenGenerator';

const TokenGenerator = () => {
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [isEmergency, setIsEmergency] = useState(false);
  const [generatedToken, setGeneratedToken] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const symptoms = [
    { id: 'fever', name: 'Fever', icon: '🌡️' },
    { id: 'stomach', name: 'Stomach Troubles', icon: '🤢' },
    { id: 'heart', name: 'Heart', icon: '❤️' },
    { id: 'urine', name: 'Urine/Reproductive', icon: '🚻' },
    { id: 'skin', name: 'Skin & Hair', icon: '💇' },
    { id: 'muscle', name: 'Muscle/Joint', icon: '🦴' },
    { id: 'nerve', name: 'Nerve/Brain', icon: '🧠' },
    { id: 'breathing', name: 'Breathing', icon: '🫁' },
    { id: 'stress', name: 'Mind/Stress', icon: '😰' },
    { id: 'pain', name: 'Pain/Aches', icon: '🤕' },
    { id: 'ent', name: 'ENT', icon: '👂' },
    { id: 'other', name: 'Other', icon: '❓' }
  ];

  const handleSymptomToggle = (symptomId) => {
    if (selectedSymptoms.includes(symptomId)) {
      setSelectedSymptoms(selectedSymptoms.filter(id => id !== symptomId));
    } else {
      if (selectedSymptoms.length < 3) {
        setSelectedSymptoms([...selectedSymptoms, symptomId]);
      } else {
        alert('You can select maximum 3 symptoms');
      }
    }
  };

  const getRecommendedDepartment = () => {
    if (isEmergency) {
      return { department: 'Casualty', confidence: 95, urgency: 'critical' };
    }
    
    if (selectedSymptoms.length === 0) {
      return { department: 'General Physician', confidence: 60, urgency: 'routine' };
    }
    
    // Use intelligent disease correlation
    const departmentRecommendations = getDepartmentRecommendations(
      selectedSymptoms, 
      null, // no vitals in token generator
      30, // default age
      'male', // default gender
      {} // no question answers
    );
    
    if (departmentRecommendations.length > 0) {
      return {
        department: departmentRecommendations[0].department,
        confidence: departmentRecommendations[0].confidence,
        urgency: departmentRecommendations[0].urgency
      };
    }
    
    return { department: 'General Physician', confidence: 60, urgency: 'routine' };
  };

  const generateToken = () => {
    if (selectedSymptoms.length === 0 && !isEmergency) {
      alert('Please select at least one symptom or enable emergency mode');
      return;
    }

    setIsGenerating(true);
    
    setTimeout(() => {
      const timestamp = new Date();
      const departmentInfo = getRecommendedDepartment();
      
      // Create mock patient data for token generation
      const mockPatientData = {
        name: 'Walk-in Patient',
        age: 30,
        gender: 'Not specified',
        aadhaar: null,
        phone: 'Not provided',
        address: 'Not provided',
        visitType: 'Walk-in'
      };
      
      // Generate stable token
      const tokenId = generateStableTokenId(mockPatientData, departmentInfo.department, timestamp);
      
      setGeneratedToken({
        id: tokenId,
        department: departmentInfo.department,
        confidence: departmentInfo.confidence,
        urgency: departmentInfo.urgency,
        symptoms: selectedSymptoms.map(id => symptoms.find(s => s.id === id)?.name),
        timestamp: timestamp,
        isEmergency: isEmergency,
        qrData: generateQRData(tokenId, mockPatientData, departmentInfo.department)
      });
      
      setIsGenerating(false);
    }, 2000);
  };

  const resetToken = () => {
    setSelectedSymptoms([]);
    setIsEmergency(false);
    setGeneratedToken(null);
  };

  const generateQRCodeSVG = (qrData) => {
    // Simple QR code representation using SVG
    const size = 150;
    const cellSize = 6;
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
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-text">Token Generator</h2>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600">Current Queue:</span>
          <span className="text-sm font-medium text-primary-500">15 patients</span>
        </div>
      </div>

      {/* Emergency Toggle */}
      <div className="mb-6 p-4 bg-red-50 rounded-xl border border-red-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="text-2xl">🚨</span>
            <div>
              <h3 className="font-semibold text-red-800">Emergency Mode</h3>
              <p className="text-sm text-red-600">Bypass department selection and go directly to Casualty</p>
            </div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={isEmergency}
              onChange={(e) => setIsEmergency(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-red-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-500"></div>
          </label>
        </div>
      </div>

      {/* Symptom Selection */}
      {!isEmergency && (
        <div className="mb-6">
          <h3 className="font-semibold text-text mb-4">What are your current symptoms?</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {symptoms.map((symptom) => (
              <button
                key={symptom.id}
                onClick={() => handleSymptomToggle(symptom.id)}
                className={`symptom-chip ${
                  selectedSymptoms.includes(symptom.id)
                    ? 'symptom-chip-selected'
                    : 'symptom-chip-unselected'
                }`}
              >
                <span className="mr-1">{symptom.icon}</span>
                {symptom.name}
              </button>
            ))}
          </div>
          <div className="mt-3 text-sm text-gray-600">
            Selected: {selectedSymptoms.length}/3 symptoms
          </div>
        </div>
      )}

      {/* Department Recommendation */}
      <div className="mb-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
        <div className="flex items-center space-x-3">
          <span className="text-2xl">🏥</span>
          <div className="flex-1">
            <h3 className="font-semibold text-blue-800">Recommended Department</h3>
            <p className="text-lg font-medium text-blue-900">
              {getRecommendedDepartment().department}
            </p>
            <div className="flex items-center space-x-4 mt-2">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                getRecommendedDepartment().confidence >= 80 ? 'bg-green-100 text-green-700' :
                getRecommendedDepartment().confidence >= 60 ? 'bg-yellow-100 text-yellow-700' :
                'bg-red-100 text-red-700'
              }`}>
                {Math.round(getRecommendedDepartment().confidence)}% confidence
              </span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                getRecommendedDepartment().urgency === 'critical' ? 'bg-red-100 text-red-700' :
                getRecommendedDepartment().urgency === 'urgent' ? 'bg-orange-100 text-orange-700' :
                'bg-blue-100 text-blue-700'
              }`}>
                {getRecommendedDepartment().urgency}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Generate Token Button */}
      <div className="mb-6">
        <button
          onClick={generateToken}
          disabled={isGenerating || (selectedSymptoms.length === 0 && !isEmergency)}
          className="w-full btn-primary py-3 text-lg font-semibold flex items-center justify-center space-x-2"
        >
          {isGenerating ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Generating Token...</span>
            </>
          ) : (
            <>
              <span>🎟️</span>
              <span>Generate Token</span>
            </>
          )}
        </button>
      </div>

      {/* Generated Token Display */}
      {generatedToken && (
        <div className="bg-green-50 rounded-xl p-6 border border-green-200">
          <div className="text-center mb-4">
            <h3 className="text-xl font-bold text-green-800 mb-2">Token Generated Successfully!</h3>
            <div className="text-4xl font-bold text-green-600 mb-2">{generatedToken.id}</div>
            <div className="text-sm text-green-700">
              Generated at {generatedToken.timestamp.toLocaleTimeString()}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="bg-white rounded-lg p-3">
              <div className="text-sm text-gray-600">Department</div>
              <div className="font-semibold text-text">{generatedToken.department}</div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="text-sm text-gray-600">Priority</div>
              <div className="font-semibold text-text">
                {generatedToken.isEmergency ? 'Emergency' : 'Regular'}
              </div>
            </div>
          </div>

          {generatedToken.symptoms && generatedToken.symptoms.length > 0 && (
            <div className="bg-white rounded-lg p-3 mb-4">
              <div className="text-sm text-gray-600 mb-2">Selected Symptoms</div>
              <div className="flex flex-wrap gap-2">
                {generatedToken.symptoms.map((symptom, index) => (
                  <span key={index} className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                    {symptom}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* QR Code */}
          <div className="bg-white rounded-lg p-4 text-center mb-4">
            <div className="flex justify-center mb-2">
              {generateQRCodeSVG(generatedToken.qrData)}
            </div>
            <div className="text-xs text-gray-600">Scan to verify token</div>
            <div className="text-xs text-gray-500 mt-1">
              {generatedToken.timestamp.toLocaleTimeString()}
            </div>
          </div>

          <div className="mt-4 flex space-x-3">
            <button
              onClick={resetToken}
              className="btn-secondary flex-1"
            >
              Generate New Token
            </button>
            <button className="btn-primary flex-1">
              Share Token
            </button>
          </div>
        </div>
      )}

      {/* Instructions */}
      <div className="mt-6 p-4 bg-gray-50 rounded-xl">
        <h4 className="font-semibold text-text mb-2">📋 Instructions</h4>
        <ul className="text-sm text-gray-700 space-y-1">
          <li>• Select up to 3 symptoms that best describe your condition</li>
          <li>• Enable Emergency mode for immediate attention</li>
          <li>• Present your token at the recommended department</li>
          <li>• Keep your token safe for future reference</li>
        </ul>
      </div>
    </div>
  );
};

export default TokenGenerator; 