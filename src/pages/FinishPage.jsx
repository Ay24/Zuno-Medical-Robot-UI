import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useZuno } from '../context/ZunoContext';
import BackButton from '../components/BackButton';

const FinishPage = () => {
  const navigate = useNavigate();
  const { session, resetSession } = useZuno();
  const visit = session.visitRecord || {};

  const handleNewSession = () => {
    resetSession();
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background transition-all duration-500">
      <BackButton />
      <div className="card w-full max-w-lg animate-fade-in text-center">
        <h2 className="text-xl font-bold text-primary-600 mb-4">All Set!</h2>
        <div className="mb-6">
          <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
            <span className="text-3xl text-green-600 font-bold">✔️</span>
          </div>
          <div className="text-lg font-semibold text-green-700 mb-2">Your tokens are ready.</div>
          {visit.tokens && visit.tokens.map((token, i) => (
            <div key={i} className="mb-3 p-3 bg-gray-50 rounded-lg">
              <div className="text-gray-700">Token ID: <span className="font-bold text-green-600">{token.tokenId}</span></div>
              <div className="text-gray-700">Department: <span className="font-bold">{token.department}</span></div>
              <div className="text-gray-700">Reason: <span className="font-bold">{token.reason}</span></div>
              <div className="flex items-center space-x-2 mt-1">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  token.confidence >= 80 ? 'bg-green-100 text-green-700' :
                  token.confidence >= 60 ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {Math.round(token.confidence)}% confidence
                </span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  token.urgency === 'critical' ? 'bg-red-100 text-red-700' :
                  token.urgency === 'urgent' ? 'bg-orange-100 text-orange-700' :
                  'bg-blue-100 text-blue-700'
                }`}>
                  {token.urgency}
                </span>
              </div>
            </div>
          ))}
          <div className="text-gray-700 mb-2">Date: <span className="font-bold">{visit.date}</span></div>
          <div className="text-gray-700 mb-2">Summary: <span className="font-bold">{visit.summary}</span></div>
        </div>
        <div className="flex flex-col gap-3 mb-4">
          <button className="btn-primary py-3 text-lg" onClick={handleNewSession}>Start New Session</button>
          <button className="btn-secondary py-3 text-lg" onClick={() => navigate('/')}>Go Home</button>
          <button className="btn-accent py-3 text-lg" onClick={() => alert('Feature coming soon!')}>View Past Records</button>
        </div>
        <div className="bg-blue-50 rounded-xl p-4 mt-4">
          <div className="text-blue-800 font-medium mb-1">What to do next?</div>
          <ul className="text-sm text-blue-700 space-y-1 text-left">
            <li>• Present your token at the department counter</li>
            <li>• Follow on-screen or staff instructions</li>
            <li>• Keep your token safe for future reference</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default FinishPage; 