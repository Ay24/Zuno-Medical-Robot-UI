import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useZuno } from '../context/ZunoContext';
import { getSmartQuestions } from '../utils/questionBank';
import BackButton from '../components/BackButton';

const QuestionsPage = () => {
  const { session, saveSessionData } = useZuno();
  const navigate = useNavigate();
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(false);
  const [bodyMapType, setBodyMapType] = useState(null);
  const [showBodyMap, setShowBodyMap] = useState(false);

  // Get optimized questions (maximum 5) based on symptoms and vitals
  const allQuestions = getSmartQuestions(session.symptoms || [], session.vitals || {}, session);

  useEffect(() => {
    // If no questions, go directly to auto-report
    if (allQuestions.length === 0) {
      navigate('/auto-report');
      return;
    }
  }, [allQuestions.length, navigate]);

  const currentQuestion = allQuestions[currentQuestionIndex];

  const handleAnswer = (questionId, value) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < allQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      handleFinish();
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleFinish = () => {
    setLoading(true);
    saveSessionData({
      questionAnswers: answers
    });
    setTimeout(() => {
      navigate('/auto-report');
    }, 1000);
  };

  const renderQuestion = (question) => {
    const currentAnswer = answers[question.id] || '';

    switch (question.type) {
      case 'radio':
        return (
          <div className="space-y-3">
            {question.options.map((option) => (
              <label key={option} className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                <input
                  type="radio"
                  name={question.id}
                  value={option}
                  checked={currentAnswer === option}
                  onChange={(e) => handleAnswer(question.id, e.target.value)}
                  className="mr-3"
                />
                <span className="text-gray-700">{option}</span>
              </label>
            ))}
          </div>
        );

      case 'checkbox':
        const selectedOptions = currentAnswer || [];
        return (
          <div className="space-y-3">
            {question.options.map((option) => (
              <label key={option} className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                <input
                  type="checkbox"
                  value={option}
                  checked={selectedOptions.includes(option)}
                  onChange={(e) => {
                    const newSelection = e.target.checked
                      ? [...selectedOptions, option]
                      : selectedOptions.filter(item => item !== option);
                    handleAnswer(question.id, newSelection);
                  }}
                  className="mr-3"
                />
                <span className="text-gray-700">{option}</span>
              </label>
            ))}
          </div>
        );

      case 'yesno':
        return (
          <div className="flex space-x-4">
            <button
              onClick={() => handleAnswer(question.id, 'Yes')}
              className={`flex-1 py-3 px-6 rounded-lg border-2 transition-colors ${
                currentAnswer === 'Yes'
                  ? 'border-primary-500 bg-primary-50 text-primary-700'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              Yes
            </button>
            <button
              onClick={() => handleAnswer(question.id, 'No')}
              className={`flex-1 py-3 px-6 rounded-lg border-2 transition-colors ${
                currentAnswer === 'No'
                  ? 'border-primary-500 bg-primary-50 text-primary-700'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              No
            </button>
          </div>
        );

      case 'scale':
        return (
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <input
                type="range"
                min={question.min}
                max={question.max}
                value={currentAnswer || question.min}
                onChange={(e) => handleAnswer(question.id, parseInt(e.target.value))}
                className="flex-1"
              />
              <span className="text-2xl font-bold text-primary-600 w-12 text-center">
                {currentAnswer || question.min}
              </span>
            </div>
            <div className="flex justify-between text-sm text-gray-500">
              <span>Mild ({question.min})</span>
              <span>Severe ({question.max})</span>
            </div>
          </div>
        );

      case 'text':
        return (
          <textarea
            value={currentAnswer}
            onChange={(e) => handleAnswer(question.id, e.target.value)}
            placeholder={question.placeholder || 'Please describe...'}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
            rows={4}
          />
        );

      default:
        return null;
    }
  };

  const isQuestionRequired = currentQuestion?.required;
  const isQuestionAnswered = () => {
    if (!currentQuestion) return false;
    const answer = answers[currentQuestion.id];
    if (currentQuestion.type === 'checkbox') {
      return answer && answer.length > 0;
    }
    return answer && answer !== '';
  };

  const progress = ((currentQuestionIndex + 1) / allQuestions.length) * 100;

  if (allQuestions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading questions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background transition-all duration-500">
      <BackButton />
      <div className="card w-full max-w-2xl animate-fade-in">
        {/* Question Limit Indicator */}
        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-center justify-center space-x-2">
            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-blue-800 font-medium">
              Quick Assessment: Only {allQuestions.length} essential questions to understand your condition
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Question {currentQuestionIndex + 1} of {allQuestions.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Question */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            {currentQuestion?.question}
          </h2>
          {renderQuestion(currentQuestion)}
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <button
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
            className="btn-secondary px-6 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          
          <button
            onClick={handleNext}
            disabled={isQuestionRequired && !isQuestionAnswered()}
            className="btn-primary px-6 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span>
                Processing...
              </span>
            ) : currentQuestionIndex === allQuestions.length - 1 ? (
              'Finish'
            ) : (
              'Next'
            )}
          </button>
        </div>

        {/* Skip Optional Questions */}
        {!isQuestionRequired && (
          <div className="mt-4 text-center">
            <button
              onClick={handleNext}
              className="text-sm text-gray-500 hover:text-gray-700 underline"
            >
              Skip this question
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuestionsPage; 