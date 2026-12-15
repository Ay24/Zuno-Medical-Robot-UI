import React, { useState, useEffect } from 'react';
import { useZuno } from '../context/ZunoContext';
import EnhancedQuestions from './EnhancedQuestions';

const AutoReport = () => {
  const { session } = useZuno();
  const [showQuestions, setShowQuestions] = useState(false);
  const [questionAnswers, setQuestionAnswers] = useState({});
  const [report, setReport] = useState({
    status: 'stable',
    summary: 'Vitals are stable. Mild fatigue indicators. Recommend hydration and rest.',
    alerts: [],
    lastGenerated: new Date(),
    isGenerating: false,
    patientInput: {},
    recommendations: []
  });

  const [isDownloading, setIsDownloading] = useState(false);
  const [isSending, setIsSending] = useState(false);

  // Get symptoms and vitals from session
  const symptoms = session.symptoms || [];
  const vitals = session.vitals || null;
  const bodyMap = session.bodyMap || null;

  // Generate comprehensive report
  const generateReport = (answers = {}) => {
    setReport(prev => ({ ...prev, isGenerating: true }));
    
    setTimeout(() => {
      const patientInput = { ...answers };
      const alerts = [];
      const recommendations = [];
      let status = 'stable';

      // Analyze vitals
      if (vitals) {
        if (vitals.spo2 && vitals.spo2 < 95) {
          alerts.push({
            type: vitals.spo2 < 90 ? 'critical' : 'warning',
            message: `Low SpO₂ detected (${vitals.spo2}%). ${vitals.spo2 < 90 ? 'Immediate medical attention required.' : 'Monitor closely.'}`,
            vital: 'SpO₂'
          });
          if (vitals.spo2 < 90) status = 'critical';
          else if (status !== 'critical') status = 'warning';
        }

        if (vitals.bloodPressure) {
          const { systolic, diastolic } = vitals.bloodPressure;
          if (systolic > 140 || diastolic > 90) {
            alerts.push({
              type: 'warning',
              message: `Elevated blood pressure (${systolic}/${diastolic} mmHg).`,
              vital: 'Blood Pressure'
            });
            if (status !== 'critical') status = 'warning';
          } else if (systolic < 90 || diastolic < 60) {
            alerts.push({
              type: 'warning',
              message: `Low blood pressure (${systolic}/${diastolic} mmHg).`,
              vital: 'Blood Pressure'
            });
            if (status !== 'critical') status = 'warning';
          }
        }

        if (vitals.heartRate > 100) {
          alerts.push({
            type: 'warning',
            message: `Elevated heart rate (${vitals.heartRate} bpm).`,
            vital: 'Heart Rate'
          });
          if (status !== 'critical') status = 'warning';
        }

        if (vitals.temperature > 100.4) {
          alerts.push({
            type: 'warning',
            message: `Elevated temperature (${vitals.temperature}°F).`,
            vital: 'Temperature'
          });
          if (status !== 'critical') status = 'warning';
        }

        if (vitals.glucose > 140) {
          alerts.push({
            type: 'warning',
            message: `Elevated blood glucose (${vitals.glucose} mg/dL).`,
            vital: 'Blood Glucose'
          });
          if (status !== 'critical') status = 'warning';
        }
      }

      // Analyze symptoms
      if (symptoms.length > 0) {
        if (symptoms.includes('chest-pain')) {
          alerts.push({
            type: 'critical',
            message: 'Chest pain reported. Immediate evaluation required.',
            vital: 'Symptoms'
          });
          status = 'critical';
        }

        if (symptoms.includes('fever')) {
          recommendations.push('Monitor temperature regularly');
          recommendations.push('Stay hydrated and rest');
        }

        if (symptoms.includes('cough')) {
          recommendations.push('Use cough suppressants if needed');
          recommendations.push('Avoid irritants and smoke');
        }

        if (symptoms.includes('headache')) {
          recommendations.push('Rest in a quiet, dark room');
          recommendations.push('Consider over-the-counter pain relievers');
        }
      }

      // Analyze body map
      if (bodyMap && bodyMap.regions.length > 0) {
        if (bodyMap.painScale > 7) {
          alerts.push({
            type: 'warning',
            message: `High pain level reported (${bodyMap.painScale}/10).`,
            vital: 'Pain Assessment'
          });
          if (status !== 'critical') status = 'warning';
        }
      }

      // Generate summary based on findings
      let summary = 'Patient presents with stable vitals. ';
      
      if (symptoms.length > 0) {
        summary += `Reports symptoms: ${symptoms.join(', ')}. `;
      }
      
      if (alerts.length > 0) {
        summary += `Requires attention for ${alerts.length} concern(s). `;
      } else {
        summary += 'No immediate concerns detected. ';
      }

      if (recommendations.length === 0) {
        recommendations.push('Maintain regular hydration (8-10 glasses daily)');
        recommendations.push('Get adequate rest (7-9 hours sleep)');
        recommendations.push('Monitor vitals regularly');
        recommendations.push('Follow up with healthcare provider if symptoms persist');
      }

      const newReport = {
        status,
        summary,
        alerts,
        lastGenerated: new Date(),
        isGenerating: false,
        patientInput,
        recommendations
      };
      
      setReport(newReport);
    }, 2000);
  };

  const handleQuestionsComplete = (answers) => {
    setQuestionAnswers(answers);
    setShowQuestions(false);
    generateReport(answers);
  };

  const downloadPDF = () => {
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      // Simulate PDF download
      console.log('PDF downloaded with patient input:', questionAnswers);
    }, 1500);
  };

  const sendToEMR = () => {
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      // Simulate sending to EMR
      console.log('Report sent to EMR with patient input:', questionAnswers);
    }, 2000);
  };

  useEffect(() => {
    if (!showQuestions) {
      generateReport(questionAnswers);
    }
  }, [showQuestions]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'stable':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'warning':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'critical':
        return 'bg-red-100 text-red-700 border-red-200';
      default:
        return 'bg-green-100 text-green-700 border-green-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'stable':
        return '✅';
      case 'warning':
        return '⚠️';
      case 'critical':
        return '🚨';
      default:
        return '✅';
    }
  };

  // Show questions if not completed yet
  if (showQuestions) {
    return (
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-text">Additional Questions</h2>
          <div className="text-sm text-gray-500">
            {symptoms.length > 0 && `Symptoms: ${symptoms.join(', ')}`}
          </div>
        </div>
        
        <EnhancedQuestions
          symptoms={symptoms}
          vitals={vitals}
          onComplete={handleQuestionsComplete}
        />
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-text">Comprehensive Health Report</h2>
        <div className="flex items-center space-x-2">
          <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(report.status)}`}>
            {getStatusIcon(report.status)} {report.status.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Report Content */}
      <div className="bg-gray-50 rounded-xl p-4 mb-6">
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-text mb-2">Health Analysis Summary</h3>
            <p className="text-gray-700 leading-relaxed">
              {report.isGenerating ? (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
                  <span>Analyzing vitals and generating report...</span>
                </div>
              ) : (
                report.summary
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Patient Input Section */}
      {Object.keys(questionAnswers).length > 0 && (
        <div className="mb-6">
          <h3 className="font-semibold text-text mb-3">📝 Patient Input</h3>
          <div className="bg-blue-50 rounded-xl p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(questionAnswers).map(([questionId, answer]) => (
                <div key={questionId} className="bg-white rounded-lg p-3">
                  <div className="text-sm text-gray-600 mb-1">
                    {questionId.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </div>
                  <div className="font-medium text-gray-800">
                    {Array.isArray(answer) ? answer.join(', ') : answer}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Alerts Section */}
      {report.alerts.length > 0 && (
        <div className="mb-6">
          <h3 className="font-semibold text-text mb-3">⚠️ Alerts</h3>
          <div className="space-y-2">
            {report.alerts.map((alert, index) => (
              <div
                key={index}
                className={`p-3 rounded-xl border-l-4 ${
                  alert.type === 'critical' 
                    ? 'bg-red-50 border-red-500 text-red-700' 
                    : 'bg-yellow-50 border-yellow-500 text-yellow-700'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <span className="font-medium">{alert.vital}:</span>
                  <span>{alert.message}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3 mb-4">
        <button
          onClick={() => setShowQuestions(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <span>❓</span>
          <span>Answer Questions</span>
        </button>

        <button
          onClick={() => generateReport(questionAnswers)}
          disabled={report.isGenerating}
          className="btn-secondary flex items-center space-x-2"
        >
          {report.isGenerating ? (
            <>
              <div className="w-4 h-4 border-2 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
              <span>Generating...</span>
            </>
          ) : (
            <>
              <span>🔄</span>
              <span>Refresh Report</span>
            </>
          )}
        </button>

        <button
          onClick={downloadPDF}
          disabled={isDownloading || report.isGenerating}
          className="btn-secondary flex items-center space-x-2"
        >
          {isDownloading ? (
            <>
              <div className="w-4 h-4 border-2 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
              <span>Downloading...</span>
            </>
          ) : (
            <>
              <span>⬇</span>
              <span>Download PDF</span>
            </>
          )}
        </button>

        <button
          onClick={sendToEMR}
          disabled={isSending || report.isGenerating}
          className="btn-accent flex items-center space-x-2"
        >
          {isSending ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Sending...</span>
            </>
          ) : (
            <>
              <span>📤</span>
              <span>Send to EMR</span>
            </>
          )}
        </button>
      </div>

      {/* Report Details */}
      <div className="bg-blue-50 rounded-xl p-4 mb-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
          <div>
            <span className="text-gray-600">Generated:</span>
            <div className="font-medium text-text">
              {report.lastGenerated.toLocaleString()}
            </div>
          </div>
          <div>
            <span className="text-gray-600">Status:</span>
            <div className="font-medium text-text capitalize">
              {report.status}
            </div>
          </div>
          <div>
            <span className="text-gray-600">Alerts:</span>
            <div className="font-medium text-text">
              {report.alerts.length} active
            </div>
          </div>
          <div>
            <span className="text-gray-600">Patient Input:</span>
            <div className="font-medium text-text">
              {Object.keys(questionAnswers).length} responses
            </div>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="p-4 bg-green-50 rounded-xl border border-green-200">
        <h4 className="font-semibold text-green-800 mb-2">💡 Recommendations</h4>
        <ul className="text-sm text-green-700 space-y-1">
          {report.recommendations.map((rec, index) => (
            <li key={index}>• {rec}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AutoReport; 