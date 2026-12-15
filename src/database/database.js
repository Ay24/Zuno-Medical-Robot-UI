// Database configuration and initialization
class ZunoDatabase {
  constructor() {
    this.dbName = 'ZunoMedicalDB';
    this.version = 1;
    this.db = null;
  }

  // Initialize database
  async init() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.version);

      request.onerror = () => {
        reject('Failed to open database');
      };

      request.onsuccess = () => {
        this.db = request.result;
        resolve(this.db);
      };

      request.onupgradeneeded = (event) => {
        const db = event.target.result;

        // Patients table
        if (!db.objectStoreNames.contains('patients')) {
          const patientStore = db.createObjectStore('patients', { keyPath: 'id', autoIncrement: true });
          patientStore.createIndex('aadhaar', 'aadhaar', { unique: true });
          patientStore.createIndex('phone', 'phone', { unique: false });
          patientStore.createIndex('email', 'email', { unique: false });
        }

        // Visits table
        if (!db.objectStoreNames.contains('visits')) {
          const visitStore = db.createObjectStore('visits', { keyPath: 'id', autoIncrement: true });
          visitStore.createIndex('patientId', 'patientId', { unique: false });
          visitStore.createIndex('visitDate', 'visitDate', { unique: false });
          visitStore.createIndex('tokenId', 'tokenId', { unique: true });
          visitStore.createIndex('department', 'department', { unique: false });
        }

        // Vitals table
        if (!db.objectStoreNames.contains('vitals')) {
          const vitalsStore = db.createObjectStore('vitals', { keyPath: 'id', autoIncrement: true });
          vitalsStore.createIndex('visitId', 'visitId', { unique: true });
          vitalsStore.createIndex('patientId', 'patientId', { unique: false });
        }

        // Symptoms table
        if (!db.objectStoreNames.contains('symptoms')) {
          const symptomsStore = db.createObjectStore('symptoms', { keyPath: 'id', autoIncrement: true });
          symptomsStore.createIndex('visitId', 'visitId', { unique: false });
          symptomsStore.createIndex('patientId', 'patientId', { unique: false });
        }

        // BodyMap table
        if (!db.objectStoreNames.contains('bodyMaps')) {
          const bodyMapStore = db.createObjectStore('bodyMaps', { keyPath: 'id', autoIncrement: true });
          bodyMapStore.createIndex('visitId', 'visitId', { unique: true });
          bodyMapStore.createIndex('patientId', 'patientId', { unique: false });
        }

        // Medical Records table
        if (!db.objectStoreNames.contains('medicalRecords')) {
          const recordsStore = db.createObjectStore('medicalRecords', { keyPath: 'id', autoIncrement: true });
          recordsStore.createIndex('visitId', 'visitId', { unique: true });
          recordsStore.createIndex('patientId', 'patientId', { unique: false });
          recordsStore.createIndex('recordDate', 'recordDate', { unique: false });
        }

        // Token Usage table
        if (!db.objectStoreNames.contains('tokenUsage')) {
          const tokenStore = db.createObjectStore('tokenUsage', { keyPath: 'id', autoIncrement: true });
          tokenStore.createIndex('phone', 'phone', { unique: false });
          tokenStore.createIndex('tokenType', 'tokenType', { unique: false });
          tokenStore.createIndex('usageDate', 'usageDate', { unique: false });
        }

        // Doctors table
        if (!db.objectStoreNames.contains('doctors')) {
          const doctorStore = db.createObjectStore('doctors', { keyPath: 'id', autoIncrement: true });
          doctorStore.createIndex('department', 'department', { unique: false });
          doctorStore.createIndex('name', 'name', { unique: false });
        }

        // Departments table
        if (!db.objectStoreNames.contains('departments')) {
          const deptStore = db.createObjectStore('departments', { keyPath: 'id', autoIncrement: true });
          deptStore.createIndex('name', 'name', { unique: true });
        }

        // Rooms table
        if (!db.objectStoreNames.contains('rooms')) {
          const roomStore = db.createObjectStore('rooms', { keyPath: 'id', autoIncrement: true });
          roomStore.createIndex('roomNumber', 'roomNumber', { unique: true });
          roomStore.createIndex('department', 'department', { unique: false });
        }
      };
    });
  }

  // Generic CRUD operations
  async add(storeName, data) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([storeName], 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.add(data);

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async get(storeName, id) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([storeName], 'readonly');
      const store = transaction.objectStore(storeName);
      const request = store.get(id);

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async getAll(storeName, indexName = null, indexValue = null) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([storeName], 'readonly');
      const store = transaction.objectStore(storeName);
      const request = indexName && indexValue 
        ? store.index(indexName).getAll(indexValue)
        : store.getAll();

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async update(storeName, data) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([storeName], 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.put(data);

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async delete(storeName, id) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([storeName], 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.delete(id);

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  // Patient-specific operations
  async addPatient(patientData) {
    const patient = {
      ...patientData,
      createdAt: new Date(),
      updatedAt: new Date(),
      isActive: true
    };
    return this.add('patients', patient);
  }

  async getPatientByAadhaar(aadhaar) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(['patients'], 'readonly');
      const store = transaction.objectStore('patients');
      const request = store.index('aadhaar').get(aadhaar);

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async getPatientByPhone(phone) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(['patients'], 'readonly');
      const store = transaction.objectStore('patients');
      const request = store.index('phone').getAll(phone);

      request.onsuccess = () => resolve(request.result[0]); // Return first match
      request.onerror = () => reject(request.error);
    });
  }

  async updatePatient(patientId, updates) {
    const patient = await this.get('patients', patientId);
    if (!patient) throw new Error('Patient not found');
    
    const updatedPatient = {
      ...patient,
      ...updates,
      updatedAt: new Date()
    };
    return this.update('patients', updatedPatient);
  }

  // Visit-specific operations
  async addVisit(visitData) {
    const visit = {
      ...visitData,
      visitDate: new Date(),
      createdAt: new Date(),
      status: 'active'
    };
    return this.add('visits', visit);
  }

  async getPatientVisits(patientId) {
    return this.getAll('visits', 'patientId', patientId);
  }

  async getVisitByToken(tokenId) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(['visits'], 'readonly');
      const store = transaction.objectStore('visits');
      const request = store.index('tokenId').get(tokenId);

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  // Vitals operations
  async addVitals(vitalsData) {
    const vitals = {
      ...vitalsData,
      recordedAt: new Date()
    };
    return this.add('vitals', vitals);
  }

  async getVitalsByVisit(visitId) {
    return this.getAll('vitals', 'visitId', visitId);
  }

  // Symptoms operations
  async addSymptoms(symptomsData) {
    const symptoms = {
      ...symptomsData,
      recordedAt: new Date()
    };
    return this.add('symptoms', symptoms);
  }

  async getSymptomsByVisit(visitId) {
    return this.getAll('symptoms', 'visitId', visitId);
  }

  // BodyMap operations
  async addBodyMap(bodyMapData) {
    const bodyMap = {
      ...bodyMapData,
      recordedAt: new Date()
    };
    return this.add('bodyMaps', bodyMap);
  }

  async getBodyMapByVisit(visitId) {
    return this.getAll('bodyMaps', 'visitId', visitId);
  }

  // Medical Records operations
  async addMedicalRecord(recordData) {
    const record = {
      ...recordData,
      recordDate: new Date(),
      createdAt: new Date()
    };
    return this.add('medicalRecords', record);
  }

  async getMedicalRecordsByPatient(patientId) {
    return this.getAll('medicalRecords', 'patientId', patientId);
  }

  // Token Usage operations
  async addTokenUsage(usageData) {
    const usage = {
      ...usageData,
      usageDate: new Date()
    };
    return this.add('tokenUsage', usage);
  }

  async getTokenUsageByPhone(phone) {
    return this.getAll('tokenUsage', 'phone', phone);
  }

  // Complete visit workflow
  async createCompleteVisit(visitData, vitalsData, symptomsData, bodyMapData, medicalRecordData) {
    const transaction = this.db.transaction(['visits', 'vitals', 'symptoms', 'bodyMaps', 'medicalRecords'], 'readwrite');
    
    return new Promise((resolve, reject) => {
      try {
        // Add visit
        const visitStore = transaction.objectStore('visits');
        const visitRequest = visitStore.add({
          ...visitData,
          visitDate: new Date(),
          createdAt: new Date(),
          status: 'active'
        });

        visitRequest.onsuccess = () => {
          const visitId = visitRequest.result;
          
          // Add vitals
          if (vitalsData) {
            const vitalsStore = transaction.objectStore('vitals');
            vitalsStore.add({
              ...vitalsData,
              visitId,
              patientId: visitData.patientId,
              recordedAt: new Date()
            });
          }

          // Add symptoms
          if (symptomsData) {
            const symptomsStore = transaction.objectStore('symptoms');
            symptomsStore.add({
              ...symptomsData,
              visitId,
              patientId: visitData.patientId,
              recordedAt: new Date()
            });
          }

          // Add body map
          if (bodyMapData) {
            const bodyMapStore = transaction.objectStore('bodyMaps');
            bodyMapStore.add({
              ...bodyMapData,
              visitId,
              patientId: visitData.patientId,
              recordedAt: new Date()
            });
          }

          // Add medical record
          if (medicalRecordData) {
            const recordsStore = transaction.objectStore('medicalRecords');
            recordsStore.add({
              ...medicalRecordData,
              visitId,
              patientId: visitData.patientId,
              recordDate: new Date(),
              createdAt: new Date()
            });
          }

          resolve(visitId);
        };

        visitRequest.onerror = () => reject(visitRequest.error);
      } catch (error) {
        reject(error);
      }
    });
  }

  // Search and analytics
  async searchPatients(query) {
    const allPatients = await this.getAll('patients');
    return allPatients.filter(patient => 
      patient.name?.toLowerCase().includes(query.toLowerCase()) ||
      patient.aadhaar?.includes(query) ||
      patient.phone?.includes(query)
    );
  }

  async getVisitStatistics(startDate, endDate) {
    const allVisits = await this.getAll('visits');
    const filteredVisits = allVisits.filter(visit => 
      visit.visitDate >= startDate && visit.visitDate <= endDate
    );

    return {
      totalVisits: filteredVisits.length,
      byDepartment: filteredVisits.reduce((acc, visit) => {
        acc[visit.department] = (acc[visit.department] || 0) + 1;
        return acc;
      }, {}),
      byTokenType: filteredVisits.reduce((acc, visit) => {
        acc[visit.tokenType] = (acc[visit.tokenType] || 0) + 1;
        return acc;
      }, {})
    };
  }

  // Database maintenance
  async clearDatabase() {
    const stores = ['patients', 'visits', 'vitals', 'symptoms', 'bodyMaps', 'medicalRecords', 'tokenUsage'];
    const transaction = this.db.transaction(stores, 'readwrite');
    
    return Promise.all(stores.map(storeName => {
      return new Promise((resolve, reject) => {
        const store = transaction.objectStore(storeName);
        const request = store.clear();
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
      });
    }));
  }

  async exportData() {
    const data = {};
    const stores = ['patients', 'visits', 'vitals', 'symptoms', 'bodyMaps', 'medicalRecords', 'tokenUsage'];
    
    for (const storeName of stores) {
      data[storeName] = await this.getAll(storeName);
    }
    
    return data;
  }

  async importData(data) {
    const stores = Object.keys(data);
    const transaction = this.db.transaction(stores, 'readwrite');
    
    return Promise.all(stores.map(storeName => {
      return new Promise((resolve, reject) => {
        const store = transaction.objectStore(storeName);
        const items = data[storeName];
        
        if (items && items.length > 0) {
          items.forEach(item => {
            store.add(item);
          });
        }
        
        resolve();
      });
    }));
  }
}

// Create and export database instance
const zunoDB = new ZunoDatabase();

export default zunoDB; 