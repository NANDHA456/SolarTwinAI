import React from 'react';
import { Sun, Zap, AlertTriangle, Settings, Activity } from 'lucide-react';

interface HeaderProps {
  activeTab: 'overview' | 'panels' | 'faults' | 'maintenance';
  setActiveTab: (tab: 'overview' | 'panels' | 'faults' | 'maintenance') => void;
  totalPower: number;
  faultyPanels: number;
  lastUpdate: Date;
}

export const Header: React.FC<HeaderProps> = ({ 
  activeTab, 
  setActiveTab, 
  totalPower, 
  faultyPanels,
  lastUpdate 
}) => {
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour12: false, 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <header className="bg-white shadow-lg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Title */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <Sun className="h-8 w-8 text-orange-500" />
              <span className="text-2xl font-bold text-gray-900">SolarTwin AI</span>
            </div>
            <div className="hidden md:flex items-center space-x-4 ml-8">
              <div className="flex items-center space-x-1 text-sm text-gray-600">
                <Activity className="h-4 w-4 text-green-500" />
                <span>Live</span>
              </div>
              <div className="text-sm text-gray-500">
                Last Update: {formatTime(lastUpdate)}
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-1">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                activeTab === 'overview'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('panels')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                activeTab === 'panels'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              Solar Panels
            </button>
            <button
              onClick={() => setActiveTab('faults')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                activeTab === 'faults'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              AI Fault Detection
            </button>
            <button
              onClick={() => setActiveTab('maintenance')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                activeTab === 'maintenance'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              Maintenance
            </button>
          </nav>

          {/* Status Indicators */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm">
              <Zap className="h-4 w-4 text-green-500" />
              <span className="font-semibold text-gray-900">
                {(totalPower / 1000).toFixed(1)}kW
              </span>
            </div>
            {faultyPanels > 0 && (
              <div className="flex items-center space-x-1 text-sm text-red-600">
                <AlertTriangle className="h-4 w-4" />
                <span>{faultyPanels} Faults</span>
              </div>
            )}
            <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md">
              <Settings className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};