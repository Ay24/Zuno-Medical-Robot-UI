import zunoDB from './database.js';
import { SAMPLE_DATA } from './schema.js';

// Database initialization with sample data
export const initializeDatabaseWithSampleData = async () => {
  try {
    // Initialize database
    await zunoDB.init();
    
    // Check if data already exists
    const existingPatients = await zunoDB.getAll('patients');
    if (existingPatients.length > 0) {
      console.log('Database already contains data, skipping initialization');
      return { success: true, message: 'Database already initialized' };
    }

    console.log('Initializing database with sample data...');

    // Add sample patients
    for (const patient of SAMPLE_DATA.patients) {
      await zunoDB.addPatient(patient);
    }

    // Add sample doctors
    for (const doctor of SAMPLE_DATA.doctors) {
      await zunoDB.add('doctors', doctor);
    }

    // Add sample departments
    for (const department of SAMPLE_DATA.departments) {
      await zunoDB.add('departments', department);
    }

    // Add sample rooms
    for (const room of SAMPLE_DATA.rooms) {
      await zunoDB.add('rooms', room);
    }

    // Add sample visits for existing patients
    const patients = await zunoDB.getAll('patients');
    const doctors = await zunoDB.getAll('doctors');
    const rooms = await zunoDB.getAll('rooms');

    // Create sample visits
    const sampleVisits = [
      {
        patientId: patients[0].id,
        tokenId: 'ZN-001-2024',
        tokenType: 'permanent',
        visitType: 'Follow-up',
        department: 'General Physician',
        doctor: doctors[0].name,
        room: rooms[0].roomNumber,
        visitDate: new Date('2024-01-15'),
        status: 'completed',
        priority: 'normal',
        notes: 'Regular checkup, patient doing well'
      },
      {
        patientId: patients[0].id,
        tokenId: 'ZN-002-2024',
        tokenType: 'temporary',
        visitType: 'Emergency',
        department: 'Casualty',
        doctor: doctors[1].name,
        room: rooms[6].roomNumber,
        visitDate: new Date('2024-02-01'),
        status: 'completed',
        priority: 'emergency',
        notes: 'Chest pain, ECG normal, discharged with medication'
      },
      {
        patientId: patients[1].id,
        tokenId: 'ZN-003-2024',
        tokenType: 'permanent',
        visitType: 'First Visit',
        department: 'Gynecologist',
        doctor: doctors[4].name,
        room: rooms[4].roomNumber,
        visitDate: new Date('2024-01-20'),
        status: 'completed',
        priority: 'normal',
        notes: 'Routine gynecological examination'
      }
    ];

    for (const visit of sampleVisits) {
      await zunoDB.addVisit(visit);
    }

    // Add sample vitals
    const visits = await zunoDB.getAll('visits');
    const sampleVitals = [
      {
        visitId: visits[0].id,
        patientId: patients[0].id,
        temperature: 98.6,
        heartRate: 72,
        spo2: 98,
        glucose: 95,
        height: 175,
        weight: 70,
        bloodPressure: { systolic: 120, diastolic: 80 },
        recordedAt: new Date('2024-01-15')
      },
      {
        visitId: visits[1].id,
        patientId: patients[0].id,
        temperature: 99.2,
        heartRate: 85,
        spo2: 96,
        glucose: 102,
        height: 175,
        weight: 70,
        bloodPressure: { systolic: 135, diastolic: 85 },
        recordedAt: new Date('2024-02-01')
      },
      {
        visitId: visits[2].id,
        patientId: patients[1].id,
        temperature: 98.4,
        heartRate: 68,
        spo2: 99,
        glucose: 88,
        height: 162,
        weight: 55,
        bloodPressure: { systolic: 110, diastolic: 70 },
        recordedAt: new Date('2024-01-20')
      }
    ];

    for (const vitals of sampleVitals) {
      await zunoDB.addVitals(vitals);
    }

    // Add sample symptoms
    const sampleSymptoms = [
      {
        visitId: visits[0].id,
        patientId: patients[0].id,
        symptoms: ['fever', 'cough'],
        otherText: 'Mild cold symptoms',
        recordedAt: new Date('2024-01-15')
      },
      {
        visitId: visits[1].id,
        patientId: patients[0].id,
        symptoms: ['heart', 'chest-pain'],
        otherText: 'Sharp chest pain lasting 30 minutes',
        recordedAt: new Date('2024-02-01')
      },
      {
        visitId: visits[2].id,
        patientId: patients[1].id,
        symptoms: ['urine', 'stomach'],
        otherText: 'Regular checkup',
        recordedAt: new Date('2024-01-20')
      }
    ];

    for (const symptoms of sampleSymptoms) {
      await zunoDB.addSymptoms(symptoms);
    }

    // Add sample body maps
    const sampleBodyMaps = [
      {
        visitId: visits[1].id,
        patientId: patients[0].id,
        regions: ['chest', 'left-shoulder'],
        painScale: 8,
        painType: 'sharp',
        type: 'pain',
        recordedAt: new Date('2024-02-01')
      }
    ];

    for (const bodyMap of sampleBodyMaps) {
      await zunoDB.addBodyMap(bodyMap);
    }

    // Add sample medical records
    const sampleMedicalRecords = [
      {
        visitId: visits[0].id,
        patientId: patients[0].id,
        summary: 'Patient presents with mild cold symptoms. Vitals are normal.',
        diagnosis: ['Viral Fever', 'Upper Respiratory Infection'],
        recommendations: [
          'Rest for 2-3 days',
          'Increase fluid intake',
          'Take prescribed medications',
          'Follow up if symptoms worsen'
        ],
        prescriptions: [
          {
            medicine: 'Paracetamol 500mg',
            dosage: '1 tablet every 6 hours',
            duration: '3 days'
          },
          {
            medicine: 'Vitamin C tablets',
            dosage: '1 tablet daily',
            duration: '7 days'
          }
        ],
        alerts: [],
        status: 'stable',
        recordDate: new Date('2024-01-15'),
        createdAt: new Date('2024-01-15')
      },
      {
        visitId: visits[1].id,
        patientId: patients[0].id,
        summary: 'Patient presented with chest pain. ECG and vitals normal. Likely musculoskeletal pain.',
        diagnosis: ['Chest Wall Pain', 'Musculoskeletal Pain'],
        recommendations: [
          'Avoid heavy lifting',
          'Apply warm compress',
          'Take pain medications as prescribed',
          'Return if pain worsens'
        ],
        prescriptions: [
          {
            medicine: 'Ibuprofen 400mg',
            dosage: '1 tablet every 8 hours',
            duration: '5 days'
          }
        ],
        alerts: [
          {
            type: 'warning',
            message: 'Monitor for any recurrence of chest pain'
          }
        ],
        status: 'stable',
        recordDate: new Date('2024-02-01'),
        createdAt: new Date('2024-02-01')
      },
      {
        visitId: visits[2].id,
        patientId: patients[1].id,
        summary: 'Routine gynecological examination. All parameters normal.',
        diagnosis: ['Normal Gynecological Examination'],
        recommendations: [
          'Continue regular checkups',
          'Maintain healthy lifestyle',
          'Follow up in 6 months'
        ],
        prescriptions: [],
        alerts: [],
        status: 'stable',
        recordDate: new Date('2024-01-20'),
        createdAt: new Date('2024-01-20')
      }
    ];

    for (const record of sampleMedicalRecords) {
      await zunoDB.addMedicalRecord(record);
    }

    // Add sample token usage
    const sampleTokenUsage = [
      {
        phone: '9876543210',
        tokenType: 'permanent',
        tokenId: 'ZN-001-2024',
        usageDate: new Date('2024-01-15')
      },
      {
        phone: '9876543210',
        tokenType: 'temporary',
        tokenId: 'ZN-002-2024',
        usageDate: new Date('2024-02-01')
      },
      {
        phone: '9123456789',
        tokenType: 'permanent',
        tokenId: 'ZN-003-2024',
        usageDate: new Date('2024-01-20')
      }
    ];

    for (const usage of sampleTokenUsage) {
      await zunoDB.addTokenUsage(usage);
    }

    console.log('Database initialized successfully with sample data');
    return { 
      success: true, 
      message: 'Database initialized with sample data',
      stats: {
        patients: patients.length,
        doctors: doctors.length,
        departments: SAMPLE_DATA.departments.length,
        rooms: rooms.length,
        visits: sampleVisits.length,
        medicalRecords: sampleMedicalRecords.length
      }
    };

  } catch (error) {
    console.error('Failed to initialize database:', error);
    return { success: false, error: error.message };
  }
};

// Function to reset database
export const resetDatabase = async () => {
  try {
    await zunoDB.clearDatabase();
    const result = await initializeDatabaseWithSampleData();
    return result;
  } catch (error) {
    console.error('Failed to reset database:', error);
    return { success: false, error: error.message };
  }
};

// Function to export database
export const exportDatabaseData = async () => {
  try {
    const data = await zunoDB.exportData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `zuno-database-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    return { success: true, message: 'Database exported successfully' };
  } catch (error) {
    console.error('Failed to export database:', error);
    return { success: false, error: error.message };
  }
};

// Function to import database
export const importDatabaseData = async (file) => {
  try {
    const text = await file.text();
    const data = JSON.parse(text);
    await zunoDB.importData(data);
    return { success: true, message: 'Database imported successfully' };
  } catch (error) {
    console.error('Failed to import database:', error);
    return { success: false, error: error.message };
  }
};

export default {
  initializeDatabaseWithSampleData,
  resetDatabase,
  exportDatabaseData,
  importDatabaseData
}; 