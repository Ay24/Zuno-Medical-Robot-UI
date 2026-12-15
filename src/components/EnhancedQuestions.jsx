import React, { useState } from 'react';
import { getSymptomQuestions, getVitalsQuestions } from '../utils/questionBank.js';

const EnhancedQuestions = ({ symptoms = [], vitals = null, onComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(false);

  // Get all questions based on symptoms and vitals
  const symptomQuestions = getSymptomQuestions(symptoms);
  const vitalsQuestions = vitals ? getVitalsQuestions(vitals) : [];
  const allQuestions = [...symptomQuestions, ...vitalsQuestions];

  const currentQuestion = allQuestions[currentQuestionIndex];

  const handleAnswer = (questionId, answer) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < allQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // All questions completed
      setLoading(true);
      setTimeout(() => {
        onComplete(answers);
        setLoading(false);
      }, 1000);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const renderQuestion = (question) => {
    const currentAnswer = answers[question.id] || '';

    switch (question.type) {
      case 'yesno':
        return (
          <div className="space-y-3">
            <div className="text-lg font-medium text-gray-800 mb-4">{question.question}</div>
            <div className="flex space-x-4">
              <button
                onClick={() => handleAnswer(question.id, 'Yes')}
                className={`flex-1 py-4 px-6 rounded-xl text-lg font-medium transition-all duration-200 ${
                  currentAnswer === 'Yes'
                    ? 'bg-green-500 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                ✅ Yes
              </button>
              <button
                onClick={() => handleAnswer(question.id, 'No')}
                className={`flex-1 py-4 px-6 rounded-xl text-lg font-medium transition-all duration-200 ${
                  currentAnswer === 'No'
                    ? 'bg-red-500 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                ❌ No
              </button>
            </div>
          </div>
        );

      case 'radio':
        return (
          <div className="space-y-3">
            <div className="text-lg font-medium text-gray-800 mb-4">{question.question}</div>
            <div className="space-y-3">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(question.id, option)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                    currentAnswer === option
                      ? 'border-primary-500 bg-primary-50 text-primary-700'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center">
                    <div className={`w-5 h-5 rounded-full border-2 mr-3 ${
                      currentAnswer === option
                        ? 'border-primary-500 bg-primary-500'
                        : 'border-gray-300'
                    }`}>
                      {currentAnswer === option && (
                        <div className="w-2 h-2 bg-white rounded-full m-0.5"></div>
                      )}
                    </div>
                    <span className="text-lg">{option}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        );

      case 'checkbox':
        return (
          <div className="space-y-3">
            <div className="text-lg font-medium text-gray-800 mb-4">{question.question}</div>
            <div className="space-y-3">
              {question.options.map((option, index) => {
                const isSelected = currentAnswer.includes ? currentAnswer.includes(option) : false;
                return (
                  <button
                    key={index}
                    onClick={() => {
                      const currentArray = Array.isArray(currentAnswer) ? currentAnswer : [];
                      const newArray = isSelected
                        ? currentArray.filter(item => item !== option)
                        : [...currentArray, option];
                      handleAnswer(question.id, newArray);
                    }}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                      isSelected
                        ? 'border-primary-500 bg-primary-50 text-primary-700'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center">
                      <div className={`w-5 h-5 rounded border-2 mr-3 flex items-center justify-center ${
                        isSelected
                          ? 'border-primary-500 bg-primary-500'
                          : 'border-gray-300'
                      }`}>
                        {isSelected && (
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        )}
                      </div>
                      <span className="text-lg">{option}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        );

      case 'scale':
        return (
          <div className="space-y-3">
            <div className="text-lg font-medium text-gray-800 mb-4">{question.question}</div>
            <div className="flex justify-between items-center space-x-2">
              {Array.from({ length: question.max - question.min + 1 }, (_, i) => {
                const value = i + question.min;
                const isSelected = currentAnswer === value;
                return (
                  <button
                    key={value}
                    onClick={() => handleAnswer(question.id, value)}
                    className={`flex-1 py-4 px-2 rounded-xl text-lg font-medium transition-all duration-200 ${
                      isSelected
                        ? 'bg-primary-500 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {value}
                  </button>
                );
              })}
            </div>
            <div className="flex justify-between text-sm text-gray-500 mt-2">
              <span>Not at all</span>
              <span>Very severe</span>
            </div>
          </div>
        );

      case 'text':
        return (
          <div className="space-y-3">
            <div className="text-lg font-medium text-gray-800 mb-4">{question.question}</div>
            <textarea
              value={currentAnswer}
              onChange={(e) => handleAnswer(question.id, e.target.value)}
              placeholder={question.placeholder || "Please provide additional details..."}
              className="w-full p-4 border-2 border-gray-200 rounded-xl text-lg resize-none focus:border-primary-500 focus:outline-none"
              rows={4}
            />
          </div>
        );

      default:
        return null;
    }
  };

  if (allQuestions.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="text-gray-500 text-lg">No additional questions needed.</div>
        <button
          onClick={() => onComplete({})}
          className="btn-primary mt-4"
        >
          Continue
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Question {currentQuestionIndex + 1} of {allQuestions.length}</span>
          <span>{Math.round(((currentQuestionIndex + 1) / allQuestions.length) * 100)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-primary-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestionIndex + 1) / allQuestions.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
        {renderQuestion(currentQuestion)}
      </div>

      {/* Navigation */}
      <div className="flex justify-between">
        <button
          onClick={handlePrevious}
          disabled={currentQuestionIndex === 0}
          className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
            currentQuestionIndex === 0
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          ← Previous
        </button>

        <button
          onClick={handleNext}
          disabled={!answers[currentQuestion.id] || loading}
          className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
            !answers[currentQuestion.id] || loading
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-primary-500 text-white hover:bg-primary-600'
          }`}
        >
          {loading ? (
            <span className="flex items-center">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
              Processing...
            </span>
          ) : currentQuestionIndex === allQuestions.length - 1 ? (
            'Complete'
          ) : (
            'Next →'
          )}
        </button>
      </div>

      {/* Skip optional questions */}
      {!currentQuestion.required && (
        <div className="text-center mt-4">
          <button
            onClick={handleNext}
            className="text-gray-500 hover:text-gray-700 text-sm underline"
          >
            Skip this question
          </button>
        </div>
      )}
    </div>
  );
};

export default EnhancedQuestions; 