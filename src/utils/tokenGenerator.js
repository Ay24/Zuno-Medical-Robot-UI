// Stable Token Generation System
import { getPatientByAadhaar } from '../database/aadhaarData';

// Generate a stable token ID based on patient data and timestamp
export const generateStableTokenId = (patientData, department, timestamp = new Date()) => {
  // Create a hash from patient data and department
  const patientHash = patientData.aadhaar ? 
    patientData.aadhaar.replace(/[-\s]/g, '').slice(-4) : 
    patientData.name ? patientData.name.slice(0, 2).toUpperCase() : 'XX';
  
  // Get department code (first 3 letters)
  const deptCode = department.slice(0, 3).toUpperCase();
  
  // Get time-based component (hour and minute)
  const timeComponent = timestamp.getHours().toString().padStart(2, '0') + 
                       timestamp.getMinutes().toString().padStart(2, '0');
  
  // Generate a stable number based on patient data
  const patientNumber = patientData.aadhaar ? 
    parseInt(patientData.aadhaar.replace(/[-\s]/g, '').slice(-6)) % 1000 : 
    patientData.name ? 
      patientData.name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % 1000 : 
      Math.floor(Math.random() * 1000);
  
  // Format: ZN-DEPT-HHMM-XXX
  return `ZN-${deptCode}-${timeComponent}-${patientNumber.toString().padStart(3, '0')}`;
};

// Generate QR code data for token
export const generateQRData = (tokenId, patientData, department) => {
  const qrData = {
    tokenId,
    patientName: patientData.name,
    department,
    timestamp: new Date().toISOString(),
    aadhaar: patientData.aadhaar,
    visitType: patientData.visitType || 'First Visit'
  };
  
  return JSON.stringify(qrData);
};

// Generate multiple tokens for multi-department visits
export const generateMultiTokens = (patientData, departments, timestamp = new Date()) => {
  return departments.map((dept, index) => {
    // Add a small offset to timestamp for each department to ensure unique tokens
    const tokenTimestamp = new Date(timestamp.getTime() + (index * 60000)); // 1 minute offset
    return {
      tokenId: generateStableTokenId(patientData, dept.department, tokenTimestamp),
      department: dept.department,
      reason: dept.reason,
      confidence: dept.confidence || 70,
      urgency: dept.urgency || 'routine',
      timestamp: tokenTimestamp
    };
  });
};

// Validate token format
export const validateTokenFormat = (tokenId) => {
  const tokenRegex = /^ZN-[A-Z]{3}-\d{4}-\d{3}$/;
  return tokenRegex.test(tokenId);
};

// Parse token information
export const parseToken = (tokenId) => {
  if (!validateTokenFormat(tokenId)) {
    return null;
  }
  
  const parts = tokenId.split('-');
  return {
    prefix: parts[0],
    department: parts[1],
    time: parts[2],
    patientNumber: parts[3]
  };
};

// Get token age in minutes
export const getTokenAge = (tokenId) => {
  const parsed = parseToken(tokenId);
  if (!parsed) return null;
  
  const tokenTime = new Date();
  tokenTime.setHours(parseInt(parsed.time.slice(0, 2)));
  tokenTime.setMinutes(parseInt(parsed.time.slice(2, 4)));
  
  const now = new Date();
  const diffMs = now - tokenTime;
  return Math.floor(diffMs / (1000 * 60)); // Convert to minutes
};

export default {
  generateStableTokenId,
  generateQRData,
  generateMultiTokens,
  validateTokenFormat,
  parseToken,
  getTokenAge
}; 