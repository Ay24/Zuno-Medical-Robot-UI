import React, { useState, useEffect } from 'react';

const Vitals = () => {
  const [vitals, setVitals] = useState([
    {
      id: 1,
      name: 'Temperature',
      value: '98.4',
      unit: '°F',
      icon: '🌡️',
      status: 'normal',
      lastUpdated: '5 mins ago',
      normalRange: '97.0-99.0',
      color: 'green'
    },
    {
      id: 2,
      name: 'Heart Rate',
      value: '78',
      unit: 'BPM',
      icon: '❤️',
      status: 'normal',
      lastUpdated: '3 mins ago',
      normalRange: '60-100',
      color: 'green'
    },
    {
      id: 3,
      name: 'SpO₂',
      value: '96',
      unit: '%',
      icon: '🫁',
      status: 'normal',
      lastUpdated: '2 mins ago',
      normalRange: '95-100',
      color: 'green'
    },
    {
      id: 4,
      name: 'Blood Glucose',
      value: '102',
      unit: 'mg/dL',
      icon: '🩸',
      status: 'normal',
      lastUpdated: '1 min ago',
      normalRange: '70-140',
      color: 'green'
    },
    {
      id: 5,
      name: 'Height',
      value: '172',
      unit: 'cm',
      icon: '📏',
      status: 'normal',
      lastUpdated: '10 mins ago',
      normalRange: '150-200',
      color: 'green'
    },
    {
      id: 6,
      name: 'Weight',
      value: '68',
      unit: 'kg',
      icon: '⚖️',
      status: 'normal',
      lastUpdated: '10 mins ago',
      normalRange: '45-120',
      color: 'green'
    }
  ]);

  const [isRefreshing, setIsRefreshing] = useState(false);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setVitals(prevVitals => 
        prevVitals.map(vital => ({
          ...vital,
          lastUpdated: vital.lastUpdated === 'Just now' ? '1 min ago' : 
                      vital.lastUpdated === '1 min ago' ? '2 mins ago' :
                      vital.lastUpdated === '2 mins ago' ? '3 mins ago' :
                      vital.lastUpdated === '3 mins ago' ? '4 mins ago' :
                      vital.lastUpdated === '4 mins ago' ? '5 mins ago' : vital.lastUpdated
        }))
      );
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  const refreshVitals = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setVitals(prevVitals => 
        prevVitals.map(vital => ({
          ...vital,
          lastUpdated: 'Just now'
        }))
      );
      setIsRefreshing(false);
    }, 2000);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'normal':
        return 'vital-normal';
      case 'warning':
        return 'vital-warning';
      case 'critical':
        return 'vital-critical';
      default:
        return 'vital-normal';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'normal':
        return 'Normal';
      case 'warning':
        return 'Warning';
      case 'critical':
        return 'Critical';
      default:
        return 'Normal';
    }
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-text">Vitals Dashboard</h2>
        <button
          onClick={refreshVitals}
          disabled={isRefreshing}
          className="btn-secondary text-sm flex items-center space-x-2"
        >
          {isRefreshing ? (
            <>
              <div className="w-4 h-4 border-2 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
              <span>Refreshing...</span>
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <span>Refresh</span>
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {vitals.map((vital) => (
          <div
            key={vital.id}
            className={`vital-card ${getStatusColor(vital.status)} group hover:shadow-xl transition-all duration-300`}
          >
            {/* Vital Header */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <span className="text-2xl">{vital.icon}</span>
                <h3 className="font-semibold text-text">{vital.name}</h3>
              </div>
              <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                vital.status === 'normal' ? 'bg-green-100 text-green-700' :
                vital.status === 'warning' ? 'bg-yellow-100 text-yellow-700' :
                'bg-red-100 text-red-700'
              }`}>
                {getStatusText(vital.status)}
              </div>
            </div>

            {/* Vital Value */}
            <div className="mb-3">
              <div className="flex items-baseline space-x-1">
                <span className="text-3xl font-bold text-text">{vital.value}</span>
                <span className="text-lg text-gray-600">{vital.unit}</span>
              </div>
              <div className="text-xs text-gray-500 mt-1">
                Normal: {vital.normalRange}
              </div>
            </div>

            {/* Last Updated */}
            <div className="flex items-center justify-between">
              <div className="text-xs text-gray-500">
                Updated {vital.lastUpdated}
              </div>
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            </div>

            {/* Hover Effect Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 to-accent-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
          </div>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div className="bg-green-50 rounded-xl p-3">
            <div className="text-2xl font-bold text-green-600">6</div>
            <div className="text-sm text-green-700">Normal Vitals</div>
          </div>
          <div className="bg-blue-50 rounded-xl p-3">
            <div className="text-2xl font-bold text-blue-600">Real-time</div>
            <div className="text-sm text-blue-700">Monitoring</div>
          </div>
          <div className="bg-purple-50 rounded-xl p-3">
            <div className="text-2xl font-bold text-purple-600">98%</div>
            <div className="text-sm text-purple-700">Accuracy</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Vitals; 