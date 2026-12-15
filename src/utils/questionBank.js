// Comprehensive Question Bank for Symptoms and Vitals
export const SYMPTOM_QUESTIONS = {
  // Fever related questions - PRIORITY 1
  fever: [
    {
      id: 'fever_duration',
      question: 'How long have you had fever?',
      type: 'radio',
      options: ['Less than 24 hours', '1-3 days', '3-7 days', 'More than 7 days'],
      required: true,
      priority: 1
    },
    {
      id: 'fever_severity',
      question: 'How severe is your fever?',
      type: 'radio',
      options: ['Mild (99-100°F)', 'Moderate (100-102°F)', 'High (102-104°F)', 'Very High (Above 104°F)'],
      required: true,
      priority: 2
    },
    {
      id: 'fever_accompanied',
      question: 'Is fever accompanied by chills or sweating?',
      type: 'yesno',
      required: false,
      priority: 3
    }
  ],

  // Stomach troubles related questions - PRIORITY 1
  stomach: [
    {
      id: 'stomach_pain_location',
      question: 'Where exactly is your stomach pain?',
      type: 'radio',
      options: ['Upper abdomen', 'Lower abdomen', 'Left side', 'Right side', 'All over'],
      required: true,
      priority: 1
    },
    {
      id: 'stomach_pain_severity',
      question: 'How severe is your stomach pain? (1-10 scale)',
      type: 'scale',
      min: 1,
      max: 10,
      required: true,
      priority: 2
    },
    {
      id: 'stomach_nausea',
      question: 'Do you feel nauseous or have vomiting?',
      type: 'yesno',
      required: false,
      priority: 3
    }
  ],

  // Heart related questions - PRIORITY 1
  heart: [
    {
      id: 'heart_pain_location',
      question: 'Where exactly is your chest pain?',
      type: 'radio',
      options: ['Center of chest', 'Left side', 'Right side', 'Behind breastbone', 'Radiating to arm/neck'],
      required: true,
      priority: 1
    },
    {
      id: 'heart_pain_severity',
      question: 'How severe is your chest pain? (1-10 scale)',
      type: 'scale',
      min: 1,
      max: 10,
      required: true,
      priority: 2
    },
    {
      id: 'heart_shortness',
      question: 'Do you have shortness of breath?',
      type: 'yesno',
      required: false,
      priority: 3
    }
  ],

  // Urine/Reproductive related questions - PRIORITY 2
  urine: [
    {
      id: 'urine_pain',
      question: 'Do you have pain when urinating?',
      type: 'yesno',
      required: true,
      priority: 1
    },
    {
      id: 'urine_frequency',
      question: 'How often do you urinate?',
      type: 'radio',
      options: ['Normal (4-8 times/day)', 'More frequent', 'Less frequent', 'Very frequent'],
      required: false,
      priority: 2
    },
    {
      id: 'urine_color',
      question: 'What color is your urine?',
      type: 'radio',
      options: ['Clear', 'Light yellow', 'Dark yellow', 'Red/Pink', 'Brown'],
      required: false,
      priority: 3
    }
  ],

  // Skin related questions - PRIORITY 2
  skin: [
    {
      id: 'skin_appearance',
      question: 'How does your skin condition look?',
      type: 'radio',
      options: ['Red rash', 'Bumps/pimples', 'Dry/scaly', 'Swollen', 'Blisters'],
      required: true,
      priority: 1
    },
    {
      id: 'skin_itchy',
      question: 'Is the affected area itchy?',
      type: 'yesno',
      required: false,
      priority: 2
    },
    {
      id: 'skin_spread',
      question: 'Is it spreading to other areas?',
      type: 'yesno',
      required: false,
      priority: 3
    }
  ],

  // Muscle/Joint related questions - PRIORITY 2
  muscle: [
    {
      id: 'muscle_location',
      question: 'Which muscles/joints are affected?',
      type: 'radio',
      options: ['Neck/Shoulders', 'Back', 'Arms', 'Legs', 'Multiple areas'],
      required: true,
      priority: 1
    },
    {
      id: 'muscle_severity',
      question: 'How severe is the pain? (1-10 scale)',
      type: 'scale',
      min: 1,
      max: 10,
      required: true,
      priority: 2
    },
    {
      id: 'muscle_movement',
      question: 'Does movement make it worse?',
      type: 'yesno',
      required: false,
      priority: 3
    }
  ],

  // Nerve/Brain related questions - PRIORITY 1
  nerve: [
    {
      id: 'nerve_headache',
      question: 'What type of headache do you have?',
      type: 'radio',
      options: ['Tension headache', 'Migraine', 'Cluster headache', 'Sinus headache', 'Other'],
      required: true,
      priority: 1
    },
    {
      id: 'nerve_severity',
      question: 'How severe is your headache? (1-10 scale)',
      type: 'scale',
      min: 1,
      max: 10,
      required: true,
      priority: 2
    },
    {
      id: 'nerve_duration',
      question: 'How long have you had this headache?',
      type: 'radio',
      options: ['Less than 1 hour', '1-6 hours', '6-24 hours', '1-3 days', 'More than 3 days'],
      required: false,
      priority: 3
    }
  ],

  // Breathing related questions - PRIORITY 1
  breathing: [
    {
      id: 'breathing_difficulty',
      question: 'How difficult is breathing?',
      type: 'radio',
      options: ['Mild difficulty', 'Moderate difficulty', 'Severe difficulty', 'Cannot breathe normally'],
      required: true,
      priority: 1
    },
    {
      id: 'breathing_cough',
      question: 'Do you have a cough?',
      type: 'yesno',
      required: false,
      priority: 2
    },
    {
      id: 'breathing_worse',
      question: 'Does breathing get worse with activity?',
      type: 'yesno',
      required: false,
      priority: 3
    }
  ],

  // Stress/Mental health questions - PRIORITY 3
  stress: [
    {
      id: 'stress_symptoms',
      question: 'What stress symptoms do you have?',
      type: 'checkbox',
      options: ['Anxiety', 'Depression', 'Insomnia', 'Irritability', 'Fatigue'],
      required: true,
      priority: 1
    },
    {
      id: 'stress_duration',
      question: 'How long have you felt this way?',
      type: 'radio',
      options: ['Less than 1 week', '1-2 weeks', '2-4 weeks', 'More than 1 month'],
      required: false,
      priority: 2
    }
  ],

  // General pain questions - PRIORITY 2
  pain: [
    {
      id: 'pain_location',
      question: 'Where is your pain located?',
      type: 'radio',
      options: ['Head', 'Neck', 'Back', 'Chest', 'Abdomen', 'Limbs'],
      required: true,
      priority: 1
    },
    {
      id: 'pain_severity',
      question: 'How severe is your pain? (1-10 scale)',
      type: 'scale',
      min: 1,
      max: 10,
      required: true,
      priority: 2
    },
    {
      id: 'pain_duration',
      question: 'How long have you had this pain?',
      type: 'radio',
      options: ['Less than 1 hour', '1-6 hours', '6-24 hours', '1-3 days', 'More than 3 days'],
      required: false,
      priority: 3
    }
  ],

  // ENT related questions - PRIORITY 2
  ent: [
    {
      id: 'ent_symptoms',
      question: 'What ENT symptoms do you have?',
      type: 'checkbox',
      options: ['Sore throat', 'Runny nose', 'Congestion', 'Ear pain', 'Hearing loss'],
      required: true,
      priority: 1
    },
    {
      id: 'ent_severity',
      question: 'How severe are your symptoms? (1-10 scale)',
      type: 'scale',
      min: 1,
      max: 10,
      required: false,
      priority: 2
    }
  ],

  // Other symptoms - PRIORITY 3
  other: [
    {
      id: 'other_symptoms',
      question: 'What other symptoms do you have?',
      type: 'text',
      placeholder: 'Describe any other symptoms...',
      required: false,
      priority: 1
    }
  ],

  // Emergency symptoms - PRIORITY 1
  emergency: [
    {
      id: 'emergency_severity',
      question: 'How severe is your emergency?',
      type: 'radio',
      options: ['Mild emergency', 'Moderate emergency', 'Severe emergency', 'Life-threatening'],
      required: true,
      priority: 1
    },
    {
      id: 'emergency_duration',
      question: 'When did this emergency start?',
      type: 'radio',
      options: ['Just now', 'Within last hour', 'Within last few hours', 'Earlier today'],
      required: false,
      priority: 2
    }
  ]
};

// Vitals-based questions - only ask if vitals are abnormal
export const VITALS_QUESTIONS = {
  // High blood pressure questions
  high_bp: [
    {
      id: 'bp_history',
      question: 'Do you have a history of high blood pressure?',
      type: 'yesno',
      required: true,
      priority: 1
    },
    {
      id: 'bp_medication',
      question: 'Are you taking blood pressure medication?',
      type: 'yesno',
      required: false,
      priority: 2
    }
  ],

  // Low blood pressure questions
  low_bp: [
    {
      id: 'bp_symptoms',
      question: 'Do you feel dizzy or lightheaded?',
      type: 'yesno',
      required: true,
      priority: 1
    },
    {
      id: 'bp_fainting',
      question: 'Have you fainted recently?',
      type: 'yesno',
      required: false,
      priority: 2
    }
  ],

  // High heart rate questions
  high_hr: [
    {
      id: 'hr_palpitations',
      question: 'Do you feel your heart racing?',
      type: 'yesno',
      required: true,
      priority: 1
    },
    {
      id: 'hr_activity',
      question: 'Is this normal for your activity level?',
      type: 'yesno',
      required: false,
      priority: 2
    }
  ],

  // Low oxygen saturation questions
  low_spo2: [
    {
      id: 'spo2_shortness',
      question: 'Do you feel short of breath?',
      type: 'yesno',
      required: true,
      priority: 1
    },
    {
      id: 'spo2_worse_activity',
      question: 'Does breathing get worse with activity?',
      type: 'yesno',
      required: false,
      priority: 2
    }
  ],

  // High temperature questions
  high_temp: [
    {
      id: 'temp_duration',
      question: 'How long have you had fever?',
      type: 'radio',
      options: ['Less than 24 hours', '1-3 days', '3-7 days', 'More than 7 days'],
      required: true,
      priority: 1
    },
    {
      id: 'temp_chills',
      question: 'Do you have chills with fever?',
      type: 'yesno',
      required: false,
      priority: 2
    }
  ],

  // High glucose questions
  high_glucose: [
    {
      id: 'glucose_diabetes',
      question: 'Do you have diabetes?',
      type: 'yesno',
      required: true,
      priority: 1
    },
    {
      id: 'glucose_medication',
      question: 'Are you taking diabetes medication?',
      type: 'yesno',
      required: false,
      priority: 2
    }
  ]
};

// Smart question selection function - MAXIMUM 5 QUESTIONS
// Only asks relevant questions based on symptoms and vitals
export const getSmartQuestions = (symptoms, vitals, session = {}) => {
  const allQuestions = [];

  // Check if patient has fever (either as symptom or high temperature)
  const hasFever = symptoms.includes('fever') || (vitals && vitals.temperature > 100.4);

  // Check if patient has breathing issues
  const hasBreathingIssues = symptoms.includes('breathing') || (vitals && vitals.spo2 < 95);

  // Check if patient has heart/chest issues
  const hasHeartIssues = symptoms.includes('heart') ||
    (vitals && vitals.bloodPressure &&
      (vitals.bloodPressure.systolic > 140 || vitals.bloodPressure.systolic < 90));

  // Add symptom-based questions ONLY for selected symptoms
  symptoms.forEach(symptom => {
    if (SYMPTOM_QUESTIONS[symptom]) {
      allQuestions.push(...SYMPTOM_QUESTIONS[symptom]);
    }
  });

  // Add vitals-based questions only if vitals are abnormal AND relevant
  if (vitals) {
    // High blood pressure - only if not already asking heart questions
    if (vitals.bloodPressure && (vitals.bloodPressure.systolic > 140 || vitals.bloodPressure.diastolic > 90)) {
      if (!symptoms.includes('heart')) {
        allQuestions.push(...VITALS_QUESTIONS.high_bp);
      }
    }

    // Low blood pressure
    if (vitals.bloodPressure && (vitals.bloodPressure.systolic < 90 || vitals.bloodPressure.diastolic < 60)) {
      allQuestions.push(...VITALS_QUESTIONS.low_bp);
    }

    // High heart rate - only if not already asking heart questions
    if (vitals.heartRate > 100 && !symptoms.includes('heart')) {
      allQuestions.push(...VITALS_QUESTIONS.high_hr);
    }

    // Low oxygen - only if not already asking breathing questions
    if (vitals.spo2 < 95 && !symptoms.includes('breathing')) {
      allQuestions.push(...VITALS_QUESTIONS.low_spo2);
    }

    // High temperature - ONLY if fever not already selected as symptom
    if (vitals.temperature > 100.4 && !symptoms.includes('fever')) {
      allQuestions.push(...VITALS_QUESTIONS.high_temp);
    }

    // High glucose
    if (vitals.glucose > 140) {
      allQuestions.push(...VITALS_QUESTIONS.high_glucose);
    }
  }

  // Sort by priority (1 = highest, 3 = lowest)
  allQuestions.sort((a, b) => a.priority - b.priority);

  // Remove duplicates based on question ID
  const uniqueQuestions = [];
  const seenIds = new Set();

  for (const question of allQuestions) {
    if (!seenIds.has(question.id)) {
      seenIds.add(question.id);
      uniqueQuestions.push(question);
    }
  }

  // Filter out questions that can be answered by sensors or are redundant
  const filteredQuestions = uniqueQuestions.filter(q => {
    // Don't ask about fever severity if temperature is available
    if (q.id === 'fever_severity' && vitals && vitals.temperature) return false;

    // Don't ask about fever duration if patient doesn't have fever
    if (q.id.includes('fever') && !hasFever) return false;

    // Don't ask about breathing if patient has no breathing issues
    if (q.id.includes('breathing') && !hasBreathingIssues && !symptoms.includes('breathing')) return false;

    // Don't ask temperature-related questions if we already have temperature data
    if (q.id === 'temp_duration' && symptoms.includes('fever')) return false; // Already asked in fever questions

    return true;
  });

  // Return only the top 5 most important questions
  return filteredQuestions.slice(0, 5);
};

// Legacy functions for backward compatibility
export const getSymptomQuestions = (symptoms, session = {}) => {
  return getSmartQuestions(symptoms, null, session);
};

export const getVitalsQuestions = (vitals) => {
  return getSmartQuestions([], vitals);
};

export default {
  SYMPTOM_QUESTIONS,
  VITALS_QUESTIONS,
  getSmartQuestions,
  getSymptomQuestions,
  getVitalsQuestions
};