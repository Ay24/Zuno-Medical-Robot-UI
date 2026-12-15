// Intelligent Symptom-to-Disease Correlation Model

// Disease definitions with symptoms, weights, and confidence scores
export const DISEASE_DATABASE = {
  // Cardiovascular Diseases
  "Hypertension": {
    symptoms: {
      "heart": 0.8,
      "headache": 0.6,
      "dizziness": 0.7,
      "chest_pain": 0.5,
      "shortness_of_breath": 0.4
    },
    vitals: {
      "high_bp": 0.9,
      "high_hr": 0.6
    },
    age_risk: { min: 30, max: 80, peak: 50 },
    gender_risk: { male: 0.7, female: 0.5 },
    confidence_threshold: 0.6,
    department: "Cardiologist",
    urgency: "moderate"
  },

  "Angina": {
    symptoms: {
      "heart": 0.9,
      "chest_pain": 0.9,
      "shortness_of_breath": 0.7,
      "pain_radiating": 0.8,
      "sweating": 0.6
    },
    vitals: {
      "high_bp": 0.7,
      "high_hr": 0.8
    },
    age_risk: { min: 40, max: 80, peak: 60 },
    gender_risk: { male: 0.8, female: 0.6 },
    confidence_threshold: 0.7,
    department: "Cardiologist",
    urgency: "urgent"
  },

  "Heart Attack": {
    symptoms: {
      "heart": 0.95,
      "chest_pain": 0.95,
      "shortness_of_breath": 0.8,
      "pain_radiating": 0.9,
      "sweating": 0.8,
      "nausea": 0.6,
      "emergency": 0.9
    },
    vitals: {
      "high_bp": 0.6,
      "low_bp": 0.7,
      "high_hr": 0.8,
      "low_spo2": 0.7
    },
    age_risk: { min: 35, max: 85, peak: 65 },
    gender_risk: { male: 0.9, female: 0.7 },
    confidence_threshold: 0.8,
    department: "Cardiologist",
    urgency: "critical"
  },

  // Respiratory Diseases
  "Asthma": {
    symptoms: {
      "breathing": 0.9,
      "cough": 0.7,
      "wheezing": 0.8,
      "chest_tightness": 0.7,
      "shortness_of_breath": 0.8
    },
    vitals: {
      "low_spo2": 0.8,
      "high_hr": 0.6
    },
    age_risk: { min: 5, max: 70, peak: 25 },
    gender_risk: { male: 0.5, female: 0.6 },
    confidence_threshold: 0.7,
    department: "Pulmonologist",
    urgency: "moderate"
  },

  "Pneumonia": {
    symptoms: {
      "fever": 0.8,
      "cough": 0.9,
      "breathing": 0.8,
      "chest_pain": 0.6,
      "fatigue": 0.7,
      "sweating": 0.6
    },
    vitals: {
      "high_temp": 0.8,
      "low_spo2": 0.9,
      "high_hr": 0.7
    },
    age_risk: { min: 0, max: 100, peak: 65 },
    gender_risk: { male: 0.5, female: 0.5 },
    confidence_threshold: 0.7,
    department: "Pulmonologist",
    urgency: "urgent"
  },

  // Gastrointestinal Diseases
  "Gastritis": {
    symptoms: {
      "stomach": 0.9,
      "nausea": 0.7,
      "vomiting": 0.6,
      "abdominal_pain": 0.8,
      "bloating": 0.6,
      "loss_of_appetite": 0.5
    },
    vitals: {
      "normal": 0.8
    },
    age_risk: { min: 20, max: 80, peak: 45 },
    gender_risk: { male: 0.6, female: 0.5 },
    confidence_threshold: 0.6,
    department: "Gastroenterologist",
    urgency: "routine"
  },

  "Appendicitis": {
    symptoms: {
      "stomach": 0.8,
      "abdominal_pain": 0.9,
      "nausea": 0.7,
      "vomiting": 0.6,
      "fever": 0.6,
      "loss_of_appetite": 0.7
    },
    vitals: {
      "high_temp": 0.6,
      "high_hr": 0.7
    },
    age_risk: { min: 10, max: 50, peak: 25 },
    gender_risk: { male: 0.5, female: 0.5 },
    confidence_threshold: 0.7,
    department: "General Surgeon",
    urgency: "urgent"
  },

  // Neurological Diseases
  "Migraine": {
    symptoms: {
      "headache": 0.9,
      "nausea": 0.6,
      "vomiting": 0.5,
      "light_sensitivity": 0.7,
      "sound_sensitivity": 0.6
    },
    vitals: {
      "normal": 0.8
    },
    age_risk: { min: 15, max: 65, peak: 35 },
    gender_risk: { male: 0.4, female: 0.8 },
    confidence_threshold: 0.7,
    department: "Neurologist",
    urgency: "routine"
  },

  "Tension Headache": {
    symptoms: {
      "headache": 0.8,
      "stress": 0.7,
      "muscle_tension": 0.6,
      "fatigue": 0.5
    },
    vitals: {
      "normal": 0.9
    },
    age_risk: { min: 20, max: 70, peak: 40 },
    gender_risk: { male: 0.5, female: 0.6 },
    confidence_threshold: 0.6,
    department: "General Physician",
    urgency: "routine"
  },

  // Endocrine Diseases
  "Diabetes": {
    symptoms: {
      "frequent_urination": 0.8,
      "excessive_thirst": 0.8,
      "fatigue": 0.6,
      "blurred_vision": 0.6,
      "slow_healing": 0.7
    },
    vitals: {
      "high_glucose": 0.9,
      "high_bp": 0.6
    },
    age_risk: { min: 30, max: 80, peak: 55 },
    gender_risk: { male: 0.6, female: 0.5 },
    confidence_threshold: 0.7,
    department: "Endocrinologist",
    urgency: "moderate"
  },

  "Thyroid Disorder": {
    symptoms: {
      "fatigue": 0.7,
      "weight_changes": 0.8,
      "mood_changes": 0.6,
      "hair_loss": 0.5,
      "temperature_sensitivity": 0.6
    },
    vitals: {
      "normal": 0.7
    },
    age_risk: { min: 20, max: 70, peak: 45 },
    gender_risk: { male: 0.3, female: 0.8 },
    confidence_threshold: 0.6,
    department: "Endocrinologist",
    urgency: "routine"
  },

  // Infectious Diseases
  "Viral Fever": {
    symptoms: {
      "fever": 0.9,
      "fatigue": 0.8,
      "body_aches": 0.7,
      "headache": 0.6,
      "cough": 0.5
    },
    vitals: {
      "high_temp": 0.9,
      "high_hr": 0.6
    },
    age_risk: { min: 0, max: 100, peak: 30 },
    gender_risk: { male: 0.5, female: 0.5 },
    confidence_threshold: 0.7,
    department: "General Physician",
    urgency: "moderate"
  },

  "UTI": {
    symptoms: {
      "urine": 0.9,
      "frequent_urination": 0.8,
      "burning_urination": 0.9,
      "abdominal_pain": 0.6,
      "fever": 0.5
    },
    vitals: {
      "high_temp": 0.5,
      "normal": 0.7
    },
    age_risk: { min: 15, max: 80, peak: 35 },
    gender_risk: { male: 0.3, female: 0.9 },
    confidence_threshold: 0.7,
    department: "Urologist",
    urgency: "moderate"
  },

  // Dermatological Diseases
  "Dermatitis": {
    symptoms: {
      "skin": 0.9,
      "itching": 0.8,
      "rash": 0.9,
      "redness": 0.8,
      "dry_skin": 0.6
    },
    vitals: {
      "normal": 0.9
    },
    age_risk: { min: 0, max: 80, peak: 30 },
    gender_risk: { male: 0.5, female: 0.5 },
    confidence_threshold: 0.7,
    department: "Dermatologist",
    urgency: "routine"
  },

  // Musculoskeletal Diseases
  "Arthritis": {
    symptoms: {
      "muscle": 0.8,
      "joint_pain": 0.9,
      "stiffness": 0.8,
      "swelling": 0.7,
      "reduced_mobility": 0.8
    },
    vitals: {
      "normal": 0.8
    },
    age_risk: { min: 40, max: 90, peak: 65 },
    gender_risk: { male: 0.5, female: 0.6 },
    confidence_threshold: 0.7,
    department: "Orthopedic",
    urgency: "routine"
  },

  // Mental Health
  "Anxiety Disorder": {
    symptoms: {
      "stress": 0.8,
      "panic_attacks": 0.9,
      "rapid_heartbeat": 0.7,
      "sweating": 0.6,
      "trembling": 0.6
    },
    vitals: {
      "high_hr": 0.7,
      "high_bp": 0.5
    },
    age_risk: { min: 15, max: 70, peak: 30 },
    gender_risk: { male: 0.4, female: 0.7 },
    confidence_threshold: 0.6,
    department: "Psychologist",
    urgency: "routine"
  },

  "Depression": {
    symptoms: {
      "stress": 0.7,
      "fatigue": 0.8,
      "sleep_changes": 0.7,
      "appetite_changes": 0.6,
      "mood_changes": 0.8
    },
    vitals: {
      "normal": 0.8
    },
    age_risk: { min: 15, max: 80, peak: 40 },
    gender_risk: { male: 0.4, female: 0.6 },
    confidence_threshold: 0.6,
    department: "Psychologist",
    urgency: "routine"
  }
};

// Symptom mapping from user input to disease symptoms
const SYMPTOM_MAPPING = {
  // Fever related
  "fever": ["fever", "high_temp"],
  "stomach": ["stomach", "abdominal_pain", "nausea", "vomiting", "bloating"],
  "heart": ["heart", "chest_pain", "shortness_of_breath", "pain_radiating"],
  "urine": ["urine", "frequent_urination", "burning_urination"],
  "skin": ["skin", "rash", "itching", "redness", "dry_skin"],
  "muscle": ["muscle", "joint_pain", "stiffness", "swelling", "reduced_mobility"],
  "nerve": ["headache", "migraine", "tension_headache"],
  "breathing": ["breathing", "shortness_of_breath", "cough", "wheezing"],
  "stress": ["stress", "anxiety", "panic_attacks"],
  "pain": ["pain", "body_aches"],
  "ent": ["ent", "sore_throat", "ear_pain", "nasal_congestion"],
  "emergency": ["emergency", "severe_pain", "unconsciousness"]
};

// Vitals mapping
const VITALS_MAPPING = {
  "high_bp": (vitals) => vitals.bloodPressure && (vitals.bloodPressure.systolic > 140 || vitals.bloodPressure.diastolic > 90),
  "low_bp": (vitals) => vitals.bloodPressure && (vitals.bloodPressure.systolic < 90 || vitals.bloodPressure.diastolic < 60),
  "high_hr": (vitals) => vitals.heartRate && vitals.heartRate > 100,
  "low_hr": (vitals) => vitals.heartRate && vitals.heartRate < 60,
  "high_temp": (vitals) => vitals.temperature && vitals.temperature > 100.4,
  "low_temp": (vitals) => vitals.temperature && vitals.temperature < 95,
  "high_spo2": (vitals) => vitals.spo2 && vitals.spo2 > 100,
  "low_spo2": (vitals) => vitals.spo2 && vitals.spo2 < 95,
  "high_glucose": (vitals) => vitals.glucose && vitals.glucose > 140,
  "low_glucose": (vitals) => vitals.glucose && vitals.glucose < 70,
  "normal": (vitals) => true // Default case
};

// Intelligent disease correlation function
export const correlateSymptomsToDiseases = (symptoms, vitals, patientAge, patientGender, questionAnswers = {}) => {
  const diseaseScores = {};
  const patientGenderLower = patientGender?.toLowerCase() || 'male';

  // Process each disease
  Object.keys(DISEASE_DATABASE).forEach(diseaseName => {
    const disease = DISEASE_DATABASE[diseaseName];
    let totalScore = 0;
    let maxPossibleScore = 0;
    let symptomMatches = 0;
    let vitalsMatches = 0;

    // Calculate symptom score
    symptoms.forEach(symptom => {
      const mappedSymptoms = SYMPTOM_MAPPING[symptom] || [symptom];
      
      mappedSymptoms.forEach(mappedSymptom => {
        if (disease.symptoms[mappedSymptom]) {
          const weight = disease.symptoms[mappedSymptom];
          totalScore += weight;
          symptomMatches++;
        }
      });
    });

    // Calculate vitals score
    if (vitals) {
      Object.keys(disease.vitals).forEach(vitalType => {
        if (VITALS_MAPPING[vitalType] && VITALS_MAPPING[vitalType](vitals)) {
          const weight = disease.vitals[vitalType];
          totalScore += weight;
          vitalsMatches++;
        }
      });
    }

    // Calculate max possible score
    Object.values(disease.symptoms).forEach(weight => {
      maxPossibleScore += weight;
    });
    Object.values(disease.vitals).forEach(weight => {
      maxPossibleScore += weight;
    });

    // Age risk factor
    const ageRisk = calculateAgeRisk(patientAge, disease.age_risk);
    
    // Gender risk factor
    const genderRisk = disease.gender_risk[patientGenderLower] || 0.5;

    // Question answers bonus
    let questionBonus = 0;
    if (questionAnswers) {
      const answers = Object.values(questionAnswers);
      const positiveAnswers = answers.filter(a => a === 'Yes' || (typeof a === 'number' && a > 5));
      questionBonus = positiveAnswers.length * 0.1; // 10% bonus per positive answer
    }

    // Calculate final score
    const normalizedScore = maxPossibleScore > 0 ? totalScore / maxPossibleScore : 0;
    const finalScore = (normalizedScore * 0.6) + (ageRisk * 0.2) + (genderRisk * 0.1) + (questionBonus * 0.1);

    // Only include diseases that meet confidence threshold
    if (finalScore >= disease.confidence_threshold) {
      diseaseScores[diseaseName] = {
        score: finalScore,
        confidence: Math.min(finalScore * 100, 95), // Cap at 95%
        department: disease.department,
        urgency: disease.urgency,
        symptomMatches,
        vitalsMatches,
        ageRisk,
        genderRisk
      };
    }
  });

  // Sort by score (highest first) and return top matches
  const sortedDiseases = Object.entries(diseaseScores)
    .sort(([,a], [,b]) => b.score - a.score)
    .slice(0, 5) // Return top 5 matches
    .map(([disease, data]) => ({
      disease,
      ...data
    }));

  return sortedDiseases;
};

// Helper function to calculate age risk
const calculateAgeRisk = (age, ageRisk) => {
  if (!age || !ageRisk) return 0.5;
  
  const { min, max, peak } = ageRisk;
  
  if (age < min || age > max) return 0.3; // Lower risk outside age range
  if (age === peak) return 1.0; // Peak risk
  
  // Calculate risk based on distance from peak
  const distanceFromPeak = Math.abs(age - peak);
  const maxDistance = Math.max(peak - min, max - peak);
  const riskFactor = 1 - (distanceFromPeak / maxDistance) * 0.7; // 30% minimum risk
  
  return Math.max(0.3, riskFactor);
};

// Function to get department recommendations based on symptoms
export const getDepartmentRecommendations = (symptoms, vitals, patientAge, patientGender, questionAnswers) => {
  const diseases = correlateSymptomsToDiseases(symptoms, vitals, patientAge, patientGender, questionAnswers);
  
  // Group by department and calculate department score
  const departmentScores = {};
  
  diseases.forEach(({ disease, score, urgency }) => {
    const dept = DISEASE_DATABASE[disease].department;
    if (!departmentScores[dept]) {
      departmentScores[dept] = { score: 0, count: 0, urgency: 'routine' };
    }
    departmentScores[dept].score += score;
    departmentScores[dept].count += 1;
    
    // Update urgency if more urgent
    if (urgency === 'critical' || urgency === 'urgent') {
      departmentScores[dept].urgency = urgency;
    }
  });

  // Convert to array and sort
  const sortedDepartments = Object.entries(departmentScores)
    .map(([dept, data]) => ({
      department: dept,
      score: data.score / data.count, // Average score
      confidence: Math.min((data.score / data.count) * 100, 95),
      urgency: data.urgency,
      diseaseCount: data.count
    }))
    .sort((a, b) => b.score - a.score);

  return sortedDepartments;
};

export default {
  DISEASE_DATABASE,
  correlateSymptomsToDiseases,
  getDepartmentRecommendations
}; 