// departmentMapping.js - Updated to use intelligent disease correlation
import { getDepartmentRecommendations } from './diseaseCorrelation.js';

export function mapSymptomsToDepartments({ symptoms, bodyMap, gender, vitals, otherText, patientAge, questionAnswers }) {
  if (!symptoms || symptoms.length === 0) {
    return [{ department: 'General Physician', reason: 'No symptoms selected', confidence: 100 }];
  }
  
  if (symptoms.includes('emergency')) {
    return [{ department: 'Casualty', reason: 'Emergency selected', confidence: 95, urgency: 'critical' }];
  }

  // Use intelligent disease correlation to get department recommendations
  const departmentRecommendations = getDepartmentRecommendations(
    symptoms, 
    vitals, 
    patientAge, 
    gender, 
    questionAnswers
  );

  // Convert to the expected format
  const departments = departmentRecommendations.map(dept => ({
    department: dept.department,
    reason: `AI Assessment (${Math.round(dept.confidence)}% confidence)`,
    confidence: dept.confidence,
    urgency: dept.urgency,
    diseaseCount: dept.diseaseCount
  }));

  // If no departments found, fall back to general physician
  if (departments.length === 0) {
    return [{ 
      department: 'General Physician', 
      reason: 'General assessment required', 
      confidence: 60 
    }];
  }

  // Return top 3 departments or all if less than 3
  return departments.slice(0, 3);
} 