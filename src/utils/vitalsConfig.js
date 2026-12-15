// Smart Vitals Configuration System
// Determines which vitals to measure based on symptoms and provides measurement intervals

export const VITALS_CONFIG = {
  weight: {
    id: 'weight',
    label: 'Weight',
    unit: 'kg',
    icon: '⚖️',
    min: 10,
    max: 250,
    instruction: 'Please stand on the weighing machine for 2 seconds',
    sensorType: 'weight',
    measurementTime: 2000,
    priority: 'low'
  },
  height: {
    id: 'height',
    label: 'Height',
    unit: 'cm',
    icon: '📏',
    min: 50,
    max: 250,
    instruction: 'Please stand on the height sensor for 2 seconds',
    sensorType: 'height',
    measurementTime: 2000,
    priority: 'low'
  },
  temperature: {
    id: 'temperature',
    label: 'Body Temperature',
    unit: '°F',
    icon: '🌡️',
    min: 95,
    max: 105,
    instruction: 'Please place your hand on the temperature sensor for 3 seconds',
    sensorType: 'hand',
    measurementTime: 3000,
    priority: 'high'
  },
  heartRate: {
    id: 'heartRate',
    label: 'Heart Rate',
    unit: 'BPM',
    icon: '❤️',
    min: 40,
    max: 180,
    instruction: 'Please place your hands on the heart rate sensors for 5 seconds',
    sensorType: 'hand',
    measurementTime: 5000,
    priority: 'high'
  },
  spo2: {
    id: 'spo2',
    label: 'Blood Oxygen',
    unit: '%',
    icon: '🫁',
    min: 70,
    max: 100,
    instruction: 'Please place your finger on the oxygen sensor for 4 seconds',
    sensorType: 'finger',
    measurementTime: 4000,
    priority: 'medium'
  },
  glucose: {
    id: 'glucose',
    label: 'Blood Sugar',
    unit: 'mg/dL',
    icon: '🩸',
    min: 50,
    max: 400,
    instruction: 'Please place your finger on the glucose sensor for 3 seconds',
    sensorType: 'finger',
    measurementTime: 3000,
    priority: 'medium'
  },
  bloodPressure: {
    id: 'bloodPressure',
    label: 'Blood Pressure',
    unit: 'mmHg',
    icon: '💓',
    min: 80,
    max: 200,
    instruction: 'Please place your arm in the blood pressure cuff for 8 seconds',
    sensorType: 'arm',
    measurementTime: 8000,
    priority: 'high'
  }
};

// Symptom-based vital selection
export const SYMPTOM_VITALS_MAPPING = {
  fever: {
    required: ['temperature', 'heartRate'],
    optional: ['bloodPressure'],
    reason: 'Fever monitoring requires temperature and heart rate assessment'
  },
  stomach: {
    required: ['temperature', 'heartRate'],
    optional: ['bloodPressure'],
    reason: 'Stomach issues may indicate infection or inflammation'
  },
  heart: {
    required: ['heartRate', 'bloodPressure', 'spo2'],
    optional: ['temperature'],
    reason: 'Cardiac symptoms require comprehensive cardiovascular assessment'
  },
  urine: {
    required: ['temperature', 'glucose'],
    optional: ['bloodPressure'],
    reason: 'Urinary issues may indicate diabetes or infection'
  },
  skin: {
    required: ['temperature'],
    optional: ['heartRate'],
    reason: 'Skin conditions may indicate infection or allergic reaction'
  },
  muscle: {
    required: ['temperature', 'heartRate'],
    optional: ['bloodPressure'],
    reason: 'Muscle pain may indicate inflammation or infection'
  },
  nerve: {
    required: ['heartRate', 'bloodPressure'],
    optional: ['temperature', 'spo2'],
    reason: 'Neurological symptoms require cardiovascular assessment'
  },
  breathing: {
    required: ['spo2', 'heartRate', 'temperature'],
    optional: ['bloodPressure'],
    reason: 'Respiratory symptoms require oxygen and cardiovascular assessment'
  },
  stress: {
    required: ['heartRate', 'bloodPressure'],
    optional: ['temperature'],
    reason: 'Stress affects cardiovascular system'
  },
  pain: {
    required: ['temperature', 'heartRate'],
    optional: ['bloodPressure'],
    reason: 'Pain may indicate underlying conditions requiring monitoring'
  },
  ent: {
    required: ['temperature'],
    optional: ['heartRate'],
    reason: 'ENT issues may indicate infection'
  },
  other: {
    required: ['temperature', 'heartRate'],
    optional: ['bloodPressure'],
    reason: 'General assessment for unknown symptoms'
  },
  emergency: {
    required: ['heartRate', 'spo2', 'bloodPressure'],
    optional: ['temperature'],
    reason: 'Emergency situations require immediate vital assessment'
  }
};

// Get required vitals based on symptoms
export const getRequiredVitals = (symptoms = []) => {
  if (!symptoms || symptoms.length === 0) {
    // Default vitals for no symptoms
    return {
      required: ['temperature', 'heartRate'],
      optional: ['bloodPressure'],
      reason: 'Basic health assessment'
    };
  }

  // Get all required and optional vitals from all symptoms
  const allRequired = new Set();
  const allOptional = new Set();
  const reasons = [];

  symptoms.forEach(symptom => {
    const mapping = SYMPTOM_VITALS_MAPPING[symptom];
    if (mapping) {
      mapping.required.forEach(vital => allRequired.add(vital));
      mapping.optional.forEach(vital => allOptional.add(vital));
      reasons.push(mapping.reason);
    }
  });

  // Remove optional vitals that are already required
  const finalOptional = Array.from(allOptional).filter(vital => !allRequired.has(vital));

  return {
    required: Array.from(allRequired),
    optional: finalOptional,
    reason: reasons.join('; ')
  };
};

// Get measurement sequence with proper intervals
export const getMeasurementSequence = (requiredVitals, optionalVitals = []) => {
  const allVitals = [...requiredVitals, ...optionalVitals];
  
  // Sort by priority: high -> medium -> low
  const priorityOrder = { high: 3, medium: 2, low: 1 };
  
  return allVitals
    .map(vitalId => VITALS_CONFIG[vitalId])
    .filter(Boolean)
    .sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
};

// Calculate total measurement time
export const getTotalMeasurementTime = (vitals) => {
  return vitals.reduce((total, vital) => total + vital.measurementTime, 0);
};

// Get measurement intervals (time between measurements)
export const getMeasurementIntervals = (vitals) => {
  const intervals = [];
  let currentTime = 0;
  
  vitals.forEach((vital, index) => {
    intervals.push({
      vital: vital.id,
      startTime: currentTime,
      endTime: currentTime + vital.measurementTime,
      duration: vital.measurementTime
    });
    currentTime += vital.measurementTime + 1000; // 1 second gap between measurements
  });
  
  return intervals;
};

// Validate vitals based on age and gender
export const validateVitalRanges = (vitalId, value, age, gender) => {
  const vital = VITALS_CONFIG[vitalId];
  if (!vital) return { valid: false, message: 'Unknown vital' };
  
  const { min, max } = vital;
  
  if (value < min || value > max) {
    return { 
      valid: false, 
      message: `${vital.label} should be between ${min} and ${max} ${vital.unit}`,
      severity: value < min ? 'low' : 'high'
    };
  }
  
  // Age-specific validations
  if (vitalId === 'heartRate') {
    if (age < 18 && (value < 60 || value > 100)) {
      return { valid: false, message: 'Heart rate for minors should be between 60-100 BPM', severity: 'medium' };
    }
    if (age >= 65 && (value < 50 || value > 90)) {
      return { valid: false, message: 'Heart rate for seniors should be between 50-90 BPM', severity: 'medium' };
    }
  }
  
  if (vitalId === 'bloodPressure') {
    if (value > 140) {
      return { valid: false, message: 'Blood pressure reading is elevated', severity: 'high' };
    }
  }
  
  if (vitalId === 'spo2') {
    if (value < 95) {
      return { valid: false, message: 'Blood oxygen level is below normal', severity: 'high' };
    }
  }
  
  return { valid: true, message: 'Normal reading' };
};

export default {
  VITALS_CONFIG,
  SYMPTOM_VITALS_MAPPING,
  getRequiredVitals,
  getMeasurementSequence,
  getTotalMeasurementTime,
  getMeasurementIntervals,
  validateVitalRanges
}; 