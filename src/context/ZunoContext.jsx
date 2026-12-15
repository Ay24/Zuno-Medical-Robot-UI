import React, { createContext, useContext, useState, useEffect } from 'react';
import PatientService from '../database/patientService.js';

const TOKEN_LIMIT = 3;

const ZunoContext = createContext();

export const useZuno = () => useContext(ZunoContext);

export const ZunoProvider = ({ children }) => {
  // Token usage tracking by phone number
  const [tempTokenUsage, setTempTokenUsage] = useState(() => {
    const usage = localStorage.getItem('zuno_temp_token_usage');
    return usage ? JSON.parse(usage) : {};
  });

  useEffect(() => {
    localStorage.setItem('zuno_temp_token_usage', JSON.stringify(tempTokenUsage));
  }, [tempTokenUsage]);

  // Session/patient data
  const [session, setSession] = useState({});
  const [databaseInitialized, setDatabaseInitialized] = useState(false);

  // Initialize database on mount
  useEffect(() => {
    const initDB = async () => {
      try {
        await PatientService.initializeDatabase();
        setDatabaseInitialized(true);
      } catch (error) {
        console.error('Failed to initialize database:', error);
      }
    };
    initDB();
  }, []);

  // Check temp token usage for a phone number
  const getTempTokenCount = (phone) => {
    return tempTokenUsage[phone] || 0;
  };

  // Check if temp token limit reached for a phone number
  const isTempTokenLimitReached = (phone) => {
    return getTempTokenCount(phone) >= TOKEN_LIMIT;
  };

  // Increment temp token usage for a phone number
  const useTempToken = (phone) => {
    setTempTokenUsage(prev => ({
      ...prev,
      [phone]: (prev[phone] || 0) + 1
    }));
  };

  // Reset session
  const resetSession = () => {
    setSession({});
  };

  // Save session data
  const saveSessionData = (data) => {
    setSession((prev) => ({ ...prev, ...data }));
  };

  // Database operations
  const createPatient = async (patientData) => {
    if (!databaseInitialized) {
      return { success: false, error: 'Database not initialized' };
    }
    return await PatientService.createPatient(patientData);
  };

  const getPatient = async (patientId) => {
    if (!databaseInitialized) {
      return { success: false, error: 'Database not initialized' };
    }
    return await PatientService.getPatient(patientId);
  };

  const getPatientByAadhaar = async (aadhaar) => {
    if (!databaseInitialized) {
      return { success: false, error: 'Database not initialized' };
    }
    return await PatientService.getPatientByAadhaar(aadhaar);
  };

  const getPatientByPhone = async (phone) => {
    if (!databaseInitialized) {
      return { success: false, error: 'Database not initialized' };
    }
    return await PatientService.getPatientByPhone(phone);
  };

  const updatePatient = async (patientId, updates) => {
    if (!databaseInitialized) {
      return { success: false, error: 'Database not initialized' };
    }
    return await PatientService.updatePatient(patientId, updates);
  };

  const searchPatients = async (query) => {
    if (!databaseInitialized) {
      return { success: false, error: 'Database not initialized' };
    }
    return await PatientService.searchPatients(query);
  };

  const createVisit = async (visitData) => {
    if (!databaseInitialized) {
      return { success: false, error: 'Database not initialized' };
    }
    return await PatientService.createVisit(visitData);
  };

  const getPatientVisits = async (patientId) => {
    if (!databaseInitialized) {
      return { success: false, error: 'Database not initialized' };
    }
    return await PatientService.getPatientVisits(patientId);
  };

  const getVisitByToken = async (tokenId) => {
    if (!databaseInitialized) {
      return { success: false, error: 'Database not initialized' };
    }
    return await PatientService.getVisitByToken(tokenId);
  };

  const getVisitDetails = async (visitId) => {
    if (!databaseInitialized) {
      return { success: false, error: 'Database not initialized' };
    }
    return await PatientService.getVisitDetails(visitId);
  };

  const createCompleteVisit = async (visitData, vitalsData, symptomsData, bodyMapData, medicalRecordData) => {
    if (!databaseInitialized) {
      return { success: false, error: 'Database not initialized' };
    }
    return await PatientService.createCompleteVisit(visitData, vitalsData, symptomsData, bodyMapData, medicalRecordData);
  };

  const addMedicalRecord = async (recordData) => {
    if (!databaseInitialized) {
      return { success: false, error: 'Database not initialized' };
    }
    return await PatientService.addMedicalRecord(recordData);
  };

  const getPatientMedicalHistory = async (patientId) => {
    if (!databaseInitialized) {
      return { success: false, error: 'Database not initialized' };
    }
    return await PatientService.getPatientMedicalHistory(patientId);
  };

  const addTokenUsage = async (usageData) => {
    if (!databaseInitialized) {
      return { success: false, error: 'Database not initialized' };
    }
    return await PatientService.addTokenUsage(usageData);
  };

  const getTokenUsageByPhone = async (phone) => {
    if (!databaseInitialized) {
      return { success: false, error: 'Database not initialized' };
    }
    return await PatientService.getTokenUsageByPhone(phone);
  };

  const getPatientStatistics = async (patientId) => {
    if (!databaseInitialized) {
      return { success: false, error: 'Database not initialized' };
    }
    return await PatientService.getPatientStatistics(patientId);
  };

  const getVisitStatistics = async (startDate, endDate) => {
    if (!databaseInitialized) {
      return { success: false, error: 'Database not initialized' };
    }
    return await PatientService.getVisitStatistics(startDate, endDate);
  };

  const exportPatientData = async (patientId) => {
    if (!databaseInitialized) {
      return { success: false, error: 'Database not initialized' };
    }
    return await PatientService.exportPatientData(patientId);
  };

  const generateTokenId = async () => {
    return await PatientService.generateTokenId();
  };

  const getAvailableDoctors = async (department) => {
    if (!databaseInitialized) {
      return { success: false, error: 'Database not initialized' };
    }
    return await PatientService.getAvailableDoctors(department);
  };

  const getAvailableRooms = async (department) => {
    if (!databaseInitialized) {
      return { success: false, error: 'Database not initialized' };
    }
    return await PatientService.getAvailableRooms(department);
  };

  // Database maintenance
  const clearDatabase = async () => {
    if (!databaseInitialized) {
      return { success: false, error: 'Database not initialized' };
    }
    return await PatientService.clearDatabase();
  };

  const exportDatabase = async () => {
    if (!databaseInitialized) {
      return { success: false, error: 'Database not initialized' };
    }
    return await PatientService.exportDatabase();
  };

  const importDatabase = async (data) => {
    if (!databaseInitialized) {
      return { success: false, error: 'Database not initialized' };
    }
    return await PatientService.importDatabase(data);
  };

  // Context value
  const value = {
    // Token management
    TOKEN_LIMIT,
    getTempTokenCount,
    isTempTokenLimitReached,
    useTempToken,
    
    // Session management
    session,
    saveSessionData,
    resetSession,
    
    // Database status
    databaseInitialized,
    
    // Patient operations
    getPatientByAadhaar,
    createPatient,
    getPatient,
    getPatientByPhone,
    updatePatient,
    searchPatients,
    
    // Visit operations
    createVisit,
    getPatientVisits,
    getVisitByToken,
    getVisitDetails,
    createCompleteVisit,
    
    // Medical records
    addMedicalRecord,
    getPatientMedicalHistory,
    
    // Token usage
    addTokenUsage,
    getTokenUsageByPhone,
    
    // Analytics
    getPatientStatistics,
    getVisitStatistics,
    exportPatientData,
    
    // Utilities
    generateTokenId,
    getAvailableDoctors,
    getAvailableRooms,
    
    // Database maintenance
    clearDatabase,
    exportDatabase,
    importDatabase,
  };

  return <ZunoContext.Provider value={value}>{children}</ZunoContext.Provider>;
}; 