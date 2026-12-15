import zunoDB from './database.js';

// Patient Service - High-level functions for patient management
export class PatientService {
  // Patient Management
  static async createPatient(patientData) {
    try {
      // Check if patient already exists
      if (patientData.aadhaar) {
        const existingPatient = await zunoDB.getPatientByAadhaar(patientData.aadhaar);
        if (existingPatient) {
          throw new Error('Patient with this Aadhaar already exists');
        }
      }

      const patientId = await zunoDB.addPatient(patientData);
      return { success: true, patientId, message: 'Patient created successfully' };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  static async getPatient(patientId) {
    try {
      const patient = await zunoDB.get('patients', patientId);
      if (!patient) {
        throw new Error('Patient not found');
      }
      return { success: true, patient };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  static async getPatientByAadhaar(aadhaar) {
    try {
      const patient = await zunoDB.getPatientByAadhaar(aadhaar);
      return { success: true, patient };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  static async getPatientByPhone(phone) {
    try {
      const patient = await zunoDB.getPatientByPhone(phone);
      return { success: true, patient };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  static async updatePatient(patientId, updates) {
    try {
      await zunoDB.updatePatient(patientId, updates);
      return { success: true, message: 'Patient updated successfully' };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  static async searchPatients(query) {
    try {
      const patients = await zunoDB.searchPatients(query);
      return { success: true, patients };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Visit Management
  static async createVisit(visitData) {
    try {
      const visitId = await zunoDB.addVisit(visitData);
      return { success: true, visitId, message: 'Visit created successfully' };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  static async getPatientVisits(patientId) {
    try {
      const visits = await zunoDB.getPatientVisits(patientId);
      return { success: true, visits };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  static async getVisitByToken(tokenId) {
    try {
      const visit = await zunoDB.getVisitByToken(tokenId);
      return { success: true, visit };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  static async getVisitDetails(visitId) {
    try {
      const visit = await zunoDB.get('visits', visitId);
      if (!visit) {
        throw new Error('Visit not found');
      }

      // Get all related data
      const vitals = await zunoDB.getVitalsByVisit(visitId);
      const symptoms = await zunoDB.getSymptomsByVisit(visitId);
      const bodyMap = await zunoDB.getBodyMapByVisit(visitId);
      const medicalRecord = await zunoDB.getAll('medicalRecords', 'visitId', visitId);

      return {
        success: true,
        visit: {
          ...visit,
          vitals: vitals[0] || null,
          symptoms: symptoms[0] || null,
          bodyMap: bodyMap[0] || null,
          medicalRecord: medicalRecord[0] || null
        }
      };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Complete Visit Workflow
  static async createCompleteVisit(visitData, vitalsData, symptomsData, bodyMapData, medicalRecordData) {
    try {
      const visitId = await zunoDB.createCompleteVisit(
        visitData,
        vitalsData,
        symptomsData,
        bodyMapData,
        medicalRecordData
      );
      return { success: true, visitId, message: 'Complete visit created successfully' };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Medical Records
  static async addMedicalRecord(recordData) {
    try {
      const recordId = await zunoDB.addMedicalRecord(recordData);
      return { success: true, recordId, message: 'Medical record added successfully' };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  static async getPatientMedicalHistory(patientId) {
    try {
      const records = await zunoDB.getMedicalRecordsByPatient(patientId);
      return { success: true, records };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Token Management
  static async addTokenUsage(usageData) {
    try {
      const usageId = await zunoDB.addTokenUsage(usageData);
      return { success: true, usageId, message: 'Token usage recorded successfully' };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  static async getTokenUsageByPhone(phone) {
    try {
      const usage = await zunoDB.getTokenUsageByPhone(phone);
      return { success: true, usage };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Analytics and Reporting
  static async getPatientStatistics(patientId) {
    try {
      const visits = await zunoDB.getPatientVisits(patientId);
      const records = await zunoDB.getMedicalRecordsByPatient(patientId);

      const statistics = {
        totalVisits: visits.length,
        visitTypes: visits.reduce((acc, visit) => {
          acc[visit.visitType] = (acc[visit.visitType] || 0) + 1;
          return acc;
        }, {}),
        departments: visits.reduce((acc, visit) => {
          acc[visit.department] = (acc[visit.department] || 0) + 1;
          return acc;
        }, {}),
        lastVisit: visits.length > 0 ? visits[visits.length - 1].visitDate : null,
        totalRecords: records.length
      };

      return { success: true, statistics };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  static async getVisitStatistics(startDate, endDate) {
    try {
      const statistics = await zunoDB.getVisitStatistics(startDate, endDate);
      return { success: true, statistics };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Data Export/Import
  static async exportPatientData(patientId) {
    try {
      const patient = await zunoDB.get('patients', patientId);
      const visits = await zunoDB.getPatientVisits(patientId);
      const records = await zunoDB.getMedicalRecordsByPatient(patientId);

      const patientData = {
        patient,
        visits: await Promise.all(visits.map(async (visit) => {
          const vitals = await zunoDB.getVitalsByVisit(visit.id);
          const symptoms = await zunoDB.getSymptomsByVisit(visit.id);
          const bodyMap = await zunoDB.getBodyMapByVisit(visit.id);
          const medicalRecord = await zunoDB.getAll('medicalRecords', 'visitId', visit.id);

          return {
            ...visit,
            vitals: vitals[0] || null,
            symptoms: symptoms[0] || null,
            bodyMap: bodyMap[0] || null,
            medicalRecord: medicalRecord[0] || null
          };
        })),
        medicalRecords: records
      };

      return { success: true, data: patientData };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Utility Functions
  static async generateTokenId() {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substr(2, 5);
    return `ZN-${timestamp}-${random}`.toUpperCase();
  }

  static async getAvailableDoctors(department) {
    try {
      const doctors = await zunoDB.getAll('doctors', 'department', department);
      const activeDoctors = doctors.filter(doctor => doctor.isActive);
      return { success: true, doctors: activeDoctors };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  static async getAvailableRooms(department) {
    try {
      const rooms = await zunoDB.getAll('rooms', 'department', department);
      const availableRooms = rooms.filter(room => room.isAvailable);
      return { success: true, rooms: availableRooms };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Database Maintenance
  static async initializeDatabase() {
    try {
      await zunoDB.init();
      return { success: true, message: 'Database initialized successfully' };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  static async clearDatabase() {
    try {
      await zunoDB.clearDatabase();
      return { success: true, message: 'Database cleared successfully' };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  static async exportDatabase() {
    try {
      const data = await zunoDB.exportData();
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  static async importDatabase(data) {
    try {
      await zunoDB.importData(data);
      return { success: true, message: 'Database imported successfully' };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
}

export default PatientService; 