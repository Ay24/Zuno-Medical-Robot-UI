import React from 'react';

const NavigationTabs = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'vitals', label: 'Vitals', icon: '📊' },
    { id: 'reports', label: 'Reports', icon: '📄' },
    { id: 'token', label: 'Token', icon: '🎟️' },
    { id: 'commands', label: 'Commands', icon: '🎙️' }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border shadow-lg z-30">
      <div className="flex items-center justify-around px-2 py-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`nav-tab ${
              activeTab === tab.id ? 'nav-tab-active' : 'nav-tab-inactive'
            }`}
          >
            <span className="text-xl mb-1">{tab.icon}</span>
            <span className="text-xs font-medium">{tab.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default NavigationTabs; 