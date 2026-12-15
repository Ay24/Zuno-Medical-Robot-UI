// Demo script to test Aadhaar database and disease correlation
import { getPatientByAadhaar, getAvailableAadhaarNumbers } from '../database/aadhaarData';
import { correlateSymptomsToDiseases, getDepartmentRecommendations } from './diseaseCorrelation';

// Demo function to test Aadhaar database
export const testAadhaarDatabase = () => {
  console.log('=== Testing Aadhaar Database ===');
  
  // Get all available Aadhaar numbers
  const availableAadhaars = getAvailableAadhaarNumbers();
  console.log('Available Aadhaar numbers:', availableAadhaars);
  
  // Test patient lookup
  const testAadhaar = '1234-5678-9012';
  const patient = getPatientByAadhaar(testAadhaar);
  
  if (patient) {
    console.log('Patient found:', {
      name: patient.name,
      age: patient.age,
      gender: patient.gender,
      medicalHistory: patient.medicalHistory,
      allergies: patient.allergies
    });
  } else {
    console.log('Patient not found for Aadhaar:', testAadhaar);
  }
  
  return patient;
};

// Demo function to test disease correlation
export const testDiseaseCorrelation = (symptoms, vitals = null, age = 30, gender = 'male') => {
  console.log('=== Testing Disease Correlation ===');
  console.log('Symptoms:', symptoms);
  console.log('Vitals:', vitals);
  console.log('Age:', age, 'Gender:', gender);
  
  // Test disease correlation
  const diseases = correlateSymptomsToDiseases(symptoms, vitals, age, gender);
  console.log('Correlated diseases:', diseases);
  
  // Test department recommendations
  const departments = getDepartmentRecommendations(symptoms, vitals, age, gender);
  console.log('Department recommendations:', departments);
  
  return { diseases, departments };
};

// Demo scenarios
export const runDemoScenarios = () => {
  console.log('🚀 Running Zuno Demo Scenarios\n');
  
  // Scenario 1: Heart patient
  console.log('📋 Scenario 1: Heart Patient (45-year-old male)');
  testDiseaseCorrelation(
    ['heart'], 
    { heartRate: 120, bloodPressure: { systolic: 160, diastolic: 100 } },
    45, 'male'
  );
  
  // Scenario 2: Fever patient
  console.log('\n📋 Scenario 2: Fever Patient (28-year-old female)');
  testDiseaseCorrelation(
    ['fever', 'breathing'], 
    { temperature: 102, spo2: 92 },
    28, 'female'
  );
  
  // Scenario 3: Stomach patient
  console.log('\n📋 Scenario 3: Stomach Patient (32-year-old male)');
  testDiseaseCorrelation(
    ['stomach'], 
    { glucose: 180 },
    32, 'male'
  );
  
  // Scenario 4: Emergency patient
  console.log('\n📋 Scenario 4: Emergency Patient (55-year-old female)');
  testDiseaseCorrelation(
    ['emergency', 'heart'], 
    { heartRate: 140, spo2: 88, bloodPressure: { systolic: 90, diastolic: 50 } },
    55, 'female'
  );
  
  // Test Aadhaar database
  console.log('\n📋 Testing Aadhaar Database');
  testAadhaarDatabase();
  
  console.log('\n✅ Demo completed successfully!');
};

// Export for use in development
export default {
  testAadhaarDatabase,
  testDiseaseCorrelation,
  runDemoScenarios
}; 