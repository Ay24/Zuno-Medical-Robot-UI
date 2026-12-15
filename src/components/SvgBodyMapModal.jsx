import React, { useState, useEffect, useMemo, useCallback } from 'react';

// Memoized pain type options to prevent re-creation on every render
const PAIN_TYPE_OPTIONS = [
  { value: 'dull', label: '😐 Dull Ache', description: 'Constant, mild discomfort' },
  { value: 'sharp', label: '⚡ Sharp Pain', description: 'Sudden, intense pain' },
  { value: 'throbbing', label: '💓 Throbbing', description: 'Rhythmic, pulsing pain' },
  { value: 'burning', label: '🔥 Burning', description: 'Hot, searing sensation' },
  { value: 'tingling', label: '⚡ Tingling', description: 'Pins and needles feeling' },
  { value: 'numbness', label: '❄️ Numbness', description: 'Loss of sensation' },
  { value: 'cramping', label: '💪 Cramping', description: 'Muscle spasms' },
  { value: 'stiffness', label: '🦴 Stiffness', description: 'Reduced flexibility' }
];

// Memoized pain color mapping
const PAIN_COLORS = {
  1: '#90EE90', // Light green
  2: '#98FB98', // Pale green
  3: '#FFFF00', // Yellow
  4: '#FFA500', // Orange
  5: '#FF6347', // Tomato
  6: '#FF4500', // Orange red
  7: '#FF0000', // Red
  8: '#DC143C', // Crimson
  9: '#8B0000', // Dark red
  10: '#800000' // Maroon
};

// Memoized pain descriptions
const PAIN_DESCRIPTIONS = {
  1: 'Very Mild',
  2: 'Mild',
  3: 'Slight',
  4: 'Moderate',
  5: 'Medium',
  6: 'Moderate-Severe',
  7: 'Severe',
  8: 'Very Severe',
  9: 'Extreme',
  10: 'Worst Possible'
};

const BodyMapModal = ({ isOpen, onClose, onSave, initialData = {} }) => {
  const [selectedRegions, setSelectedRegions] = useState(initialData.regions || []);
  const [painScale, setPainScale] = useState(initialData.painScale || 5);
  const [painType, setPainType] = useState(initialData.painType || 'dull');
  const [bodyType, setBodyType] = useState(initialData.type || 'pain');
  const [hoveredRegion, setHoveredRegion] = useState(null);
  const [viewAngle, setViewAngle] = useState('front');
  const [isAnimating, setIsAnimating] = useState(false);

  // Enhanced pain regions with better SVG paths for overlay on PNG images
  const painRegions = useMemo(() => ({
    // Head and Face - Front
    'forehead': {
      path: 'M 250 50 L 320 50 L 320 80 L 250 80 Z',
      label: 'Forehead',
      category: 'head-face',
      view: 'front',
      description: 'Front of the head above the eyes',
      icon: '🧠'
    },
    'left-temple': {
      path: 'M 240 60 L 260 60 L 260 80 L 240 80 Z',
      label: 'Left Temple',
      category: 'head-face',
      view: 'front',
      description: 'Left side of the head near the eye',
      icon: '👁️'
    },
    'right-temple': {
      path: 'M 310 60 L 330 60 L 330 80 L 310 80 Z',
      label: 'Right Temple',
      category: 'head-face',
      view: 'front',
      description: 'Right side of the head near the eye',
      icon: '👁️'
    },
    'left-eye': {
      path: 'M 260 85 L 275 85 L 275 95 L 260 95 Z',
      label: 'Left Eye',
      category: 'head-face',
      view: 'front',
      description: 'Left eye area',
      icon: '👁️'
    },
    'right-eye': {
      path: 'M 295 85 L 310 85 L 310 95 L 295 95 Z',
      label: 'Right Eye',
      category: 'head-face',
      view: 'front',
      description: 'Right eye area',
      icon: '👁️'
    },
    'nose': {
      path: 'M 280 90 L 290 90 L 290 105 L 280 105 Z',
      label: 'Nose',
      category: 'head-face',
      view: 'front',
      description: 'Nose area',
      icon: '👃'
    },
    'left-cheek': {
      path: 'M 250 95 L 270 95 L 270 110 L 250 110 Z',
      label: 'Left Cheek',
      category: 'head-face',
      view: 'front',
      description: 'Left cheek area',
      icon: '😊'
    },
    'right-cheek': {
      path: 'M 300 95 L 320 95 L 320 110 L 300 110 Z',
      label: 'Right Cheek',
      category: 'head-face',
      view: 'front',
      description: 'Right cheek area',
      icon: '😊'
    },
    'mouth': {
      path: 'M 275 110 L 295 110 L 295 120 L 275 120 Z',
      label: 'Mouth',
      category: 'head-face',
      view: 'front',
      description: 'Mouth and jaw area',
      icon: '👄'
    },
    'chin': {
      path: 'M 270 120 L 300 120 L 300 135 L 270 135 Z',
      label: 'Chin',
      category: 'head-face',
      view: 'front',
      description: 'Chin area',
      icon: '👤'
    },

    // Neck - Front
    'front-neck': {
      path: 'M 270 135 L 300 135 L 300 155 L 270 155 Z',
      label: 'Front Neck',
      category: 'neck',
      view: 'front',
      description: 'Front of the neck',
      icon: '👔'
    },
    'left-neck': {
      path: 'M 250 140 L 270 140 L 270 155 L 250 155 Z',
      label: 'Left Neck',
      category: 'neck',
      view: 'front',
      description: 'Left side of the neck',
      icon: '👔'
    },
    'right-neck': {
      path: 'M 300 140 L 320 140 L 320 155 L 300 155 Z',
      label: 'Right Neck',
      category: 'neck',
      view: 'front',
      description: 'Right side of the neck',
      icon: '👔'
    },

    // Torso - Front
    'left-shoulder-front': {
      path: 'M 220 155 L 250 155 L 250 175 L 220 175 Z',
      label: 'Left Shoulder',
      category: 'torso-front',
      view: 'front',
      description: 'Left shoulder area',
      icon: '💪'
    },
    'right-shoulder-front': {
      path: 'M 320 155 L 350 155 L 350 175 L 320 175 Z',
      label: 'Right Shoulder',
      category: 'torso-front',
      view: 'front',
      description: 'Right shoulder area',
      icon: '💪'
    },
    'left-chest': {
      path: 'M 240 175 L 270 175 L 270 200 L 240 200 Z',
      label: 'Left Chest',
      category: 'torso-front',
      view: 'front',
      description: 'Left side of the chest',
      icon: '❤️'
    },
    'right-chest': {
      path: 'M 300 175 L 330 175 L 330 200 L 300 200 Z',
      label: 'Right Chest',
      category: 'torso-front',
      view: 'front',
      description: 'Right side of the chest',
      icon: '❤️'
    },
    'center-chest': {
      path: 'M 270 175 L 300 175 L 300 200 L 270 200 Z',
      label: 'Center Chest',
      category: 'torso-front',
      view: 'front',
      description: 'Center of the chest',
      icon: '❤️'
    },
    'stomach': {
      path: 'M 270 230 L 300 230 L 300 260 L 270 260 Z',
      label: 'Stomach',
      category: 'torso-front',
      view: 'front',
      description: 'Stomach area',
      icon: '🫀'
    },

    // Arms - Front
    'left-upper-arm': {
      path: 'M 200 175 L 230 175 L 230 220 L 200 220 Z',
      label: 'Left Upper Arm',
      category: 'arms',
      view: 'front',
      description: 'Left upper arm',
      icon: '💪'
    },
    'right-upper-arm': {
      path: 'M 350 175 L 380 175 L 380 220 L 350 220 Z',
      label: 'Right Upper Arm',
      category: 'arms',
      view: 'front',
      description: 'Right upper arm',
      icon: '💪'
    },
    'left-elbow': {
      path: 'M 200 220 L 230 220 L 230 240 L 200 240 Z',
      label: 'Left Elbow',
      category: 'arms',
      view: 'front',
      description: 'Left elbow',
      icon: '🦴'
    },
    'right-elbow': {
      path: 'M 350 220 L 380 220 L 380 240 L 350 240 Z',
      label: 'Right Elbow',
      category: 'arms',
      view: 'front',
      description: 'Right elbow',
      icon: '🦴'
    },
    'left-forearm': {
      path: 'M 200 240 L 230 240 L 230 280 L 200 280 Z',
      label: 'Left Forearm',
      category: 'arms',
      view: 'front',
      description: 'Left forearm',
      icon: '💪'
    },
    'right-forearm': {
      path: 'M 350 240 L 380 240 L 380 280 L 350 280 Z',
      label: 'Right Forearm',
      category: 'arms',
      view: 'front',
      description: 'Right forearm',
      icon: '💪'
    },
    'left-hand': {
      path: 'M 200 300 L 230 300 L 230 320 L 200 320 Z',
      label: 'Left Hand',
      category: 'arms',
      view: 'front',
      description: 'Left hand',
      icon: '✋'
    },
    'right-hand': {
      path: 'M 350 300 L 380 300 L 380 320 L 350 320 Z',
      label: 'Right Hand',
      category: 'arms',
      view: 'front',
      description: 'Right hand',
      icon: '✋'
    },

    // Legs - Front
    'left-hip': {
      path: 'M 240 260 L 270 260 L 270 290 L 240 290 Z',
      label: 'Left Hip',
      category: 'legs',
      view: 'front',
      description: 'Left hip area',
      icon: '🦵'
    },
    'right-hip': {
      path: 'M 300 260 L 330 260 L 330 290 L 300 290 Z',
      label: 'Right Hip',
      category: 'legs',
      view: 'front',
      description: 'Right hip area',
      icon: '🦵'
    },
    'left-thigh': {
      path: 'M 240 290 L 270 290 L 270 350 L 240 350 Z',
      label: 'Left Thigh',
      category: 'legs',
      view: 'front',
      description: 'Left thigh',
      icon: '🦵'
    },
    'right-thigh': {
      path: 'M 300 290 L 330 290 L 330 350 L 300 350 Z',
      label: 'Right Thigh',
      category: 'legs',
      view: 'front',
      description: 'Right thigh',
      icon: '🦵'
    },
    'left-knee': {
      path: 'M 240 350 L 270 350 L 270 370 L 240 370 Z',
      label: 'Left Knee',
      category: 'legs',
      view: 'front',
      description: 'Left knee',
      icon: '🦴'
    },
    'right-knee': {
      path: 'M 300 350 L 330 350 L 330 370 L 300 370 Z',
      label: 'Right Knee',
      category: 'legs',
      view: 'front',
      description: 'Right knee',
      icon: '🦴'
    },
    'left-calf': {
      path: 'M 240 370 L 270 370 L 270 420 L 240 420 Z',
      label: 'Left Calf',
      category: 'legs',
      view: 'front',
      description: 'Left calf',
      icon: '🦵'
    },
    'right-calf': {
      path: 'M 300 370 L 330 370 L 330 420 L 300 420 Z',
      label: 'Right Calf',
      category: 'legs',
      view: 'front',
      description: 'Right calf',
      icon: '🦵'
    },
    'left-foot': {
      path: 'M 240 440 L 270 440 L 270 470 L 240 470 Z',
      label: 'Left Foot',
      category: 'legs',
      view: 'front',
      description: 'Left foot',
      icon: '🦶'
    },
    'right-foot': {
      path: 'M 300 440 L 330 440 L 330 470 L 300 470 Z',
      label: 'Right Foot',
      category: 'legs',
      view: 'front',
      description: 'Right foot',
      icon: '🦶'
    },

    // Back regions (simplified for better UX)
    'back-head': {
      path: 'M 250 50 L 320 50 L 320 80 L 250 80 Z',
      label: 'Back of Head',
      category: 'head-back',
      view: 'back',
      description: 'Back of the head',
      icon: '🧠'
    },
    'back-neck': {
      path: 'M 270 80 L 300 80 L 300 110 L 270 110 Z',
      label: 'Back of Neck',
      category: 'head-back',
      view: 'back',
      description: 'Back of the neck',
      icon: '👔'
    },
    'upper-back': {
      path: 'M 240 110 L 330 110 L 330 150 L 240 150 Z',
      label: 'Upper Back',
      category: 'torso-back',
      view: 'back',
      description: 'Upper back area',
      icon: '🫁'
    },
    'middle-back': {
      path: 'M 240 150 L 330 150 L 330 190 L 240 190 Z',
      label: 'Middle Back',
      category: 'torso-back',
      view: 'back',
      description: 'Middle back area',
      icon: '🫁'
    },
    'lower-back': {
      path: 'M 240 190 L 330 190 L 330 230 L 240 230 Z',
      label: 'Lower Back',
      category: 'torso-back',
      view: 'back',
      description: 'Lower back area',
      icon: '🫁'
    },
    'left-back-arm': {
      path: 'M 200 140 L 230 140 L 230 200 L 200 200 Z',
      label: 'Left Back Arm',
      category: 'arms-back',
      view: 'back',
      description: 'Left back arm',
      icon: '💪'
    },
    'right-back-arm': {
      path: 'M 350 140 L 380 140 L 380 200 L 350 200 Z',
      label: 'Right Back Arm',
      category: 'arms-back',
      view: 'back',
      description: 'Right back arm',
      icon: '💪'
    },
    'left-back-leg': {
      path: 'M 240 230 L 270 230 L 270 320 L 240 320 Z',
      label: 'Left Back Leg',
      category: 'legs-back',
      view: 'back',
      description: 'Left back leg',
      icon: '🦵'
    },
    'right-back-leg': {
      path: 'M 300 230 L 330 230 L 330 320 L 300 320 Z',
      label: 'Right Back Leg',
      category: 'legs-back',
      view: 'back',
      description: 'Right back leg',
      icon: '🦵'
    }
  }), []);

  // Memoized callbacks to prevent unnecessary re-renders
  const handleRegionClick = useCallback((regionId) => {
    setIsAnimating(true);
    setSelectedRegions(prev => {
      const isSelected = prev.includes(regionId);
      if (isSelected) {
        return prev.filter(id => id !== regionId);
      } else {
        return [...prev, regionId];
      }
    });
    setTimeout(() => setIsAnimating(false), 300);
  }, []);

  const handleSave = useCallback(() => {
    onSave({
      regions: selectedRegions,
      painScale,
      painType,
      type: bodyType,
      viewAngle
    });
    onClose();
  }, [selectedRegions, painScale, painType, bodyType, viewAngle, onSave, onClose]);

  const handleClear = useCallback(() => {
    setIsAnimating(true);
    setSelectedRegions([]);
    setPainScale(5);
    setPainType('dull');
    setTimeout(() => setIsAnimating(false), 300);
  }, []);

  const handleViewAngleChange = useCallback((angle) => {
    setViewAngle(angle);
  }, []);

  const handleBodyTypeChange = useCallback((type) => {
    setBodyType(type);
  }, []);

  const handlePainTypeChange = useCallback((type) => {
    setPainType(type);
  }, []);

  // Memoized computed values
  const visibleRegions = useMemo(() => {
    return Object.entries(painRegions).filter(([id, region]) => region.view === viewAngle);
  }, [painRegions, viewAngle]);

  const painColor = useMemo(() => {
    return PAIN_COLORS[painScale] || '#FF6347';
  }, [painScale]);

  const painDescription = useMemo(() => {
    return PAIN_DESCRIPTIONS[painScale] || 'Medium';
  }, [painScale]);

  const imageUrl = useMemo(() => {
    return viewAngle === 'front' ? '/front.png' : '/back.png';
  }, [viewAngle]);

  // Reset state when modal opens with new initial data
  useEffect(() => {
    if (isOpen) {
      setSelectedRegions(initialData.regions || []);
      setPainScale(initialData.painScale || 5);
      setPainType(initialData.painType || 'dull');
      setBodyType(initialData.type || 'pain');
      setViewAngle(initialData.viewAngle || 'front');
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-7xl max-h-[95vh] overflow-hidden animate-fade-in">
        {/* Enhanced Header */}
        <div className="bg-gradient-to-r from-primary-500 to-primary-600 text-white p-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="text-3xl">🎯</div>
            <div>
              <h2 className="text-2xl font-bold">Body Map - {bodyType === 'pain' ? 'Pain' : 'Rash'} Location</h2>
              <p className="text-primary-100 text-sm">Click on body areas to mark your {bodyType === 'pain' ? 'pain' : 'rash'} locations</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-200 text-3xl hover:scale-110 transition-transform duration-200"
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        <div className="flex flex-col lg:flex-row h-full">
          {/* Enhanced Body Map */}
          <div className="flex-1 p-8">
            {/* Enhanced View Toggle */}
            <div className="flex justify-center mb-6">
              <div className="bg-gray-100 rounded-xl p-2 shadow-inner">
                <button
                  onClick={() => handleViewAngleChange('front')}
                  className={`px-6 py-3 rounded-lg transition-all duration-300 font-semibold ${
                    viewAngle === 'front'
                      ? 'bg-primary-500 text-white shadow-lg transform scale-105'
                      : 'text-gray-600 hover:text-gray-800 hover:bg-gray-200'
                  }`}
                  aria-label="Front view"
                >
                  👤 Front View
                </button>
                <button
                  onClick={() => handleViewAngleChange('back')}
                  className={`px-6 py-3 rounded-lg transition-all duration-300 font-semibold ${
                    viewAngle === 'back'
                      ? 'bg-primary-500 text-white shadow-lg transform scale-105'
                      : 'text-gray-600 hover:text-gray-800 hover:bg-gray-200'
                  }`}
                  aria-label="Back view"
                >
                  👤 Back View
                </button>
              </div>
            </div>

            {/* Enhanced Body Map with PNG Images */}
            <div className="flex justify-center">
              <div className="relative">
                <svg
                  width="500"
                  height="600"
                  viewBox="0 0 500 600"
                  className="border-2 border-gray-200 rounded-2xl bg-gradient-to-b from-gray-50 to-white shadow-xl"
                  role="img"
                  aria-label={`${viewAngle} view of human body for ${bodyType} location selection`}
                >
                  {/* Background PNG Image */}
                  <defs>
                    <pattern id="bodyImage" patternUnits="userSpaceOnUse" width="500" height="600">
                      <image
                        href={imageUrl}
                        width="500"
                        height="600"
                        preserveAspectRatio="xMidYMid meet"
                      />
                    </pattern>
                  </defs>

                  {/* Body outline using PNG image */}
                  <rect
                    width="500"
                    height="600"
                    fill="url(#bodyImage)"
                    className="transition-all duration-300"
                  />

                  {/* Pain regions with enhanced interactivity */}
                  {visibleRegions.map(([id, region]) => {
                    const isSelected = selectedRegions.includes(id);
                    const isHovered = hoveredRegion === id;
                    
                    return (
                      <g key={id}>
                        <path
                          d={region.path}
                          fill={isSelected ? painColor : 'transparent'}
                          stroke={isSelected ? '#1F2937' : isHovered ? '#6B7280' : '#D1D5DB'}
                          strokeWidth={isSelected ? 3 : isHovered ? 2 : 1}
                          opacity={isSelected ? 0.9 : isHovered ? 0.4 : 0.2}
                          className="cursor-pointer transition-all duration-300 hover:stroke-2"
                          onClick={() => handleRegionClick(id)}
                          onMouseEnter={() => setHoveredRegion(id)}
                          onMouseLeave={() => setHoveredRegion(null)}
                          style={{
                            filter: isSelected ? 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))' : 'none',
                            transform: isSelected ? 'scale(1.02)' : 'scale(1)',
                            transformOrigin: 'center'
                          }}
                          role="button"
                          tabIndex={0}
                          aria-label={`Select ${region.label} for ${bodyType}`}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              handleRegionClick(id);
                            }
                          }}
                        />
                        {isHovered && (
                          <text
                            x="250"
                            y="580"
                            textAnchor="middle"
                            className="text-sm font-semibold fill-gray-700"
                          >
                            {region.icon} {region.label}
                          </text>
                        )}
                      </g>
                    );
                  })}

                  {/* Enhanced body type indicator */}
                  <text
                    x="250"
                    y="40"
                    textAnchor="middle"
                    className="text-lg font-bold fill-gray-600"
                  >
                    {bodyType === 'pain' ? '🩺 Pain Location' : '🔴 Rash Location'}
                  </text>
                </svg>

                {/* Floating instruction */}
                <div className="absolute top-4 left-4 bg-white bg-opacity-90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                  <p className="text-sm text-gray-600 font-medium">
                    💡 Click areas to select
                  </p>
                </div>
              </div>
            </div>

            {/* Enhanced Instructions */}
            <div className="text-center mt-6">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
                <span>💡</span>
                <span>Click on body areas to mark your {bodyType === 'pain' ? 'pain' : 'rash'} locations</span>
              </div>
            </div>

            {/* Pain Type Selection - Moved below map */}
            <div className="mt-8">
              <label className="block text-lg font-bold text-gray-800 mb-4 text-center flex items-center justify-center gap-2">
                <span>🔍</span>
                Pain Type
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto">
                {PAIN_TYPE_OPTIONS.map((type) => (
                  <button
                    key={type.value}
                    onClick={() => handlePainTypeChange(type.value)}
                    className={`p-4 rounded-xl text-center transition-all duration-300 transform hover:scale-105 border-2 ${
                      painType === type.value
                        ? 'bg-primary-500 text-white border-primary-500 shadow-lg'
                        : 'bg-white text-gray-700 border-gray-200 hover:border-primary-300 hover:bg-primary-50'
                    }`}
                    aria-label={`Select ${type.label} pain type`}
                  >
                    <div className="text-2xl mb-2">{type.label.split(' ')[0]}</div>
                    <div className="font-semibold text-sm mb-1">{type.label.split(' ').slice(1).join(' ')}</div>
                    <div className={`text-xs ${painType === type.value ? 'text-primary-100' : 'text-gray-500'}`}>
                      {type.description}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Enhanced Controls Panel */}
          <div className="w-full lg:w-96 bg-gradient-to-b from-gray-50 to-white p-8 border-l border-gray-200">
            {/* Enhanced Pain Scale */}
            <div className="mb-8">
              <label className="block text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span>📊</span>
                Pain Level
              </label>
              
              {/* Large Pain Scale Display */}
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 mb-4">
                <div className="text-center mb-4">
                  <div className="text-4xl font-bold text-primary-600 mb-2">
                    {painScale}
                  </div>
                  <div className="text-sm text-gray-600 font-medium">
                    {painDescription}
                  </div>
                </div>
                
                {/* Enhanced Slider */}
                <div className="relative">
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={painScale}
                    onChange={(e) => setPainScale(parseInt(e.target.value))}
                    className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                    style={{
                      background: `linear-gradient(to right, #90EE90 0%, #98FB98 10%, #FFFF00 20%, #FFA500 30%, #FF6347 40%, #FF4500 50%, #FF0000 60%, #DC143C 70%, #8B0000 80%, #800000 100%)`
                    }}
                    aria-label={`Pain level ${painScale} out of 10`}
                  />
                  
                  {/* Slider Labels */}
                  <div className="flex justify-between text-xs text-gray-500 mt-2">
                    <span>1</span>
                    <span>2</span>
                    <span>3</span>
                    <span>4</span>
                    <span>5</span>
                    <span>6</span>
                    <span>7</span>
                    <span>8</span>
                    <span>9</span>
                    <span>10</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Body Type Toggle */}
            <div className="mb-8">
              <label className="block text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span>🎯</span>
                Type
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => handleBodyTypeChange('pain')}
                  className={`p-4 rounded-xl text-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                    bodyType === 'pain'
                      ? 'bg-primary-500 text-white shadow-lg'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                  aria-label="Select pain type"
                >
                  🩺 Pain
                </button>
                <button
                  onClick={() => handleBodyTypeChange('rash')}
                  className={`p-4 rounded-xl text-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                    bodyType === 'rash'
                      ? 'bg-primary-500 text-white shadow-lg'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                  aria-label="Select rash type"
                >
                  🔴 Rash
                </button>
              </div>
            </div>

            {/* Enhanced Selected Regions */}
            <div className="mb-8">
              <label className="block text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span>📍</span>
                Selected Areas ({selectedRegions.length})
              </label>
              <div className="max-h-48 overflow-y-auto bg-white border-2 border-gray-200 rounded-xl p-4 shadow-inner">
                {selectedRegions.length === 0 ? (
                  <div className="text-center py-8">
                    <div className="text-4xl mb-2">🤔</div>
                    <p className="text-gray-500 font-medium">No areas selected yet</p>
                    <p className="text-sm text-gray-400">Click on the body map to select areas</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {selectedRegions.map(regionId => (
                      <div
                        key={regionId}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{painRegions[regionId]?.icon}</span>
                          <span className="font-medium text-gray-700">
                            {painRegions[regionId]?.label}
                          </span>
                        </div>
                        <button
                          onClick={() => handleRegionClick(regionId)}
                          className="text-red-500 hover:text-red-700 text-xl font-bold hover:scale-110 transition-transform"
                          aria-label={`Remove ${painRegions[regionId]?.label}`}
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Enhanced Action Buttons */}
            <div className="space-y-4">
              <button
                onClick={handleSave}
                className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-4 px-6 rounded-xl hover:from-green-600 hover:to-green-700 transition-all duration-300 font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105"
                aria-label="Save body map selection"
              >
                💾 Save Selection
              </button>
              <button
                onClick={handleClear}
                className="w-full bg-gradient-to-r from-gray-400 to-gray-500 text-white py-4 px-6 rounded-xl hover:from-gray-500 hover:to-gray-600 transition-all duration-300 font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105"
                aria-label="Clear all selections"
              >
                🗑️ Clear All
              </button>
            </div>
          </div>
        </div>

        {/* Custom CSS for enhanced slider */}
        <style jsx>{`
          .slider::-webkit-slider-thumb {
            appearance: none;
            height: 24px;
            width: 24px;
            border-radius: 50%;
            background: #3B82F6;
            cursor: pointer;
            border: 3px solid white;
            box-shadow: 0 2px 6px rgba(0,0,0,0.2);
            transition: all 0.2s ease;
          }
          
          .slider::-webkit-slider-thumb:hover {
            transform: scale(1.2);
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
          }
          
          .slider::-moz-range-thumb {
            height: 24px;
            width: 24px;
            border-radius: 50%;
            background: #3B82F6;
            cursor: pointer;
            border: 3px solid white;
            box-shadow: 0 2px 6px rgba(0,0,0,0.2);
          }
        `}</style>
      </div>
    </div>
  );
};

export default BodyMapModal; 