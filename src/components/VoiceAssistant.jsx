import React, { useState } from 'react';

const VoiceAssistant = () => {
  const [isListening, setIsListening] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const exampleCommands = [
    "Zuno, sanitize Room 305",
    "Zuno, show last patient history",
    "Zuno, check vitals for patient Aryan",
    "Zuno, generate token for emergency",
    "Zuno, call Dr. Smith",
    "Zuno, update patient records",
    "Zuno, schedule appointment",
    "Zuno, show department queue"
  ];

  const startListening = () => {
    setIsListening(true);
    setTranscript('');
    
    // Simulate voice recognition
    setTimeout(() => {
      const randomCommand = exampleCommands[Math.floor(Math.random() * exampleCommands.length)];
      setTranscript(randomCommand);
      setIsListening(false);
      setIsProcessing(true);
      
      // Simulate processing
      setTimeout(() => {
        setIsProcessing(false);
        setShowModal(true);
      }, 2000);
    }, 3000);
  };

  const stopListening = () => {
    setIsListening(false);
  };

  const closeModal = () => {
    setShowModal(false);
    setTranscript('');
  };

  const executeCommand = (command) => {
    setTranscript(command);
    setIsProcessing(true);
    
    setTimeout(() => {
      setIsProcessing(false);
      setShowModal(true);
    }, 1500);
  };

  return (
    <>
      {/* Floating Mic Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={isListening ? stopListening : startListening}
          className={`w-16 h-16 rounded-full shadow-lg transition-all duration-300 flex items-center justify-center ${
            isListening 
              ? 'bg-accent-500 animate-pulse' 
              : 'bg-primary-500 hover:bg-primary-600 hover:scale-110'
          }`}
        >
          {isListening ? (
            <div className="flex items-center space-x-1">
              <div className="wave-bar w-1 h-4"></div>
              <div className="wave-bar w-1 h-6"></div>
              <div className="wave-bar w-1 h-4"></div>
            </div>
          ) : (
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" clipRule="evenodd" />
            </svg>
          )}
        </button>
        
        {/* Status Indicator */}
        {isListening && (
          <div className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 rounded-full animate-ping"></div>
        )}
      </div>

      {/* Voice Command Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-text">Voice Command Assistant</h3>
              <button
                onClick={closeModal}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Transcript Display */}
            {transcript && (
              <div className="mb-4 p-3 bg-blue-50 rounded-xl">
                <div className="text-sm text-gray-600 mb-1">You said:</div>
                <div className="font-medium text-blue-900">"{transcript}"</div>
              </div>
            )}

            {/* Processing Status */}
            {isProcessing && (
              <div className="mb-4 p-3 bg-yellow-50 rounded-xl">
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-yellow-500 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-yellow-700">Processing command...</span>
                </div>
              </div>
            )}

            {/* Example Commands */}
            <div className="mb-4">
              <h4 className="font-medium text-text mb-3">Example Commands:</h4>
              <div className="space-y-2">
                {exampleCommands.map((command, index) => (
                  <button
                    key={index}
                    onClick={() => executeCommand(command)}
                    className="w-full text-left p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200 text-sm"
                  >
                    {command}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3">
              <button
                onClick={closeModal}
                className="btn-secondary flex-1"
              >
                Close
              </button>
              <button
                onClick={startListening}
                className="btn-primary flex-1 flex items-center justify-center space-x-2"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" clipRule="evenodd" />
                </svg>
                <span>Listen Again</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Voice Recognition Feedback */}
      {isListening && (
        <div className="fixed bottom-20 right-6 bg-white rounded-xl shadow-lg p-4 z-40 max-w-sm">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            <span className="font-medium text-text">Listening...</span>
          </div>
          
          <div className="flex items-center space-x-1 mb-2">
            <div className="wave-bar w-1 h-3"></div>
            <div className="wave-bar w-1 h-5"></div>
            <div className="wave-bar w-1 h-4"></div>
            <div className="wave-bar w-1 h-6"></div>
            <div className="wave-bar w-1 h-3"></div>
            <div className="wave-bar w-1 h-4"></div>
            <div className="wave-bar w-1 h-5"></div>
          </div>
          
          <p className="text-xs text-gray-600">
            Speak clearly and naturally. Tap the mic to stop.
          </p>
        </div>
      )}

      {/* Quick Actions Panel */}
      <div className="fixed bottom-6 left-6 z-40">
        <div className="bg-white rounded-xl shadow-lg p-3">
          <h4 className="text-sm font-medium text-text mb-2">Quick Actions</h4>
          <div className="space-y-1">
            <button
              onClick={() => executeCommand("Zuno, show vitals")}
              className="block w-full text-left px-2 py-1 text-xs rounded hover:bg-gray-100 transition-colors"
            >
              📊 Show Vitals
            </button>
            <button
              onClick={() => executeCommand("Zuno, generate token")}
              className="block w-full text-left px-2 py-1 text-xs rounded hover:bg-gray-100 transition-colors"
            >
              🎟️ Generate Token
            </button>
            <button
              onClick={() => executeCommand("Zuno, emergency mode")}
              className="block w-full text-left px-2 py-1 text-xs rounded hover:bg-gray-100 transition-colors"
            >
              🚨 Emergency
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default VoiceAssistant; 