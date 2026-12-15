import React from 'react';
import { useNavigate } from 'react-router-dom';

const BackButton = ({ className = '' }) => {
  const navigate = useNavigate();
  return (
    <button
      className={`flex items-center gap-2 text-primary-600 hover:text-primary-800 font-medium px-3 py-2 rounded transition mb-4 ${className}`}
      onClick={() => navigate(-1)}
      aria-label="Go back"
    >
      <svg width="20" height="20" fill="none" viewBox="0 0 20 20"><path d="M12 15l-5-5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
      Back
    </button>
  );
};

export default BackButton; 