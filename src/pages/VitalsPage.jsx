import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useZuno } from '../context/ZunoContext';
import { 
  VITALS_CONFIG, 
  getRequiredVitals, 
  getMeasurementSequence, 
  getMeasurementIntervals,
  validateVitalRanges 
} from '../utils/vitalsConfig';
import BackButton from '../components/BackButton';

function getRandomInRange(min, max, decimals = 1) {
  const val = Math.random() * (max - min) + min;
  return Number(val.toFixed(decimals));
}

const VitalsPage = () => {
  const { session, saveSessionData } = useZuno();
  const [vitals, setVitals] = useState({});
  const [currentStep, setCurrentStep] = useState(0);
  const [measuring, setMeasuring] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [completedVitals, setCompletedVitals] = useState(new Set());
  const [measurementSequence, setMeasurementSequence] = useState([]);
  const [autoMode, setAutoMode] = useState(true);
  const [measurementReason, setMeasurementReason] = useState('');
  const [currentVital, setCurrentVital] = useState(null);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const navigate = useNavigate();

  // Get patient data for validation
  const getPatientData = () => {
    if (session.aadhaar) {
      // Try to get from Aadhaar database
      const aadhaarPatient = require('../database/aadhaarData').getPatientByAadhaar(session.aadhaar);
      if (aadhaarPatient) {
        return {
          age: aadhaarPatient.age,
          gender: aadhaarPatient.gender
        };
      }
    }
    
    return {
      age: session.age || 30,
      gender: session.gender || 'Not specified'
    };
  };

  useEffect(() => {
    // If emergency, skip vitals and questions
    if (session.symptoms && session.symptoms.includes('emergency')) {
      navigate('/auto-report');
      return;
    }

    // Determine which vitals to measure based on symptoms
    const { required, optional, reason } = getRequiredVitals(session.symptoms);
    setMeasurementReason(reason);
    
    // Get measurement sequence with proper priority
    const sequence = getMeasurementSequence(required, optional);
    setMeasurementSequence(sequence);
    
    // Initialize vitals object
    const initialVitals = {};
    sequence.forEach(vital => {
      initialVitals[vital.id] = '';
    });
    setVitals(initialVitals);
    
    // Start auto-measurement if enabled
    if (autoMode && sequence.length > 0) {
      startAutoMeasurement(sequence);
    }
  }, [session.symptoms, autoMode, navigate]);

  const startAutoMeasurement = (sequence) => {
    if (sequence.length === 0) return;
    
    let currentIndex = 0;
    
    const measureNext = () => {
      if (currentIndex >= sequence.length) {
        setMeasuring(false);
        return;
      }
      
      const vital = sequence[currentIndex];
      setCurrentVital(vital);
      setCurrentStep(currentIndex);
      setMeasuring(true);
      
      // Set countdown timer
      let timeLeft = vital.measurementTime / 1000;
      setTimeRemaining(timeLeft);
      
      const countdown = setInterval(() => {
        timeLeft -= 1;
        setTimeRemaining(timeLeft);
        
        if (timeLeft <= 0) {
          clearInterval(countdown);
          
          // Generate measurement value
          const value = getRandomInRange(vital.min, vital.max, vital.id === 'heartRate' ? 0 : 1);
          setVitals(prev => ({ ...prev, [vital.id]: value }));
          setCompletedVitals(prev => new Set([...prev, vital.id]));
          
          // Validate the reading
          const patientData = getPatientData();
          const validation = validateVitalRanges(vital.id, value, patientData.age, patientData.gender);
          
          if (!validation.valid) {
            console.warn(`Warning: ${validation.message}`);
          }
          
          currentIndex++;
          
          // Wait 1 second before next measurement
          setTimeout(() => {
            measureNext();
          }, 1000);
        }
      }, 1000);
    };
    
    measureNext();
  };

  const startManualMeasurement = (vitalIndex) => {
    if (vitalIndex >= measurementSequence.length) return;
    
    setCurrentStep(vitalIndex);
    setMeasuring(true);
    
    const vital = measurementSequence[vitalIndex];
    setCurrentVital(vital);
    
    // Set countdown timer
    let timeLeft = vital.measurementTime / 1000;
    setTimeRemaining(timeLeft);
    
    const countdown = setInterval(() => {
      timeLeft -= 1;
      setTimeRemaining(timeLeft);
      
      if (timeLeft <= 0) {
        clearInterval(countdown);
        
        const value = getRandomInRange(vital.min, vital.max, vital.id === 'heartRate' ? 0 : 1);
        setVitals(prev => ({ ...prev, [vital.id]: value }));
        setCompletedVitals(prev => new Set([...prev, vital.id]));
        setMeasuring(false);
        
        // Validate the reading
        const patientData = getPatientData();
        const validation = validateVitalRanges(vital.id, value, patientData.age, patientData.gender);
        
        if (!validation.valid) {
          console.warn(`Warning: ${validation.message}`);
        }
      }
    }, 1000);
  };

  const handleContinue = () => {
    setSubmitting(true);
    saveSessionData({
      vitals: Object.fromEntries(Object.entries(vitals).map(([key, value]) => [key, Number(value)]))
    });
    setTimeout(() => {
      navigate('/questions');
    }, 1000);
  };

  const getProgressPercentage = () => {
    return measurementSequence.length > 0 ? (completedVitals.size / measurementSequence.length) * 100 : 0;
  };

  const getStatusText = () => {
    if (measurementSequence.length === 0) return 'Determining required measurements...';
    if (completedVitals.size === 0) return 'Ready to start measurements';
    if (completedVitals.size === measurementSequence.length) return 'All measurements completed!';
    return `${completedVitals.size} of ${measurementSequence.length} measurements done`;
  };

  const toggleAutoMode = () => {
    setAutoMode(!autoMode);
    if (!autoMode && measurementSequence.length > 0) {
      // Restart auto measurement
      setCompletedVitals(new Set());
      setVitals(Object.fromEntries(measurementSequence.map(vital => [vital.id, ''])));
      setTimeout(() => startAutoMeasurement(measurementSequence), 500);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background transition-all duration-500">
      <BackButton />
      <div className="card w-full max-w-4xl animate-fade-in">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-primary-600 mb-2">Smart Health Check</h2>
          <p className="text-gray-600 text-lg">Measuring essential vitals based on your symptoms</p>
          {measurementReason && (
            <div className="mt-2 p-3 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-700">{measurementReason}</p>
            </div>
          )}
        </div>

        {/* Auto/Manual Mode Toggle */}
        <div className="mb-6 flex items-center justify-center gap-4">
          <span className="text-sm font-medium text-gray-700">Measurement Mode:</span>
          <button
            onClick={toggleAutoMode}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              autoMode 
                ? 'bg-green-500 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {autoMode ? '🔄 Auto Mode' : '🔄 Manual Mode'}
          </button>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">Progress</span>
            <span className="text-sm text-gray-500">{getStatusText()}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-primary-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${getProgressPercentage()}%` }}
            ></div>
          </div>
        </div>

        {/* Current Measurement Display */}
        {measuring && currentVital && (
          <div className="mb-6 p-6 bg-primary-50 border border-primary-200 rounded-xl">
            <div className="text-center">
              <div className="text-4xl mb-2">{currentVital.icon}</div>
              <h3 className="text-xl font-bold text-primary-800 mb-2">{currentVital.label}</h3>
              <p className="text-primary-700 mb-4">{currentVital.instruction}</p>
              
              {/* Countdown Timer */}
              <div className="flex items-center justify-center gap-4">
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-500 rounded-full animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg font-bold text-primary-600">{timeRemaining}s</span>
                  </div>
                </div>
              </div>
              
              <p className="text-sm text-primary-600 mt-3">
                Please follow the instruction carefully...
              </p>
            </div>
          </div>
        )}

        {/* Vital Measurements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {measurementSequence.map((vital, index) => {
            const isCompleted = completedVitals.has(vital.id);
            const isCurrent = currentStep === index && measuring;
            const value = vitals[vital.id];
            
            return (
              <div 
                key={vital.id} 
                className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                  isCurrent 
                    ? 'border-primary-500 bg-primary-50 shadow-lg' 
                    : isCompleted 
                    ? 'border-green-500 bg-green-50' 
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{vital.icon}</span>
                    <div>
                      <h3 className="font-semibold text-gray-800">{vital.label}</h3>
                      <p className="text-sm text-gray-500">Unit: {vital.unit}</p>
                      <p className="text-xs text-gray-400">Priority: {vital.priority}</p>
                    </div>
                  </div>
                  {isCompleted && (
                    <span className="text-green-500 text-xl">✓</span>
                  )}
                </div>

                {isCurrent ? (
                  <div className="text-center">
                    <div className="text-sm text-primary-700 font-medium mb-2">
                      Measuring...
                    </div>
                    <div className="text-xs text-gray-500">
                      {vital.measurementTime / 1000} seconds
                    </div>
                  </div>
                ) : isCompleted ? (
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-800 mb-1">
                      {value}
                    </div>
                    <div className="text-sm text-gray-500">{vital.unit}</div>
                  </div>
                ) : (
                  <button
                    onClick={() => startManualMeasurement(index)}
                    disabled={measuring || autoMode}
                    className="w-full py-3 px-4 bg-primary-500 text-white rounded-lg hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Start Measurement
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Continue Button */}
        <button
          className={`w-full py-4 text-lg font-semibold rounded-lg transition-all duration-300 ${
            completedVitals.size === measurementSequence.length && measurementSequence.length > 0
              ? 'bg-green-500 hover:bg-green-600 text-white'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
          onClick={handleContinue}
          disabled={completedVitals.size !== measurementSequence.length || submitting || measuring || measurementSequence.length === 0}
        >
          {submitting ? (
            <span className="flex items-center justify-center">
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span>
              Saving your health data...
            </span>
          ) : completedVitals.size === measurementSequence.length && measurementSequence.length > 0 ? (
            'Continue to Health Questions'
          ) : (
            `Complete ${measurementSequence.length - completedVitals.size} more measurements`
          )}
        </button>

        {/* Help Text */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            {autoMode 
              ? 'Auto mode will measure all required vitals automatically with proper intervals.'
              : 'Manual mode allows you to control each measurement individually.'
            }
          </p>
        </div>
      </div>
    </div>
  );
};

export default VitalsPage; 