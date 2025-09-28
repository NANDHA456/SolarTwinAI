import React from 'react';
import { AlertTriangle, CheckCircle, AlertCircle } from 'lucide-react';
import type { SolarPanel } from '../types';

interface SolarPanelGridProps {
  panels: SolarPanel[];
  onPanelSelect: (panel: SolarPanel) => void;
  detailed?: boolean;
}

export const SolarPanelGrid: React.FC<SolarPanelGridProps> = ({ 
  panels, 
  onPanelSelect, 
  detailed = false 
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-500 hover:bg-green-600';
      case 'warning':
        return 'bg-yellow-500 hover:bg-yellow-600';
      case 'fault':
        return 'bg-red-500 hover:bg-red-600';
      case 'maintenance':
        return 'bg-gray-500 hover:bg-gray-600';
      default:
        return 'bg-gray-300 hover:bg-gray-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="h-3 w-3 text-white" />;
      case 'warning':
        return <AlertCircle className="h-3 w-3 text-white" />;
      case 'fault':
        return <AlertTriangle className="h-3 w-3 text-white" />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">
          Solar Panel Digital Twin - Real-time Status
        </h3>
        <div className="flex items-center space-x-4 text-sm">
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span>Active</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <span>Warning</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span>Fault</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-2">
        {panels.map((panel) => (
          <div
            key={panel.id}
            onClick={() => onPanelSelect(panel)}
            className={`
              relative aspect-square rounded-lg cursor-pointer transition-all duration-200 
              ${getStatusColor(panel.status)} 
              transform hover:scale-105 hover:shadow-lg
              ${detailed ? 'p-1' : ''}
            `}
            title={`${panel.name} - ${panel.status} - ${panel.powerOutput.toFixed(0)}W - ${panel.efficiency.toFixed(1)}%`}
          >
            <div className="absolute inset-1 flex items-center justify-center">
              {getStatusIcon(panel.status)}
            </div>
            {detailed && (
              <div className="absolute -bottom-6 left-0 text-xs text-gray-600 whitespace-nowrap">
                {panel.powerOutput.toFixed(0)}W
              </div>
            )}
            
            {/* Power output visualization */}
            <div 
              className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-30 rounded-b-lg"
              style={{ height: `${(panel.efficiency / 100) * 100}%` }}
            />
          </div>
        ))}
      </div>

      {/* Digital Twin Status */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-blue-900">Digital Twin Status: Live</span>
          </div>
          <span className="text-xs text-blue-700">
            Next sync: {new Date(Date.now() + 30000).toLocaleTimeString()}
          </span>
        </div>
        <p className="text-sm text-blue-700 mt-2">
          Real-time digital replica updating every 30 seconds with live sensor data from IoT devices.
        </p>
      </div>
    </div>
  );
};