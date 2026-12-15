import React, { useState, useEffect } from 'react';
import PatientService from '../database/patientService.js';

const PatientRecords = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState('name'); // name, aadhaar, phone
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [patientVisits, setPatientVisits] = useState([]);
  const [patientStats, setPatientStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    initializeDatabase();
  }, []);

  const initializeDatabase = async () => {
    const result = await PatientService.initializeDatabase();
    if (!result.success) {
      setError('Failed to initialize database');
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;

    setLoading(true);
    setError('');

    try {
      let result;
      switch (searchType) {
        case 'aadhaar':
          result = await PatientService.getPatientByAadhaar(searchQuery);
          if (result.success && result.patient) {
            setPatients([result.patient]);
          } else {
            setPatients([]);
            setError('No patient found with this Aadhaar number');
          }
          break;
        case 'phone':
          result = await PatientService.getPatientByPhone(searchQuery);
          if (result.success && result.patient) {
            setPatients([result.patient]);
          } else {
            setPatients([]);
            setError('No patient found with this phone number');
          }
          break;
        default:
          result = await PatientService.searchPatients(searchQuery);
          if (result.success) {
            setPatients(result.patients);
            if (result.patients.length === 0) {
              setError('No patients found matching your search');
            }
          } else {
            setError(result.error);
          }
      }
    } catch (error) {
      setError('Search failed: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const loadPatientDetails = async (patient) => {
    setSelectedPatient(patient);
    setLoading(true);

    try {
      // Load patient visits
      const visitsResult = await PatientService.getPatientVisits(patient.id);
      if (visitsResult.success) {
        setPatientVisits(visitsResult.visits);
      }

      // Load patient statistics
      const statsResult = await PatientService.getPatientStatistics(patient.id);
      if (statsResult.success) {
        setPatientStats(statsResult.statistics);
      }
    } catch (error) {
      setError('Failed to load patient details: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getVisitStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'emergency': return 'bg-red-100 text-red-800';
      case 'urgent': return 'bg-orange-100 text-orange-800';
      case 'normal': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-text">Patient Records</h2>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600">Total Patients:</span>
          <span className="text-sm font-medium text-primary-500">{patients.length}</span>
        </div>
      </div>

      {/* Search Section */}
      <div className="mb-6 p-4 bg-gray-50 rounded-xl">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">Search Type</label>
            <select
              className="input-field"
              value={searchType}
              onChange={(e) => setSearchType(e.target.value)}
            >
              <option value="name">Name</option>
              <option value="aadhaar">Aadhaar</option>
              <option value="phone">Phone</option>
            </select>
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">Search Query</label>
            <input
              className="input-field"
              placeholder={`Enter ${searchType}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
          </div>
          <div className="flex items-end">
            <button
              className="btn-primary px-6"
              onClick={handleSearch}
              disabled={loading || !searchQuery.trim()}
            >
              {loading ? 'Searching...' : 'Search'}
            </button>
          </div>
        </div>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      {/* Patient List */}
      {patients.length > 0 && (
        <div className="mb-6">
          <h3 className="font-semibold text-text mb-3">Search Results</h3>
          <div className="space-y-3">
            {patients.map((patient) => (
              <div
                key={patient.id}
                className={`p-4 border rounded-xl cursor-pointer transition-all hover:shadow-md ${
                  selectedPatient?.id === patient.id ? 'border-primary-500 bg-primary-50' : 'border-gray-200'
                }`}
                onClick={() => loadPatientDetails(patient)}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-text">{patient.name}</h4>
                    <p className="text-sm text-gray-600">
                      Age: {patient.age} | Gender: {patient.gender} | Phone: +91 {patient.phone}
                    </p>
                    {patient.aadhaar && (
                      <p className="text-sm text-gray-600">Aadhaar: {patient.aadhaar}</p>
                    )}
                  </div>
                  <div className="text-right">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      patient.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {patient.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Selected Patient Details */}
      {selectedPatient && (
        <div className="space-y-6">
          {/* Patient Information */}
          <div className="p-4 bg-blue-50 rounded-xl">
            <h3 className="font-semibold text-blue-800 mb-3">Patient Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium">Name:</span> {selectedPatient.name}
              </div>
              <div>
                <span className="font-medium">Age:</span> {selectedPatient.age} years
              </div>
              <div>
                <span className="font-medium">Gender:</span> {selectedPatient.gender}
              </div>
              <div>
                <span className="font-medium">Phone:</span> +91 {selectedPatient.phone}
              </div>
              {selectedPatient.aadhaar && (
                <div>
                  <span className="font-medium">Aadhaar:</span> {selectedPatient.aadhaar}
                </div>
              )}
              {selectedPatient.email && (
                <div>
                  <span className="font-medium">Email:</span> {selectedPatient.email}
                </div>
              )}
              {selectedPatient.address && (
                <div className="md:col-span-2">
                  <span className="font-medium">Address:</span> {selectedPatient.address}
                </div>
              )}
              {selectedPatient.bloodGroup && (
                <div>
                  <span className="font-medium">Blood Group:</span> {selectedPatient.bloodGroup}
                </div>
              )}
              {selectedPatient.allergies && selectedPatient.allergies.length > 0 && (
                <div className="md:col-span-2">
                  <span className="font-medium">Allergies:</span> {selectedPatient.allergies.join(', ')}
                </div>
              )}
            </div>
          </div>

          {/* Patient Statistics */}
          {patientStats && (
            <div className="p-4 bg-green-50 rounded-xl">
              <h3 className="font-semibold text-green-800 mb-3">Patient Statistics</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{patientStats.totalVisits}</div>
                  <div className="text-gray-600">Total Visits</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{patientStats.totalRecords}</div>
                  <div className="text-gray-600">Medical Records</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">
                    {Object.keys(patientStats.departments).length}
                  </div>
                  <div className="text-gray-600">Departments</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">
                    {patientStats.lastVisit ? formatDate(patientStats.lastVisit).split(',')[0] : 'N/A'}
                  </div>
                  <div className="text-gray-600">Last Visit</div>
                </div>
              </div>
            </div>
          )}

          {/* Visit History */}
          <div>
            <h3 className="font-semibold text-text mb-3">Visit History</h3>
            {patientVisits.length > 0 ? (
              <div className="space-y-3">
                {patientVisits.map((visit) => (
                  <div key={visit.id} className="p-4 border border-gray-200 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <h4 className="font-semibold text-text">Token: {visit.tokenId}</h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getVisitStatusColor(visit.status)}`}>
                          {visit.status}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(visit.priority)}`}>
                          {visit.priority}
                        </span>
                      </div>
                      <div className="text-sm text-gray-500">
                        {formatDate(visit.visitDate)}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm">
                      <div>
                        <span className="font-medium">Department:</span> {visit.department}
                      </div>
                      <div>
                        <span className="font-medium">Doctor:</span> {visit.doctor}
                      </div>
                      <div>
                        <span className="font-medium">Room:</span> {visit.room}
                      </div>
                      <div>
                        <span className="font-medium">Visit Type:</span> {visit.visitType}
                      </div>
                      <div>
                        <span className="font-medium">Token Type:</span> {visit.tokenType}
                      </div>
                      {visit.notes && (
                        <div className="md:col-span-3">
                          <span className="font-medium">Notes:</span> {visit.notes}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                No visit history found for this patient.
              </div>
            )}
          </div>
        </div>
      )}

      {/* No Results */}
      {patients.length === 0 && !loading && searchQuery && !error && (
        <div className="text-center py-8 text-gray-500">
          No patients found matching your search criteria.
        </div>
      )}
    </div>
  );
};

export default PatientRecords; 