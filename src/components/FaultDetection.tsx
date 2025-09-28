import React, { useState } from 'react';
import { Eye, Zap, Thermometer, AlertTriangle, Brain, Camera } from 'lucide-react';
import type { FaultData, SolarPanel } from '../types';

interface FaultDetectionProps {
  faultData: FaultData[];
  panels: SolarPanel[];
}

export const FaultDetection: React.FC<FaultDetectionProps> = ({ faultData, panels }) => {
  const [selectedFault, setSelectedFault] = useState<FaultData | null>(null);
  const [aiModel, setAiModel] = useState('advanced');

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'high': return 'text-orange-600 bg-orange-100';
      case 'critical': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getFaultIcon = (type: string) => {
    switch (type) {
      case 'micro-crack': return <Eye className="h-4 w-4" />;
      case 'hot-spot': return <Thermometer className="h-4 w-4" />;
      case 'diode-failure': return <Zap className="h-4 w-4" />;
      default: return <AlertTriangle className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* AI Model Status */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl shadow-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Brain className="h-8 w-8" />
            <div>
              <h2 className="text-2xl font-bold">GenAI Fault Detection Engine</h2>
              <p className="text-purple-100">Multi-modal AI fusion with {'>'}95% accuracy</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold">97.3%</p>
            <p className="text-purple-100">Prediction Accuracy</p>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white bg-opacity-20 rounded-lg p-4">
            <div className="flex items-center space-x-2">
              <Camera className="h-5 w-5" />
              <span className="font-semibold">Computer Vision</span>
            </div>
            <p className="text-sm text-purple-100 mt-1">Thermal imaging + drone photos analysis</p>
          </div>
          <div className="bg-white bg-opacity-20 rounded-lg p-4">
            <div className="flex items-center space-x-2">
              <Zap className="h-5 w-5" />
              <span className="font-semibold">Electrical Analysis</span>
            </div>
            <p className="text-sm text-purple-100 mt-1">Real-time electrical signature monitoring</p>
          </div>
          <div className="bg-white bg-opacity-20 rounded-lg p-4">
            <div className="flex items-center space-x-2">
              <Brain className="h-5 w-5" />
              <span className="font-semibold">Synthetic Data</span>
            </div>
            <p className="text-sm text-purple-100 mt-1">10,000+ synthetic fault scenarios</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Fault Detection List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Detected Faults & Anomalies</h3>
              <select 
                value={aiModel} 
                onChange={(e) => setAiModel(e.target.value)}
                className="text-sm border border-gray-300 rounded-md px-3 py-1"
              >
                <option value="basic">Basic Detection</option>
                <option value="advanced">Advanced AI Model</option>
                <option value="predictive">Predictive Model</option>
              </select>
            </div>

            <div className="space-y-3">
              {faultData.map((fault) => (
                <div
                  key={fault.id}
                  onClick={() => setSelectedFault(fault)}
                  className="p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${getSeverityColor(fault.severity)}`}>
                        {getFaultIcon(fault.type)}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">
                          {fault.type.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                        </h4>
                        <p className="text-sm text-gray-600">Panel {fault.panelId}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(fault.severity)}`}>
                        {fault.severity}
                      </div>
                      <p className="text-sm text-gray-500 mt-1">{fault.confidence}% confidence</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">{fault.description}</p>
                  <div className="flex items-center justify-between mt-3 text-xs text-gray-500">
                    <span>Detected: {fault.detectedAt.toLocaleDateString()}</span>
                    <span>Est. Cost: ${fault.estimatedCost}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Fault Detail Panel */}
        <div>
          {selectedFault ? (
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Fault Analysis</h3>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-900">Fault Type</h4>
                  <p className="text-sm text-gray-600">
                    {selectedFault.type.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </p>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900">AI Confidence</h4>
                  <div className="mt-2">
                    <div className="bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${selectedFault.confidence}%` }}
                      />
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{selectedFault.confidence}% confident</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900">Description</h4>
                  <p className="text-sm text-gray-600">{selectedFault.description}</p>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900">Impact Assessment</h4>
                  <div className="mt-2 space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Estimated Cost:</span>
                      <span className="font-medium">${selectedFault.estimatedCost}</span>
                    </div>
                    {selectedFault.predictedFailureDate && (
                      <div className="flex justify-between">
                        <span>Predicted Failure:</span>
                        <span className="font-medium text-red-600">
                          {selectedFault.predictedFailureDate.toLocaleDateString()}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                  Schedule Maintenance
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-lg p-6">
              <p className="text-gray-500 text-center">Select a fault to view detailed analysis</p>
            </div>
          )}

          {/* AI Model Performance */}
          <div className="mt-6 bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Model Performance</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span>Accuracy:</span>
                <span className="font-medium text-green-600">97.3%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>False Positives:</span>
                <span className="font-medium">2.1%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Training Data:</span>
                <span className="font-medium">1.2M samples</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Last Updated:</span>
                <span className="font-medium">2 hours ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};