// Database Schema Definitions
export const DATABASE_SCHEMA = {
  // Patients table
  patients: {
    id: 'auto-increment',
    aadhaar: 'string (unique)',
    name: 'string',
    age: 'number',
    gender: 'string (male/female/other)',
    phone: 'string',
    email: 'string (optional)',
    address: 'string',
    emergencyContact: {
      name: 'string',
      phone: 'string',
      relationship: 'string'
    },
    bloodGroup: 'string (optional)',
    allergies: 'array (optional)',
    medicalHistory: 'array (optional)',
    isActive: 'boolean',
    createdAt: 'date',
    updatedAt: 'date'
  },

  // Visits table
  visits: {
    id: 'auto-increment',
    patientId: 'number (foreign key)',
    tokenId: 'string (unique)',
    tokenType: 'string (temporary/permanent)',
    visitType: 'string (First Visit/Follow-up/Emergency/Routine Checkup/Consultation)',
    department: 'string',
    doctor: 'string',
    room: 'string',
    visitDate: 'date',
    status: 'string (active/completed/cancelled)',
    priority: 'string (normal/urgent/emergency)',
    notes: 'string (optional)',
    createdAt: 'date'
  },

  // Vitals table
  vitals: {
    id: 'auto-increment',
    visitId: 'number (foreign key)',
    patientId: 'number (foreign key)',
    temperature: 'number (optional)',
    heartRate: 'number (optional)',
    spo2: 'number (optional)',
    glucose: 'number (optional)',
    height: 'number (optional)',
    weight: 'number (optional)',
    bloodPressure: {
      systolic: 'number (optional)',
      diastolic: 'number (optional)'
    },
    recordedAt: 'date'
  },

  // Symptoms table
  symptoms: {
    id: 'auto-increment',
    visitId: 'number (foreign key)',
    patientId: 'number (foreign key)',
    symptoms: 'array (string)',
    otherText: 'string (optional)',
    recordedAt: 'date'
  },

  // BodyMap table
  bodyMaps: {
    id: 'auto-increment',
    visitId: 'number (foreign key)',
    patientId: 'number (foreign key)',
    regions: 'array (string)',
    painScale: 'number (optional)',
    painType: 'string (optional)',
    type: 'string (pain/muscle/skin)',
    recordedAt: 'date'
  },

  // Medical Records table
  medicalRecords: {
    id: 'auto-increment',
    visitId: 'number (foreign key)',
    patientId: 'number (foreign key)',
    summary: 'string',
    diagnosis: 'array (string)',
    recommendations: 'array (string)',
    prescriptions: 'array (object)',
    alerts: 'array (object)',
    status: 'string (stable/warning/critical)',
    recordDate: 'date',
    createdAt: 'date'
  },

  // Token Usage table
  tokenUsage: {
    id: 'auto-increment',
    phone: 'string',
    tokenType: 'string (temporary/permanent)',
    tokenId: 'string',
    usageDate: 'date'
  },

  // Doctors table
  doctors: {
    id: 'auto-increment',
    name: 'string',
    department: 'string',
    specialization: 'string (optional)',
    phone: 'string (optional)',
    email: 'string (optional)',
    isActive: 'boolean',
    createdAt: 'date'
  },

  // Departments table
  departments: {
    id: 'auto-increment',
    name: 'string (unique)',
    description: 'string (optional)',
    isActive: 'boolean',
    createdAt: 'date'
  },

  // Rooms table
  rooms: {
    id: 'auto-increment',
    roomNumber: 'string (unique)',
    department: 'string',
    type: 'string (consultation/emergency/operation)',
    isAvailable: 'boolean',
    createdAt: 'date'
  }
};

// Sample data for initialization
export const SAMPLE_DATA = {
  patients: [
    {
      aadhaar: '1234-5678-9012',
      name: 'Aryan Sharma',
      age: 32,
      gender: 'male',
      phone: '9876543210',
      email: 'aryan.sharma@email.com',
      address: '123 Main St, Delhi',
      emergencyContact: {
        name: 'Priya Sharma',
        phone: '9876543211',
        relationship: 'Spouse'
      },
      bloodGroup: 'B+',
      allergies: ['Penicillin'],
      medicalHistory: ['Hypertension'],
      isActive: true,
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-01')
    },
    {
      aadhaar: '4321-8765-2109',
      name: 'Priya Verma',
      age: 28,
      gender: 'female',
      phone: '9123456789',
      email: 'priya.verma@email.com',
      address: '456 Park Ave, Mumbai',
      emergencyContact: {
        name: 'Raj Verma',
        phone: '9123456790',
        relationship: 'Father'
      },
      bloodGroup: 'O+',
      allergies: [],
      medicalHistory: [],
      isActive: true,
      createdAt: new Date('2024-01-02'),
      updatedAt: new Date('2024-01-02')
    }
  ],

  doctors: [
    {
      name: 'Dr. Sarah Johnson',
      department: 'General Physician',
      specialization: 'Internal Medicine',
      phone: '9876543201',
      email: 'sarah.johnson@hospital.com',
      isActive: true,
      createdAt: new Date('2024-01-01')
    },
    {
      name: 'Dr. Michael Chen',
      department: 'Cardiologist',
      specialization: 'Cardiology',
      phone: '9876543202',
      email: 'michael.chen@hospital.com',
      isActive: true,
      createdAt: new Date('2024-01-01')
    },
    {
      name: 'Dr. Emily Davis',
      department: 'Dermatologist',
      specialization: 'Dermatology',
      phone: '9876543203',
      email: 'emily.davis@hospital.com',
      isActive: true,
      createdAt: new Date('2024-01-01')
    },
    {
      name: 'Dr. Rajeev Kumar',
      department: 'Orthopedic',
      specialization: 'Orthopedics',
      phone: '9876543204',
      email: 'rajeev.kumar@hospital.com',
      isActive: true,
      createdAt: new Date('2024-01-01')
    },
    {
      name: 'Dr. Priya Nair',
      department: 'Gynecologist',
      specialization: 'Gynecology',
      phone: '9876543205',
      email: 'priya.nair@hospital.com',
      isActive: true,
      createdAt: new Date('2024-01-01')
    },
    {
      name: 'Dr. Anil Mehta',
      department: 'Neurologist',
      specialization: 'Neurology',
      phone: '9876543206',
      email: 'anil.mehta@hospital.com',
      isActive: true,
      createdAt: new Date('2024-01-01')
    }
  ],

  departments: [
    { name: 'General Physician', description: 'General medical consultation', isActive: true, createdAt: new Date('2024-01-01') },
    { name: 'Cardiologist', description: 'Heart and cardiovascular care', isActive: true, createdAt: new Date('2024-01-01') },
    { name: 'Dermatologist', description: 'Skin and hair care', isActive: true, createdAt: new Date('2024-01-01') },
    { name: 'Orthopedic', description: 'Bone and joint care', isActive: true, createdAt: new Date('2024-01-01') },
    { name: 'Gynecologist', description: 'Women health care', isActive: true, createdAt: new Date('2024-01-01') },
    { name: 'Neurologist', description: 'Brain and nervous system care', isActive: true, createdAt: new Date('2024-01-01') },
    { name: 'Gastroenterologist', description: 'Digestive system care', isActive: true, createdAt: new Date('2024-01-01') },
    { name: 'Pulmonologist', description: 'Lung and respiratory care', isActive: true, createdAt: new Date('2024-01-01') },
    { name: 'Psychologist', description: 'Mental health care', isActive: true, createdAt: new Date('2024-01-01') },
    { name: 'ENT Specialist', description: 'Ear, nose, and throat care', isActive: true, createdAt: new Date('2024-01-01') },
    { name: 'Casualty', description: 'Emergency care', isActive: true, createdAt: new Date('2024-01-01') }
  ],

  rooms: [
    { roomNumber: '101', department: 'General Physician', type: 'consultation', isAvailable: true, createdAt: new Date('2024-01-01') },
    { roomNumber: '202', department: 'Cardiologist', type: 'consultation', isAvailable: true, createdAt: new Date('2024-01-01') },
    { roomNumber: '305', department: 'Dermatologist', type: 'consultation', isAvailable: true, createdAt: new Date('2024-01-01') },
    { roomNumber: '410', department: 'Orthopedic', type: 'consultation', isAvailable: true, createdAt: new Date('2024-01-01') },
    { roomNumber: '512', department: 'Gynecologist', type: 'consultation', isAvailable: true, createdAt: new Date('2024-01-01') },
    { roomNumber: '620', department: 'Neurologist', type: 'consultation', isAvailable: true, createdAt: new Date('2024-01-01') },
    { roomNumber: 'ER-01', department: 'Casualty', type: 'emergency', isAvailable: true, createdAt: new Date('2024-01-01') },
    { roomNumber: 'ER-02', department: 'Casualty', type: 'emergency', isAvailable: true, createdAt: new Date('2024-01-01') }
  ]
};

// Database indexes for better performance
export const DATABASE_INDEXES = {
  patients: [
    { name: 'aadhaar', keyPath: 'aadhaar', options: { unique: true } },
    { name: 'phone', keyPath: 'phone', options: { unique: false } },
    { name: 'email', keyPath: 'email', options: { unique: false } },
    { name: 'name', keyPath: 'name', options: { unique: false } }
  ],
  visits: [
    { name: 'patientId', keyPath: 'patientId', options: { unique: false } },
    { name: 'visitDate', keyPath: 'visitDate', options: { unique: false } },
    { name: 'tokenId', keyPath: 'tokenId', options: { unique: true } },
    { name: 'department', keyPath: 'department', options: { unique: false } },
    { name: 'status', keyPath: 'status', options: { unique: false } }
  ],
  vitals: [
    { name: 'visitId', keyPath: 'visitId', options: { unique: true } },
    { name: 'patientId', keyPath: 'patientId', options: { unique: false } },
    { name: 'recordedAt', keyPath: 'recordedAt', options: { unique: false } }
  ],
  symptoms: [
    { name: 'visitId', keyPath: 'visitId', options: { unique: false } },
    { name: 'patientId', keyPath: 'patientId', options: { unique: false } },
    { name: 'recordedAt', keyPath: 'recordedAt', options: { unique: false } }
  ],
  bodyMaps: [
    { name: 'visitId', keyPath: 'visitId', options: { unique: true } },
    { name: 'patientId', keyPath: 'patientId', options: { unique: false } },
    { name: 'recordedAt', keyPath: 'recordedAt', options: { unique: false } }
  ],
  medicalRecords: [
    { name: 'visitId', keyPath: 'visitId', options: { unique: true } },
    { name: 'patientId', keyPath: 'patientId', options: { unique: false } },
    { name: 'recordDate', keyPath: 'recordDate', options: { unique: false } },
    { name: 'status', keyPath: 'status', options: { unique: false } }
  ],
  tokenUsage: [
    { name: 'phone', keyPath: 'phone', options: { unique: false } },
    { name: 'tokenType', keyPath: 'tokenType', options: { unique: false } },
    { name: 'usageDate', keyPath: 'usageDate', options: { unique: false } }
  ],
  doctors: [
    { name: 'department', keyPath: 'department', options: { unique: false } },
    { name: 'name', keyPath: 'name', options: { unique: false } },
    { name: 'isActive', keyPath: 'isActive', options: { unique: false } }
  ],
  departments: [
    { name: 'name', keyPath: 'name', options: { unique: true } },
    { name: 'isActive', keyPath: 'isActive', options: { unique: false } }
  ],
  rooms: [
    { name: 'roomNumber', keyPath: 'roomNumber', options: { unique: true } },
    { name: 'department', keyPath: 'department', options: { unique: false } },
    { name: 'isAvailable', keyPath: 'isAvailable', options: { unique: false } }
  ]
}; 