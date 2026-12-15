import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ThreeBodyModel from '../components/ThreeBodyModel';
import { useZuno } from '../context/ZunoContext';
import BackButton from '../components/BackButton';

const SYMPTOMS = [
  { id: 'fever', label: 'Fever', icon: '🌡️' },
  { id: 'stomach', label: 'Stomach Troubles', icon: '🤢' },
  { id: 'heart', label: 'Heart', icon: '❤️' },
  { id: 'urine', label: 'Urine/Reproductive', icon: '🚻' },
  { id: 'skin', label: 'Skin & Hair', icon: '💇' },
  { id: 'muscle', label: 'Muscle/Joint', icon: '🦴' },
  { id: 'nerve', label: 'Nerve/Brain', icon: '🧠' },
  { id: 'breathing', label: 'Breathing', icon: '🫁' },
  { id: 'stress', label: 'Mind/Stress', icon: '😰' },
  { id: 'pain', label: 'Pain/Aches', icon: '🤕' },
  { id: 'ent', label: 'ENT', icon: '👂' },
  { id: 'other', label: 'Other', icon: '❓' },
  { id: 'emergency', label: 'Emergency', icon: '🚨' },
];

const ReasonForVisitPage = () => {
  const navigate = useNavigate();
  const { session, saveSessionData } = useZuno();
  const [selected, setSelected] = useState([]);
  const [emergency, setEmergency] = useState(false);
  const [showBodyMap, setShowBodyMap] = useState(false);
  const [bodyMapType, setBodyMapType] = useState(null);
  const [bodyMapData, setBodyMapData] = useState(null);
  const [otherText, setOtherText] = useState('');
  const [outType, setOutType] = useState('new');
  const [showPastSummary, setShowPastSummary] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showEmergencyModal, setShowEmergencyModal] = useState(false);
  const [pendingContinue, setPendingContinue] = useState(false);
  const [showSkinTypeModal, setShowSkinTypeModal] = useState(false);
  const [skinType, setSkinType] = useState(null);

  // Dummy last visit summary
  const lastVisit = session.aadhaar === '1234-5678-9012' ? {
    date: '10-May-2025',
    department: 'General Physician',
    summary: 'Mild fever, rest advised',
  } : null;

  const handleSymptom = (id) => {
    if (id === 'emergency') {
      setEmergency(!emergency);
      setSelected([]);
      if (!emergency) setShowEmergencyModal(true);
      return;
    }
    if (emergency) return;
    if (selected.includes(id)) {
      setSelected(selected.filter(s => s !== id));
    } else {
      if (selected.length >= 3) {
        setSelected([id]);
        saveSessionData({ department: 'General Physician', multiToken: false });
        setTimeout(() => navigate('/vitals'), 800);
        return;
      }
      setSelected([...selected, id]);
      if (id === 'skin') {
        setShowSkinTypeModal(true);
      } else if (['pain', 'muscle'].includes(id)) {
        setBodyMapType(id);
        setShowBodyMap(true);
      }
    }
  };

  const handleBodyMapSave = (data) => {
    setBodyMapData(data);
    setShowBodyMap(false);
  };

  const handleSkinTypeSelect = (type) => {
    setSkinType(type);
    setShowSkinTypeModal(false);
    if (type === 'pain') {
      setBodyMapType('skin-pain');
      setShowBodyMap(true);
    }
  };

  const handleContinue = () => {
    setLoading(true);
    // Emergency logic
    if (emergency) {
      setShowEmergencyModal(true);
      setPendingContinue(true);
      setLoading(false);
      return;
    }
    // >3 symptoms
    if (selected.length > 3) {
      saveSessionData({ symptoms: selected, skinType, department: 'General Physician', multiToken: false, outType });
      setTimeout(() => navigate('/vitals'), 800);
      return;
    }
    // Save all
    saveSessionData({ symptoms: selected, bodyMap: bodyMapData, skinType, otherText, outType });
    setTimeout(() => navigate('/vitals'), 800);
  };

  const confirmEmergency = () => {
    // Save all patient/session details and set department to Casualty
    saveSessionData({
      ...session, // preserve all patient details
      symptoms: ['emergency'],
      department: 'Casualty',
      multiToken: false,
      outType
    });
    setShowEmergencyModal(false);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/vitals');
    }, 800);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background transition-all duration-500">
      <BackButton />
      <div className="card w-full max-w-2xl animate-fade-in">
        <h2 className="text-xl font-bold text-primary-600 mb-4">What brings you to the hospital today?</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
          {SYMPTOMS.map(symptom => (
            <button
              key={symptom.id}
              className={`symptom-chip ${selected.includes(symptom.id) ? 'symptom-chip-selected' : 'symptom-chip-unselected'} ${emergency && symptom.id !== 'emergency' ? 'opacity-50 pointer-events-none' : ''}`}
              onClick={() => handleSymptom(symptom.id)}
              disabled={loading}
            >
              <span className="mr-1">{symptom.icon}</span>{symptom.label}
            </button>
          ))}
        </div>
        {selected.includes('other') && (
          <input
            className="input-field mb-4"
            placeholder="Please describe your reason"
            value={otherText}
            onChange={e => setOtherText(e.target.value)}
            disabled={loading}
          />
        )}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Visit Type</label>
          <div className="flex gap-4">
            <button
              className={`btn-secondary flex-1 ${outType === 'new' ? 'ring-2 ring-primary-500' : ''}`}
              onClick={() => { setOutType('new'); setShowPastSummary(false); }}
              disabled={loading}
            >
              New Outpatient
            </button>
            <button
              className={`btn-secondary flex-1 ${outType === 'recheck' ? 'ring-2 ring-primary-500' : ''}`}
              onClick={() => { setOutType('recheck'); setShowPastSummary(true); }}
              disabled={loading}
            >
              Re-checkup
            </button>
          </div>
        </div>
        {showPastSummary && lastVisit && (
          <div className="bg-blue-50 rounded-xl p-4 mb-4">
            <div className="font-semibold text-blue-800 mb-1">Last Visit Summary</div>
            <div className="text-sm text-blue-900">{lastVisit.date} - {lastVisit.department}</div>
            <div className="text-sm text-blue-700">{lastVisit.summary}</div>
          </div>
        )}
        <button
          className="btn-primary w-full py-3 text-lg mt-4"
          onClick={handleContinue}
          disabled={loading || (!emergency && selected.length === 0 && !otherText)}
        >
          {loading ? 'Loading...' : 'Continue'}
        </button>
      </div>
      {showBodyMap && (
        <ThreeBodyModel
          isOpen={showBodyMap}
          onSave={handleBodyMapSave}
          onClose={() => setShowBodyMap(false)}
          initialData={{ type: bodyMapType }}
        />
      )}
      {/* Emergency Confirmation Modal */}
      {showEmergencyModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
            <h3 className="text-xl font-bold text-red-700 mb-4 flex items-center"><span className='mr-2'>🚨</span>Emergency Booking</h3>
            <p className="mb-4 text-gray-700">You have selected <span className="font-semibold text-red-700">Emergency</span>. You will be sent directly to <span className="font-semibold">Casualty</span> with all your details. Are you sure you want to proceed?</p>
            <div className="flex gap-4 mt-6">
              <button className="btn-secondary flex-1" onClick={() => { setShowEmergencyModal(false); setPendingContinue(false); }}>Cancel</button>
              <button className="btn-primary flex-1" onClick={confirmEmergency}>Yes, Proceed</button>
            </div>
          </div>
        </div>
      )}

      {/* Skin Type Selection Modal */}
      {showSkinTypeModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <span className='mr-2'>💇</span>Skin Issue Type
            </h3>
            <p className="mb-6 text-gray-700">What type of skin issue are you experiencing?</p>
            <div className="space-y-3 mb-6">
              <button
                onClick={() => handleSkinTypeSelect('pain')}
                className="w-full p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="font-medium text-gray-800">Skin Pain</div>
                <div className="text-sm text-gray-600">Pain, burning, or discomfort on the skin</div>
              </button>
              <button
                onClick={() => handleSkinTypeSelect('rash')}
                className="w-full p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="font-medium text-gray-800">Skin Rash</div>
                <div className="text-sm text-gray-600">Redness, bumps, itching, or skin irritation</div>
              </button>
            </div>
            <button
              className="btn-secondary w-full"
              onClick={() => setShowSkinTypeModal(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReasonForVisitPage;