import React, { useState } from 'react';

const PastRecords = () => {
  const [searchType, setSearchType] = useState('aadhaar');
  const [searchValue, setSearchValue] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [records, setRecords] = useState([]);

  const dummyRecords = [
    {
      id: 1,
      visitDate: '10-May-2025',
      department: 'General Physician',
      summary: 'Mild fever, rest advised',
      tokenId: 'ZN-0123',
      doctor: 'Dr. Sarah Johnson',
      status: 'Completed'
    },
    {
      id: 2,
      visitDate: '15-Apr-2025',
      department: 'Cardiologist',
      summary: 'Routine heart checkup, all normal',
      tokenId: 'ZN-0098',
      doctor: 'Dr. Michael Chen',
      status: 'Completed'
    },
    {
      id: 3,
      visitDate: '22-Mar-2025',
      department: 'Dermatologist',
      summary: 'Skin allergy treatment, medication prescribed',
      tokenId: 'ZN-0087',
      doctor: 'Dr. Emily Davis',
      status: 'Completed'
    }
  ];

  const searchRecords = () => {
    if (!searchValue.trim()) {
      alert('Please enter a search value');
      return;
    }

    setIsSearching(true);
    
    // Simulate API call
    setTimeout(() => {
      setRecords(dummyRecords);
      setIsSearching(false);
    }, 1500);
  };

  const clearSearch = () => {
    setSearchValue('');
    setRecords([]);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-700';
      case 'In Progress':
        return 'bg-yellow-100 text-yellow-700';
      case 'Cancelled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-text">Past Records</h2>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600">Total Records:</span>
          <span className="text-sm font-medium text-primary-500">{records.length}</span>
        </div>
      </div>

      {/* Search Section */}
      <div className="mb-6 p-4 bg-gray-50 rounded-xl">
        <h3 className="font-semibold text-text mb-4">Search Records</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          {/* Search Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search By
            </label>
            <select
              value={searchType}
              onChange={(e) => setSearchType(e.target.value)}
              className="input-field"
            >
              <option value="aadhaar">Aadhaar ID</option>
              <option value="token">Token ID</option>
              <option value="phone">Phone Number</option>
            </select>
          </div>

          {/* Search Value */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {searchType === 'aadhaar' ? 'Aadhaar ID' : 
               searchType === 'token' ? 'Token ID' : 'Phone Number'}
            </label>
            <div className="flex space-x-2">
              <input
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder={
                  searchType === 'aadhaar' ? 'XXXX-XXXX-XXXX' :
                  searchType === 'token' ? 'ZN-XXXX' : '+91 XXXXXXXXXX'
                }
                className="input-field flex-1"
              />
              <button
                onClick={searchRecords}
                disabled={isSearching}
                className="btn-primary px-6"
              >
                {isSearching ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  'Search'
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Quick Search Examples */}
        <div className="text-sm text-gray-600">
          <span className="font-medium">Quick search examples:</span>
          <div className="mt-1 space-x-4">
            <button
              onClick={() => {
                setSearchType('aadhaar');
                setSearchValue('1234-5678-9012');
              }}
              className="text-primary-500 hover:text-primary-600 underline"
            >
              Aadhaar: 1234-5678-9012
            </button>
            <button
              onClick={() => {
                setSearchType('token');
                setSearchValue('ZN-0123');
              }}
              className="text-primary-500 hover:text-primary-600 underline"
            >
              Token: ZN-0123
            </button>
          </div>
        </div>
      </div>

      {/* Records Display */}
      {records.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-text">Patient Records</h3>
            <button
              onClick={clearSearch}
              className="btn-secondary text-sm"
            >
              Clear Results
            </button>
          </div>

          {records.map((record) => (
            <div key={record.id} className="card hover:shadow-lg transition-shadow duration-200">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                    <span className="text-primary-600 font-semibold">R</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-text">Visit #{record.id}</h4>
                    <p className="text-sm text-gray-600">{record.visitDate}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(record.status)}`}>
                    {record.status}
                  </span>
                  <div className="text-xs text-gray-500 mt-1">{record.tokenId}</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                <div>
                  <span className="text-sm text-gray-600">Department:</span>
                  <div className="font-medium text-text">{record.department}</div>
                </div>
                <div>
                  <span className="text-sm text-gray-600">Doctor:</span>
                  <div className="font-medium text-text">{record.doctor}</div>
                </div>
              </div>

              <div className="bg-blue-50 rounded-lg p-3">
                <span className="text-sm text-gray-600">Summary:</span>
                <div className="font-medium text-blue-900 mt-1">{record.summary}</div>
              </div>

              <div className="mt-3 flex space-x-2">
                <button className="btn-secondary text-xs px-3 py-1">
                  View Details
                </button>
                <button className="btn-primary text-xs px-3 py-1">
                  Download Report
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* No Records State */}
      {records.length === 0 && !isSearching && (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Records Found</h3>
          <p className="text-gray-600">
            Enter an Aadhaar ID, Token ID, or Phone Number to search for patient records.
          </p>
        </div>
      )}

      {/* Search Instructions */}
      <div className="mt-6 p-4 bg-yellow-50 rounded-xl border border-yellow-200">
        <h4 className="font-semibold text-yellow-800 mb-2">📋 Search Instructions</h4>
        <ul className="text-sm text-yellow-700 space-y-1">
          <li>• Use Aadhaar ID for comprehensive record search</li>
          <li>• Token ID shows specific visit details</li>
          <li>• Phone number search requires exact match</li>
          <li>• Records are available for the last 5 years</li>
        </ul>
      </div>
    </div>
  );
};

export default PastRecords; 