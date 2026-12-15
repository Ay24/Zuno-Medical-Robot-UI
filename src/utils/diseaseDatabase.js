// Comprehensive Disease Database with Symptoms, Vitals, and Risk Factors
export const diseaseDatabase = {
  // Cardiovascular Diseases
  'hypertension': {
    name: 'Hypertension (High Blood Pressure)',
    category: 'Cardiovascular',
    symptoms: ['headache', 'dizziness', 'chest-pain', 'shortness-of-breath', 'fatigue'],
    vitalRanges: {
      bloodPressureSystolic: { min: 140, max: 200 },
      bloodPressureDiastolic: { min: 90, max: 130 },
      heartRate: { min: 70, max: 100 }
    },
    riskFactors: ['age>50', 'obesity', 'smoking', 'family-history'],
    severity: 'moderate',
    urgency: 'medium',
    recommendedDepartment: 'Cardiology',
    description: 'Persistently elevated blood pressure that can lead to heart disease and stroke.'
  },
  'coronary-artery-disease': {
    name: 'Coronary Artery Disease',
    category: 'Cardiovascular',
    symptoms: ['chest-pain', 'shortness-of-breath', 'fatigue', 'nausea', 'sweating'],
    vitalRanges: {
      heartRate: { min: 60, max: 120 },
      bloodPressure: { min: 100, max: 180 }
    },
    riskFactors: ['age>45', 'high-cholesterol', 'diabetes', 'smoking'],
    severity: 'high',
    urgency: 'high',
    recommendedDepartment: 'Cardiology',
    description: 'Narrowing of coronary arteries reducing blood flow to the heart.'
  },

  // Respiratory Diseases
  'asthma': {
    name: 'Asthma',
    category: 'Respiratory',
    symptoms: ['shortness-of-breath', 'wheezing', 'cough', 'chest-tightness'],
    vitalRanges: {
      spo2: { min: 85, max: 95 },
      respiratoryRate: { min: 20, max: 30 }
    },
    riskFactors: ['allergies', 'family-history', 'smoking', 'pollution-exposure'],
    severity: 'moderate',
    urgency: 'medium',
    recommendedDepartment: 'Pulmonology',
    description: 'Chronic inflammatory disease of the airways causing breathing difficulties.'
  },
  'pneumonia': {
    name: 'Pneumonia',
    category: 'Respiratory',
    symptoms: ['fever', 'cough', 'chest-pain', 'shortness-of-breath', 'fatigue', 'chills'],
    vitalRanges: {
      temperature: { min: 100.4, max: 104 },
      spo2: { min: 85, max: 94 },
      heartRate: { min: 90, max: 120 }
    },
    riskFactors: ['age>65', 'age<2', 'smoking', 'weakened-immune-system'],
    severity: 'high',
    urgency: 'high',
    recommendedDepartment: 'Pulmonology',
    description: 'Infection that inflames air sacs in one or both lungs.'
  },
  'copd': {
    name: 'COPD (Chronic Obstructive Pulmonary Disease)',
    category: 'Respiratory',
    symptoms: ['shortness-of-breath', 'wheezing', 'chronic-cough', 'chest-tightness', 'fatigue'],
    vitalRanges: {
      spo2: { min: 88, max: 92 },
      respiratoryRate: { min: 20, max: 30 }
    },
    riskFactors: ['smoking', 'age>40', 'pollution-exposure', 'occupational-exposure'],
    severity: 'high',
    urgency: 'medium',
    recommendedDepartment: 'Pulmonology',
    description: 'Progressive lung disease causing breathing difficulties.'
  },

  // Infectious Diseases
  'influenza': {
    name: 'Influenza (Flu)',
    category: 'Infectious',
    symptoms: ['fever', 'cough', 'sore-throat', 'body-ache', 'headache', 'fatigue', 'chills'],
    vitalRanges: {
      temperature: { min: 100, max: 104 },
      heartRate: { min: 80, max: 110 }
    },
    riskFactors: ['age<5', 'age>65', 'weakened-immune-system', 'chronic-conditions'],
    severity: 'moderate',
    urgency: 'medium',
    recommendedDepartment: 'General Medicine',
    description: 'Viral infection affecting the respiratory system.'
  },
  'covid-19': {
    name: 'COVID-19',
    category: 'Infectious',
    symptoms: ['fever', 'cough', 'shortness-of-breath', 'fatigue', 'loss-of-taste', 'loss-of-smell', 'body-ache'],
    vitalRanges: {
      temperature: { min: 99.5, max: 104 },
      spo2: { min: 85, max: 95 },
      heartRate: { min: 80, max: 120 }
    },
    riskFactors: ['age>60', 'diabetes', 'heart-disease', 'obesity'],
    severity: 'high',
    urgency: 'high',
    recommendedDepartment: 'Infectious Disease',
    description: 'Respiratory illness caused by SARS-CoV-2 virus.'
  },

  // Gastrointestinal Diseases
  'gastritis': {
    name: 'Gastritis',
    category: 'Gastrointestinal',
    symptoms: ['stomach-pain', 'nausea', 'vomiting', 'bloating', 'loss-of-appetite'],
    vitalRanges: {},
    riskFactors: ['stress', 'alcohol', 'nsaid-use', 'h-pylori-infection'],
    severity: 'moderate',
    urgency: 'low',
    recommendedDepartment: 'Gastroenterology',
    description: 'Inflammation of the stomach lining.'
  },
  'appendicitis': {
    name: 'Appendicitis',
    category: 'Gastrointestinal',
    symptoms: ['abdominal-pain', 'nausea', 'vomiting', 'fever', 'loss-of-appetite'],
    vitalRanges: {
      temperature: { min: 99, max: 102 },
      heartRate: { min: 90, max: 120 }
    },
    riskFactors: ['age-10-30'],
    severity: 'high',
    urgency: 'emergency',
    recommendedDepartment: 'Surgery',
    description: 'Inflammation of the appendix requiring immediate medical attention.'
  },
  'ibs': {
    name: 'Irritable Bowel Syndrome (IBS)',
    category: 'Gastrointestinal',
    symptoms: ['abdominal-pain', 'bloating', 'diarrhea', 'constipation', 'gas'],
    vitalRanges: {},
    riskFactors: ['stress', 'food-sensitivities', 'age<50'],
    severity: 'moderate',
    urgency: 'low',
    recommendedDepartment: 'Gastroenterology',
    description: 'Chronic disorder affecting the large intestine.'
  },

  // Metabolic Diseases
  'diabetes-type-2': {
    name: 'Type 2 Diabetes',
    category: 'Metabolic',
    symptoms: ['increased-thirst', 'frequent-urination', 'fatigue', 'blurred-vision', 'slow-healing'],
    vitalRanges: {
      bloodGlucose: { min: 126, max: 300 },
      weight: { status: 'overweight' }
    },
    riskFactors: ['obesity', 'age>45', 'family-history', 'sedentary-lifestyle'],
    severity: 'high',
    urgency: 'medium',
    recommendedDepartment: 'Endocrinology',
    description: 'Chronic condition affecting how the body processes blood sugar.'
  },
  'hyperthyroidism': {
    name: 'Hyperthyroidism',
    category: 'Metabolic',
    symptoms: ['weight-loss', 'rapid-heartbeat', 'anxiety', 'tremors', 'sweating', 'fatigue'],
    vitalRanges: {
      heartRate: { min: 90, max: 140 },
      weight: { status: 'underweight' }
    },
    riskFactors: ['female', 'age-20-40', 'family-history'],
    severity: 'moderate',
    urgency: 'medium',
    recommendedDepartment: 'Endocrinology',
    description: 'Overactive thyroid gland producing excess hormones.'
  },
  'hypothyroidism': {
    name: 'Hypothyroidism',
    category: 'Metabolic',
    symptoms: ['fatigue', 'weight-gain', 'cold-sensitivity', 'constipation', 'dry-skin', 'depression'],
    vitalRanges: {
      heartRate: { min: 50, max: 70 },
      weight: { status: 'overweight' }
    },
    riskFactors: ['female', 'age>60', 'family-history', 'autoimmune-disease'],
    severity: 'moderate',
    urgency: 'low',
    recommendedDepartment: 'Endocrinology',
    description: 'Underactive thyroid gland not producing enough hormones.'
  },

  // Neurological Diseases
  'migraine': {
    name: 'Migraine',
    category: 'Neurological',
    symptoms: ['severe-headache', 'nausea', 'vomiting', 'light-sensitivity', 'sound-sensitivity'],
    vitalRanges: {},
    riskFactors: ['family-history', 'female', 'age-10-40', 'stress'],
    severity: 'moderate',
    urgency: 'low',
    recommendedDepartment: 'Neurology',
    description: 'Recurring headaches with moderate to severe pain.'
  },
  'stroke': {
    name: 'Stroke',
    category: 'Neurological',
    symptoms: ['sudden-numbness', 'confusion', 'trouble-speaking', 'vision-problems', 'severe-headache', 'dizziness'],
    vitalRanges: {
      bloodPressure: { min: 140, max: 220 }
    },
    riskFactors: ['age>55', 'hypertension', 'diabetes', 'smoking', 'heart-disease'],
    severity: 'critical',
    urgency: 'emergency',
    recommendedDepartment: 'Neurology',
    description: 'Medical emergency when blood supply to brain is interrupted.'
  },

  // Musculoskeletal Diseases
  'arthritis': {
    name: 'Arthritis',
    category: 'Musculoskeletal',
    symptoms: ['joint-pain', 'stiffness', 'swelling', 'reduced-range-of-motion'],
    vitalRanges: {},
    riskFactors: ['age>50', 'obesity', 'family-history', 'previous-joint-injury'],
    severity: 'moderate',
    urgency: 'low',
    recommendedDepartment: 'Rheumatology',
    description: 'Inflammation of one or more joints causing pain and stiffness.'
  },
  'osteoporosis': {
    name: 'Osteoporosis',
    category: 'Musculoskeletal',
    symptoms: ['back-pain', 'loss-of-height', 'stooped-posture', 'bone-fractures'],
    vitalRanges: {},
    riskFactors: ['age>50', 'female', 'menopause', 'low-calcium', 'sedentary-lifestyle'],
    severity: 'moderate',
    urgency: 'low',
    recommendedDepartment: 'Orthopedics',
    description: 'Condition where bones become weak and brittle.'
  },

  // Dermatological Diseases
  'eczema': {
    name: 'Eczema (Atopic Dermatitis)',
    category: 'Dermatological',
    symptoms: ['itchy-skin', 'red-rash', 'dry-skin', 'skin-inflammation'],
    vitalRanges: {},
    riskFactors: ['family-history', 'allergies', 'asthma', 'age<5'],
    severity: 'low',
    urgency: 'low',
    recommendedDepartment: 'Dermatology',
    description: 'Chronic condition causing itchy and inflamed skin.'
  },
  'psoriasis': {
    name: 'Psoriasis',
    category: 'Dermatological',
    symptoms: ['red-patches', 'silvery-scales', 'dry-cracked-skin', 'itching', 'burning'],
    vitalRanges: {},
    riskFactors: ['family-history', 'stress', 'smoking', 'obesity'],
    severity: 'moderate',
    urgency: 'low',
    recommendedDepartment: 'Dermatology',
    description: 'Autoimmune condition causing rapid skin cell buildup.'
  },

  // Renal Diseases
  'kidney-stones': {
    name: 'Kidney Stones',
    category: 'Renal',
    symptoms: ['severe-side-pain', 'back-pain', 'painful-urination', 'blood-in-urine', 'nausea'],
    vitalRanges: {},
    riskFactors: ['dehydration', 'high-protein-diet', 'obesity', 'family-history'],
    severity: 'high',
    urgency: 'high',
    recommendedDepartment: 'Urology',
    description: 'Hard deposits of minerals and salts in the kidneys.'
  },
  'uti': {
    name: 'Urinary Tract Infection (UTI)',
    category: 'Renal',
    symptoms: ['painful-urination', 'frequent-urination', 'cloudy-urine', 'pelvic-pain', 'fever'],
    vitalRanges: {
      temperature: { min: 99, max: 102 }
    },
    riskFactors: ['female', 'sexual-activity', 'menopause', 'urinary-catheter'],
    severity: 'moderate',
    urgency: 'medium',
    recommendedDepartment: 'Urology',
    description: 'Infection in any part of the urinary system.'
  },

  // Mental Health
  'depression': {
    name: 'Major Depressive Disorder',
    category: 'Mental Health',
    symptoms: ['persistent-sadness', 'loss-of-interest', 'fatigue', 'sleep-problems', 'appetite-changes'],
    vitalRanges: {},
    riskFactors: ['family-history', 'trauma', 'chronic-stress', 'chronic-illness'],
    severity: 'moderate',
    urgency: 'medium',
    recommendedDepartment: 'Psychiatry',
    description: 'Mental health disorder causing persistent feelings of sadness.'
  },
  'anxiety-disorder': {
    name: 'Generalized Anxiety Disorder',
    category: 'Mental Health',
    symptoms: ['excessive-worry', 'restlessness', 'fatigue', 'difficulty-concentrating', 'muscle-tension'],
    vitalRanges: {
      heartRate: { min: 80, max: 110 }
    },
    riskFactors: ['family-history', 'stress', 'trauma', 'chronic-illness'],
    severity: 'moderate',
    urgency: 'medium',
    recommendedDepartment: 'Psychiatry',
    description: 'Persistent and excessive worry about various aspects of life.'
  }
};

// Symptom to disease mapping for quick lookup
export const symptomToDiseaseMap = {};

// Build reverse mapping
Object.keys(diseaseDatabase).forEach(diseaseId => {
  const disease = diseaseDatabase[diseaseId];
  disease.symptoms.forEach(symptom => {
    if (!symptomToDiseaseMap[symptom]) {
      symptomToDiseaseMap[symptom] = [];
    }
    symptomToDiseaseMap[symptom].push(diseaseId);
  });
});
