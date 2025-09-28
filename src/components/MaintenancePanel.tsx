import React, { useState } from 'react';
import { Calendar, Clock, DollarSign, Wrench, TrendingUp, AlertCircle } from 'lucide-react';
import type { MaintenanceData, SolarPanel } from '../types';

interface MaintenancePanelProps {
  maintenanceData: MaintenanceData[];
  panels: SolarPanel[];
}

export const MaintenancePanel: React.FC<MaintenancePanelProps> = ({ maintenanceData, panels }) => {
  const [selectedMaintenance, setSelectedMaintenance] = useState<MaintenanceData | null>(null);
  const [viewMode, setViewMode] = useState<'schedule' | 'optimization'>('schedule');

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'low': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'high': return 'text-orange-600 bg-orange-100';
      case 'urgent': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100';
      case 'in-progress': return 'text-blue-600 bg-blue-100';
      case 'scheduled': return 'text-gray-600 bg-gray-100';
      case 'overdue': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const totalMaintenanceCost = maintenanceData.reduce((sum, item) => sum + item.cost, 0);
  const urgentTasks = maintenanceData.filter(item => item.priority === 'urgent').length;
  const completedTasks = maintenanceData.filter(item => item.status === 'completed').length;

  return (
    <div className="space-y-6">
      {/* Maintenance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-medium">Total Tasks</p>
              <p className="text-3xl font-bold">{maintenanceData.length}</p>
            </div>
            <Wrench className="h-8 w-8 text-blue-200" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-100 text-sm font-medium">Urgent Tasks</p>
              <p className="text-3xl font-bold">{urgentTasks}</p>
            </div>
            <AlertCircle className="h-8 w-8 text-red-200" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm font-medium">Completed</p>
              <p className="text-3xl font-bold">{completedTasks}</p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-200" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm font-medium">Total Cost</p>
              <p className="text-3xl font-bold">${totalMaintenanceCost.toLocaleString()}</p>
            </div>
            <DollarSign className="h-8 w-8 text-orange-200" />
          </div>
        </div>
      </div>

      {/* View Toggle */}
      <div className="flex space-x-1 bg-gray-100 rounded-lg p-1 w-fit">
        <button
          onClick={() => setViewMode('schedule')}
          className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
            viewMode === 'schedule' 
              ? 'bg-white text-gray-900 shadow' 
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Maintenance Schedule
        </button>
        <button
          onClick={() => setViewMode('optimization')}
          className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
            viewMode === 'optimization' 
              ? 'bg-white text-gray-900 shadow' 
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          AI Optimization
        </button>
      </div>

      {viewMode === 'schedule' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Maintenance Tasks */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Maintenance Tasks</h3>
              <div className="space-y-4">
                {maintenanceData.map((task) => (
                  <div
                    key={task.id}
                    onClick={() => setSelectedMaintenance(task)}
                    className="p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
                          {task.priority}
                        </div>
                        <h4 className="font-semibold text-gray-900">Panel {task.panelId}</h4>
                      </div>
                      <div className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
                        {task.status}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{task.description}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4" />
                          <span>{task.scheduledDate.toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>{task.estimatedDuration}h</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1">
                        <DollarSign className="h-4 w-4" />
                        <span>${task.cost}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Task Detail */}
          <div>
            {selectedMaintenance ? (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Task Details</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-900">Panel ID</h4>
                    <p className="text-sm text-gray-600">{selectedMaintenance.panelId}</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Type</h4>
                    <p className="text-sm text-gray-600 capitalize">{selectedMaintenance.type}</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Description</h4>
                    <p className="text-sm text-gray-600">{selectedMaintenance.description}</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Schedule</h4>
                    <p className="text-sm text-gray-600">
                      {selectedMaintenance.scheduledDate.toLocaleDateString()} 
                      ({selectedMaintenance.estimatedDuration} hours)
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Cost</h4>
                    <p className="text-sm text-gray-600">${selectedMaintenance.cost}</p>
                  </div>
                  <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                    Update Task
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <p className="text-gray-500 text-center">Select a task to view details</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">AI-Powered Maintenance Optimization</h3>
          
          {/* What-if Scenarios */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-blue-50 rounded-lg p-6">
              <h4 className="font-semibold text-blue-900 mb-3">Scenario: Immediate Repairs</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Total Cost:</span>
                  <span className="font-medium">$24,500</span>
                </div>
                <div className="flex justify-between">
                  <span>Downtime:</span>
                  <span className="font-medium">8 hours</span>
                </div>
                <div className="flex justify-between">
                  <span>Energy Loss:</span>
                  <span className="font-medium text-red-600">-420 kWh</span>
                </div>
              </div>
            </div>

            <div className="bg-green-50 rounded-lg p-6">
              <h4 className="font-semibold text-green-900 mb-3">Scenario: Optimized Schedule</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Total Cost:</span>
                  <span className="font-medium">$18,200</span>
                </div>
                <div className="flex justify-between">
                  <span>Downtime:</span>
                  <span className="font-medium">4 hours</span>
                </div>
                <div className="flex justify-between">
                  <span>Energy Loss:</span>
                  <span className="font-medium text-green-600">-180 kWh</span>
                </div>
              </div>
            </div>
          </div>

          {/* Optimization Recommendations */}
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-6">
            <h4 className="font-semibold text-gray-900 mb-4">AI Recommendations</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <div>
                  <p className="font-medium text-gray-900">Batch Similar Repairs</p>
                  <p className="text-sm text-gray-600">
                    Group maintenance tasks by location and type to reduce setup time and costs by 26%.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <div>
                  <p className="font-medium text-gray-900">Weather-Optimized Timing</p>
                  <p className="text-sm text-gray-600">
                    Schedule outdoor maintenance during low-production periods (early morning, cloudy days).
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                <div>
                  <p className="font-medium text-gray-900">Predictive Part Ordering</p>
                  <p className="text-sm text-gray-600">
                    Pre-order components based on failure predictions to reduce lead times by 40%.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};