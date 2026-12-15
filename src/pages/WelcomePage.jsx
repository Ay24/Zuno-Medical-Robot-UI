import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useZuno } from '../context/ZunoContext';
import BackButton from '../components/BackButton';

const WelcomePage = () => {
  const navigate = useNavigate();
  const { TOKEN_LIMIT } = useZuno();

  const handleChoice = (type) => {
    navigate('/otp', {
      state: {
        nextPath: '/who',
        nextState: { tokenType: type },
      },
    });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background transition-all duration-500">
      <BackButton />
      <div className="card w-full max-w-lg text-center animate-fade-in">
        <div className="mb-6">
          <div className="w-16 h-16 mx-auto mb-4 bg-primary-100 rounded-full flex items-center justify-center">
            <span className="text-3xl text-primary-500 font-bold">Z</span>
          </div>
          <h1 className="text-2xl font-bold text-primary-600 mb-2">Welcome to Zuno</h1>
          <p className="text-gray-700 mb-2">Smart Medical Robot for Patient Interaction</p>
        </div>
        <div className="mb-6">
          <div className="bg-blue-50 rounded-xl p-4 mb-2">
            <p className="text-blue-800 font-medium">You get <span className="font-bold">{TOKEN_LIMIT} free temporary tokens</span> per phone number for emergency, quick checkup, or first-time use.</p>
            <p className="text-xs text-blue-600 mt-1">Permanent tokens require full registration and verification.</p>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <button
            className="btn-primary py-3 text-lg"
            onClick={() => handleChoice('temporary')}
          >
            Get Temporary Token
          </button>
          <button
            className="btn-secondary py-3 text-lg"
            onClick={() => handleChoice('permanent')}
          >
            Get Permanent Token
          </button>
        </div>
      </div>
    </div>
  );
};

export default WelcomePage; 