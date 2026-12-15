import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import WelcomePage from './pages/WelcomePage';
import WhoIsUsingPage from './pages/WhoIsUsingPage';
import ReasonForVisitPage from './pages/ReasonForVisitPage';
import VitalsPage from './pages/VitalsPage';
import QuestionsPage from './pages/QuestionsPage';
import AutoReportPage from './pages/AutoReportPage';
import TokenPage from './pages/TokenPage';
import FinishPage from './pages/FinishPage';
import OtpPage from './pages/OtpPage';
import AadhaarOtpPage from './pages/AadhaarOtpPage';
import AadhaarReviewPage from './pages/AadhaarReviewPage';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/who" element={<WhoIsUsingPage />} />
        <Route path="/otp" element={<OtpPage />} />
        <Route path="/reason" element={<ReasonForVisitPage />} />
        <Route path="/vitals" element={<VitalsPage />} />
        <Route path="/questions" element={<QuestionsPage />} />
        <Route path="/auto-report" element={<AutoReportPage />} />
        <Route path="/token" element={<TokenPage />} />
        <Route path="/finish" element={<FinishPage />} />
        <Route path="/aadhaar-otp" element={<AadhaarOtpPage />} />
        <Route path="/aadhaar-review" element={<AadhaarReviewPage />} />
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App; 