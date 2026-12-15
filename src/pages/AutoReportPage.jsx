import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useZuno } from '../context/ZunoContext';
import { getPatientByAadhaar } from '../database/aadhaarData';
import { aiModel } from '../utils/aiPredictionModel';
import { getSmartQuestions } from '../utils/questionBank';
import BackButton from '../components/BackButton';

const AutoReportPage = () => {
  const [loading, setLoading] = useState(true);
  const [aiPredictions, setAiPredictions] = useState(null);
  const navigate = useNavigate();
  const { session } = useZuno();

  // Get patient details
  const isTemporaryToken = session.tokenType === 'temporary';
  const patient = (() => {
    if (!isTemporaryToken && session.aadhaar) {
      const aadhaarPatient = getPatientByAadhaar(session.aadhaar);
      if (aadhaarPatient) {
        return {
          name: aadhaarPatient.name,
          age: aadhaarPatient.age,
          gender: aadhaarPatient.gender,
          aadhaar: aadhaarPatient.aadhaar,
          phone: aadhaarPatient.phone,
          address: aadhaarPatient.address,
          bloodGroup: aadhaarPatient.bloodGroup,
          medicalHistory: aadhaarPatient.medicalHistory,
          allergies: aadhaarPatient.allergies,
          visitType: aadhaarPatient.visitType || 'Emergency'
        };
      }
    }
    return {
      name: session.name || 'Unknown Patient',
      age: session.age || 30,
      gender: session.gender || 'Not specified',
      aadhaar: session.aadhaar || 'Not provided',
      phone: session.phone ? `+91 ${session.phone}` : 'Not provided',
      address: session.address || 'Not provided',
      bloodGroup: session.bloodGroup || 'Unknown',
      visitType: session.visitType || 'Emergency',
      medicalHistory: session.medicalHistory || [],
      allergies: session.allergies || []
    };
  })();

  // Run AI prediction
  useEffect(() => {
    setTimeout(() => {
      // Prepare patient data for AI model
      const patientData = {
        symptoms: session.symptoms || [],
        vitals: {
          temperature: session.vitals?.temperature,
          heartRate: session.vitals?.heartRate,
          spo2: session.vitals?.spo2,
          bloodPressureSystolic: session.vitals?.bloodPressure?.systolic,
          bloodPressureDiastolic: session.vitals?.bloodPressure?.diastolic,
          bloodGlucose: session.vitals?.glucose,
          respiratoryRate: session.vitals?.respiratoryRate
        },
        age: patient.age,
        gender: patient.gender,
        medicalHistory: patient.medicalHistory || []
      };

      // Get AI predictions
      const predictions = aiModel.predict(patientData);
      setAiPredictions(predictions);
      setLoading(false);
    }, 1500);
  }, [session, patient]);

  const handleContinue = () => {
    navigate('/token');
  };

  // Helper to generate condition summary text
  const getConditionSummary = (prediction) => {
    if (!prediction) return "Patient requires general medical assessment.";

    const symptoms = session.symptoms?.join(', ') || 'reported symptoms';
    const vitalsText = session.vitals?.spo2 < 95 ? "Low SpO2 detected. " : "";
    const heartText = session.vitals?.heartRate > 100 ? "Heart rate is faster than normal. " : "";

    return `The patient experiences ${symptoms}. ${vitalsText}${heartText}This appears to be a serious condition requiring immediate attention.`;
  };

  // Generate comprehensive narrative summary
  const generateNarrativeSummary = (prediction) => {
    const parts = [];

    // 1. Symptoms
    if (session.symptoms && session.symptoms.length > 0) {
      parts.push(`Patient presents with ${session.symptoms.join(', ')}.`);
    }

    // 2. Vitals (Abnormal only)
    const vitals = session.vitals || {};
    const abnormalVitals = [];
    if (vitals.temperature > 100.4) abnormalVitals.push(`fever (${vitals.temperature}°F)`);
    if (vitals.spo2 < 95) abnormalVitals.push(`low oxygen saturation (${vitals.spo2}%)`);
    if (vitals.heartRate > 100) abnormalVitals.push(`tachycardia (${vitals.heartRate} bpm)`);
    if (vitals.bloodPressure?.systolic > 140) abnormalVitals.push(`high blood pressure (${vitals.bloodPressure.systolic}/${vitals.bloodPressure.diastolic})`);

    if (abnormalVitals.length > 0) {
      parts.push(`Vital signs indicate ${abnormalVitals.join(', ')}.`);
    }

    // 3. Question Answers
    if (session.questionAnswers) {
      const questions = getSmartQuestions(session.symptoms || [], session.vitals || {}, session);
      const answerTexts = [];

      questions.forEach(q => {
        const answer = session.questionAnswers[q.id];
        if (answer) {
          // Format based on question text to make it readable
          // Simple heuristic: use the question text but simplified
          let context = q.question.replace('How long have you had', 'Duration of')
            .replace('How severe is', 'Severity of')
            .replace('?', '');

          // Handle specific formats
          if (Array.isArray(answer)) {
            answerTexts.push(`${context}: ${answer.join(', ')}`);
          } else {
            answerTexts.push(`${context}: ${answer}`);
          }
        }
      });

      if (answerTexts.length > 0) {
        parts.push(`Patient reports: ${answerTexts.join('; ')}.`);
      }
    }

    // 4. Prediction
    if (prediction) {
      parts.push(`AI analysis suggests ${prediction.name} (${prediction.confidence.toFixed(0)}% confidence) as the primary concern.`);
    }

    return parts.join(' ');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4 font-sans">
      <div className="card w-full max-w-4xl bg-white shadow-lg rounded-xl overflow-hidden border border-gray-200">

        {/* Header Section */}
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-primary-800 mb-2">Patient Medical Report</h1>
          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
            <div><span className="font-bold text-gray-800">Token:</span> <span className="text-green-600 font-bold">ZN-GEN-1617-001</span></div>
            <div>|</div>
            <div><span className="font-bold text-gray-800">Department:</span> <span className="text-blue-600">General Physician</span></div>
            <div>|</div>
            <div><span className="font-bold text-gray-800">Doctor:</span> Dr. Michael Chen</div>
            <div>|</div>
            <div><span className="font-bold text-gray-800">Room:</span> 620</div>
          </div>
        </div>

        <div className="p-6 space-y-6">

          {/* Patient Information Grid */}
          <div>
            <h3 className="text-primary-800 font-bold mb-3">Patient Information</h3>
            <div className="bg-blue-50/50 rounded-lg p-4 grid grid-cols-1 md:grid-cols-2 gap-y-3 gap-x-8 text-sm">
              <div className="grid grid-cols-[100px_1fr]">
                <span className="font-bold text-gray-700">Name:</span>
                <span className="text-gray-800">{patient.name}</span>
              </div>
              <div className="grid grid-cols-[100px_1fr]">
                <span className="font-bold text-gray-700">Age:</span>
                <span className="text-gray-800">{patient.age} years</span>
              </div>
              <div className="grid grid-cols-[100px_1fr]">
                <span className="font-bold text-gray-700">Gender:</span>
                <span className="text-gray-800">{patient.gender}</span>
              </div>
              <div className="grid grid-cols-[100px_1fr]">
                <span className="font-bold text-gray-700">Phone:</span>
                <span className="text-gray-800">{patient.phone}</span>
              </div>
              <div className="grid grid-cols-[100px_1fr]">
                <span className="font-bold text-gray-700">Visit Type:</span>
                <span className="text-gray-800">{patient.visitType}</span>
              </div>
              <div className="grid grid-cols-[100px_1fr]">
                <span className="font-bold text-gray-700">Blood Group:</span>
                <span className="text-gray-800">{patient.bloodGroup}</span>
              </div>
              <div className="grid grid-cols-[100px_1fr]">
                <span className="font-bold text-gray-700">Aadhaar:</span>
                <span className="text-blue-600">{patient.aadhaar}</span>
              </div>
              <div className="grid grid-cols-[100px_1fr]">
                <span className="font-bold text-gray-700">Address:</span>
                <span className="text-gray-800">{patient.address}</span>
              </div>
            </div>

            {/* Medical History & Allergies */}
            <div className="mt-4 bg-blue-50/50 rounded-lg p-4 space-y-3">
              <div>
                <span className="font-bold text-gray-700 block mb-1">Medical History:</span>
                <div className="flex flex-wrap gap-2">
                  {patient.medicalHistory && patient.medicalHistory.length > 0 ? (
                    patient.medicalHistory.map((h, i) => (
                      <span key={i} className="px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-xs font-medium border border-pink-200">
                        {h}
                      </span>
                    ))
                  ) : <span className="text-gray-500 text-sm">None</span>}
                </div>
              </div>
              <div>
                <span className="font-bold text-gray-700 block mb-1">Allergies:</span>
                <div className="flex flex-wrap gap-2">
                  {patient.allergies && patient.allergies.length > 0 ? (
                    patient.allergies.map((a, i) => (
                      <span key={i} className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-medium border border-orange-200">
                        {a}
                      </span>
                    ))
                  ) : <span className="text-gray-500 text-sm">None</span>}
                </div>
              </div>
            </div>
          </div>

          {/* Patient Symptoms */}
          <div>
            <h3 className="text-primary-800 font-bold mb-3">Patient Symptoms</h3>
            <div className="flex flex-wrap gap-2">
              {session.symptoms && session.symptoms.map((symptom, i) => (
                <span key={i} className="px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-medium capitalize">
                  {symptom}
                </span>
              ))}
            </div>
          </div>

          {/* AI Clinical Summary (New Section) */}
          <div>
            <h3 className="text-primary-800 font-bold mb-3">AI Clinical Summary</h3>
            <div className="bg-indigo-50 rounded-lg p-4 text-gray-800 text-sm border border-indigo-100 leading-relaxed shadow-sm">
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="animate-spin h-4 w-4 border-2 border-indigo-600 border-t-transparent rounded-full"></span>
                  Generating clinical summary...
                </span>
              ) : (
                generateNarrativeSummary(aiPredictions?.predictions[0])
              )}
            </div>
          </div>

          {/* AI Disease Analysis */}
          <div>
            <h3 className="text-primary-800 font-bold mb-3">AI Disease Analysis</h3>
            {loading ? (
              <div className="bg-blue-50 rounded-xl p-8 flex justify-center items-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
              </div>
            ) : aiPredictions && aiPredictions.predictions.length > 0 ? (
              <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-xl font-bold text-primary-800">{aiPredictions.predictions[0].name}</h2>
                  <div className="flex gap-2">
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded text-xs font-bold border border-green-200">
                      {aiPredictions.predictions[0].confidence.toFixed(0)}% confidence
                    </span>
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-xs font-bold border border-blue-200 uppercase">
                      {aiPredictions.predictions[0].severity}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-blue-600 font-medium">Department: </span>
                    <span className="text-gray-800 font-bold">{aiPredictions.predictions[0].recommendedDepartment}</span>
                  </div>
                  <div>
                    <span className="text-blue-600 font-medium">Symptom Matches: </span>
                    <span className="text-gray-800">{aiPredictions.predictions[0].matchedSymptoms?.length || 0}</span>
                  </div>
                  <div>
                    <span className="text-blue-600 font-medium">Vitals Matches: </span>
                    <span className="text-gray-800">{aiPredictions.predictions[0].matchedVitals?.length || 0}</span>
                  </div>
                  <div>
                    <span className="text-blue-600 font-medium">Age Risk: </span>
                    <span className="text-gray-800">{aiPredictions.predictions[0].ageRisk || 'Low'}%</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-gray-50 rounded-xl p-6 text-center text-gray-500">
                No specific disease identified.
              </div>
            )}
          </div>

          {/* Patient Condition Summary */}
          {aiPredictions && aiPredictions.predictions.length > 0 && (
            <div className="bg-orange-50/50 rounded-xl p-6 border border-orange-100">
              <h3 className="text-primary-800 font-bold mb-3">Patient Condition Summary</h3>

              <div className="flex gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-gray-600 text-sm font-bold">Severity:</span>
                  <span className="px-3 py-0.5 bg-red-100 text-red-700 rounded text-xs font-bold">Severe</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-600 text-sm font-bold">Priority:</span>
                  <span className="px-3 py-0.5 bg-orange-100 text-orange-700 rounded text-xs font-bold">Urgent</span>
                </div>
              </div>

              <p className="text-gray-700 text-sm leading-relaxed mb-4">
                {getConditionSummary(aiPredictions.predictions[0])}
              </p>

              <div>
                <h4 className="text-red-700 font-bold text-sm mb-2">Alerts:</h4>
                <div className="bg-red-50 border border-red-100 rounded-lg p-3 text-red-700 text-sm font-medium">
                  {session.vitals?.spo2 < 95 ? "Low SpO2 detected. Immediate attention required." : "Patient requires immediate medical evaluation."}
                </div>
              </div>
            </div>
          )}

          {/* Continue Button */}
          <button
            onClick={handleContinue}
            className="w-full bg-primary-700 hover:bg-primary-800 text-white font-bold py-4 rounded-lg shadow-md transition-colors text-lg mt-4"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
};

export default AutoReportPage;