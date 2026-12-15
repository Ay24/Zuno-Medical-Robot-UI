import React, { useState } from 'react';

const PatientInfo = () => {
  const [patientData, setPatientData] = useState({
    name: 'Aryan Sharma',
    age: '32',
    aadhaar: '1234-5678-9012',
    phone: '+91 9876543210',
    visitType: 'Follow-up',
    isPatient: true
  });

  const [isEditing, setIsEditing] = useState(false);

  const handleInputChange = (field, value) => {
    setPatientData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    setIsEditing(false);
    // Here you would typically save to backend
    console.log('Patient data saved:', patientData);
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Reset to original data
    setPatientData({
      name: 'Aryan Sharma',
      age: '32',
      aadhaar: '1234-5678-9012',
      phone: '+91 9876543210',
      visitType: 'Follow-up',
      isPatient: true
    });
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-text">Patient Information</h2>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="btn-secondary text-sm"
          >
            {isEditing ? 'Cancel' : 'Edit'}
          </button>
          {isEditing && (
            <button
              onClick={handleSave}
              className="btn-primary text-sm"
            >
              Save
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Patient Type Toggle */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Patient Type
          </label>
          <div className="flex space-x-4">
            <label className="flex items-center">
              <input
                type="radio"
                name="patientType"
                checked={patientData.isPatient}
                onChange={() => handleInputChange('isPatient', true)}
                disabled={!isEditing}
                className="mr-2"
              />
              <span className="text-sm">Patient</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="patientType"
                checked={!patientData.isPatient}
                onChange={() => handleInputChange('isPatient', false)}
                disabled={!isEditing}
                className="mr-2"
              />
              <span className="text-sm">Applying for Patient</span>
            </label>
          </div>
        </div>

        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Full Name
          </label>
          {isEditing ? (
            <input
              type="text"
              value={patientData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              className="input-field"
              placeholder="Enter full name"
            />
          ) : (
            <div className="px-3 py-2 bg-gray-50 rounded-xl text-text">
              {patientData.name}
            </div>
          )}
        </div>

        {/* Age */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Age
          </label>
          {isEditing ? (
            <input
              type="number"
              value={patientData.age}
              onChange={(e) => handleInputChange('age', e.target.value)}
              className="input-field"
              placeholder="Enter age"
              min="0"
              max="150"
            />
          ) : (
            <div className="px-3 py-2 bg-gray-50 rounded-xl text-text">
              {patientData.age} years
            </div>
          )}
        </div>

        {/* Aadhaar ID */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Aadhaar ID
          </label>
          {isEditing ? (
            <input
              type="text"
              value={patientData.aadhaar}
              onChange={(e) => handleInputChange('aadhaar', e.target.value)}
              className="input-field"
              placeholder="XXXX-XXXX-XXXX"
              pattern="[0-9]{4}-[0-9]{4}-[0-9]{4}"
            />
          ) : (
            <div className="px-3 py-2 bg-gray-50 rounded-xl text-text">
              {patientData.aadhaar}
            </div>
          )}
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number
          </label>
          {isEditing ? (
            <input
              type="tel"
              value={patientData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              className="input-field"
              placeholder="+91 XXXXXXXXXX"
            />
          ) : (
            <div className="px-3 py-2 bg-gray-50 rounded-xl text-text">
              {patientData.phone}
            </div>
          )}
        </div>

        {/* Visit Type */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Visit Type
          </label>
          {isEditing ? (
            <select
              value={patientData.visitType}
              onChange={(e) => handleInputChange('visitType', e.target.value)}
              className="input-field"
            >
              <option value="First Visit">First Visit</option>
              <option value="Follow-up">Follow-up</option>
              <option value="Emergency">Emergency</option>
              <option value="Routine Checkup">Routine Checkup</option>
              <option value="Consultation">Consultation</option>
            </select>
          ) : (
            <div className="px-3 py-2 bg-gray-50 rounded-xl text-text">
              {patientData.visitType}
            </div>
          )}
        </div>
      </div>

      {/* Status Indicator */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-sm text-green-600 font-medium">
              Patient Verified
            </span>
          </div>
          <div className="text-xs text-gray-500">
            Last updated: {new Date().toLocaleTimeString()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientInfo; 