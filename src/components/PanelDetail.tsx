import React from 'react';
import { Zap, Thermometer, Activity, Calendar, TrendingUp, AlertTriangle } from 'lucide-react';
import type { SolarPanel } from '../types';

interface PanelDetailProps {
  panel: SolarPanel;
}

export const PanelDetail: React.FC<PanelDetailProps> = ({ panel }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100';
      case 'warning': return 'text-yellow-600 bg-yellow-100';
      case 'fault': return 'text-red-600 bg-red-100';
      case 'maintenance': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getEfficiencyColor = (efficiency: number) => {
    if (efficiency >= 90) return 'text-green-600';
    if (efficiency >= 80) return 'text-yellow-600';
    return 'text-red-600';
  };

  const daysSinceInstall = Math.floor(
    (new Date().getTime() - panel.installedDate.getTime()) / (1000 * 60 * 60 * 24)
  );

  const daysSinceMaintenance = Math.floor(
    (new Date().getTime() - panel.lastMaintenance.getTime()) / (1000 * 60 * 60 * 24)
  );

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">{panel.name}</h3>
        <div className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(panel.status)}`}>
          {panel.status.charAt(0).toUpperCase() + panel.status.slice(1)}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-3 bg-blue-50 rounded-lg">
          <div className="flex items-center space-x-2 mb-1">
            <Zap className="h-4 w-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-900">Power Output</span>
          </div>
          <p className="text-lg font-bold text-blue-900">{panel.powerOutput.toFixed(0)}W</p>
        </div>

        <div className="p-3 bg-orange-50 rounded-lg">
          <div className="flex items-center space-x-2 mb-1">
            <Activity className="h-4 w-4 text-orange-600" />
            <span className="text-sm font-medium text-orange-900">Efficiency</span>
          </div>
          <p className={`text-lg font-bold ${getEfficiencyColor(panel.efficiency)}`}>
            {panel.efficiency.toFixed(1)}%
          </p>
        </div>

        <div className="p-3 bg-red-50 rounded-lg">
          <div className="flex items-center space-x-2 mb-1">
            <Thermometer className="h-4 w-4 text-red-600" />
            <span className="text-sm font-medium text-red-900">Temperature</span>
          </div>
          <p className="text-lg font-bold text-red-900">{panel.temperature.toFixed(1)}°C</p>
        </div>

        <div className="p-3 bg-purple-50 rounded-lg">
          <div className="flex items-center space-x-2 mb-1">
            <Zap className="h-4 w-4 text-purple-600" />
            <span className="text-sm font-medium text-purple-900">Voltage</span>
          </div>
          <p className="text-lg font-bold text-purple-900">{panel.voltage.toFixed(1)}V</p>
        </div>
      </div>

      {/* Detailed Information */}
      <div className="space-y-4">
        <div>
          <h4 className="font-semibold text-gray-900 mb-2">Electrical Parameters</h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Current:</span>
              <span className="font-medium">{panel.current.toFixed(2)} A</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Voltage:</span>
              <span className="font-medium">{panel.voltage.toFixed(2)} V</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Power:</span>
              <span className="font-medium">{panel.powerOutput.toFixed(0)} W</span>
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-gray-900 mb-2">Performance</h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Current Efficiency:</span>
              <span className={`font-medium ${getEfficiencyColor(panel.efficiency)}`}>
                {panel.efficiency.toFixed(1)}%
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Operating Temperature:</span>
              <span className="font-medium">{panel.temperature.toFixed(1)}°C</span>
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-gray-900 mb-2">Maintenance History</h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Installed:</span>
              <span className="font-medium">
                {panel.installedDate.toLocaleDateString()} ({daysSinceInstall} days ago)
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Last Maintenance:</span>
              <span className="font-medium">
                {panel.lastMaintenance.toLocaleDateString()} ({daysSinceMaintenance} days ago)
              </span>
            </div>
          </div>
        </div>

        {/* Position Information */}
        <div>
          <h4 className="font-semibold text-gray-900 mb-2">Location</h4>
          <div className="text-sm text-gray-600">
            Row {panel.position.y + 1}, Column {panel.position.x + 1}
          </div>
        </div>

        {/* Status Alerts */}
        {panel.status !== 'active' && (
          <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-4 w-4 text-yellow-600" />
              <span className="text-sm font-medium text-yellow-800">Attention Required</span>
            </div>
            <p className="text-sm text-yellow-700 mt-1">
              {panel.status === 'warning' && 'Performance below optimal levels. Consider inspection.'}
              {panel.status === 'fault' && 'Panel malfunction detected. Immediate attention required.'}
              {panel.status === 'maintenance' && 'Scheduled for maintenance.'}
            </p>
          </div>
        )}

        <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors mt-4">
          Schedule Maintenance
        </button>
      </div>
    </div>
  );
};