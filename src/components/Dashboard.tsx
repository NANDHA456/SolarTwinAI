import React from 'react';
import { Zap, TrendingUp, AlertTriangle, CheckCircle, Activity, DollarSign } from 'lucide-react';

interface DashboardProps {
  totalPower: number;
  averageEfficiency: number;
  faultyPanels: number;
  warningPanels: number;
  totalPanels: number;
}

export const Dashboard: React.FC<DashboardProps> = ({
  totalPower,
  averageEfficiency,
  faultyPanels,
  warningPanels,
  totalPanels
}) => {
  const activePanels = totalPanels - faultyPanels - warningPanels;
  const dailyEnergyProduction = (totalPower * 8) / 1000; // Assuming 8 hours of peak production
  const estimatedRevenue = dailyEnergyProduction * 0.12; // $0.12 per kWh

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {/* Total Power Output */}
      <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-green-100 text-sm font-medium">Total Power Output</p>
            <p className="text-3xl font-bold">{(totalPower / 1000).toFixed(1)}</p>
            <p className="text-green-100 text-sm">kW</p>
          </div>
          <div className="p-3 bg-green-400 rounded-lg">
            <Zap className="h-8 w-8" />
          </div>
        </div>
        <div className="mt-4 flex items-center">
          <TrendingUp className="h-4 w-4 mr-1" />
          <span className="text-green-100 text-sm">+5.2% from yesterday</span>
        </div>
      </div>

      {/* Average Efficiency */}
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-blue-100 text-sm font-medium">Average Efficiency</p>
            <p className="text-3xl font-bold">{averageEfficiency.toFixed(1)}</p>
            <p className="text-blue-100 text-sm">%</p>
          </div>
          <div className="p-3 bg-blue-400 rounded-lg">
            <Activity className="h-8 w-8" />
          </div>
        </div>
        <div className="mt-4 flex items-center">
          <TrendingUp className="h-4 w-4 mr-1" />
          <span className="text-blue-100 text-sm">Optimal performance</span>
        </div>
      </div>

      {/* Panel Status */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <p className="text-gray-600 text-sm font-medium">Panel Status</p>
          <CheckCircle className="h-8 w-8 text-green-500" />
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Active</span>
            <span className="text-sm font-semibold text-green-600">{activePanels}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Warning</span>
            <span className="text-sm font-semibold text-yellow-600">{warningPanels}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Fault</span>
            <span className="text-sm font-semibold text-red-600">{faultyPanels}</span>
          </div>
        </div>
      </div>

      {/* Revenue Estimation */}
      <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-orange-100 text-sm font-medium">Daily Revenue</p>
            <p className="text-3xl font-bold">${estimatedRevenue.toFixed(0)}</p>
            <p className="text-orange-100 text-sm">{dailyEnergyProduction.toFixed(1)} kWh</p>
          </div>
          <div className="p-3 bg-orange-400 rounded-lg">
            <DollarSign className="h-8 w-8" />
          </div>
        </div>
        <div className="mt-4 flex items-center">
          <TrendingUp className="h-4 w-4 mr-1" />
          <span className="text-orange-100 text-sm">+3.8% efficiency gain</span>
        </div>
      </div>

      {/* AI Insights Panel */}
      <div className="md:col-span-2 lg:col-span-4 bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">AI-Powered Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-sm font-medium text-blue-900">Predictive Analysis</span>
            </div>
            <p className="text-sm text-blue-700">
              3 panels showing early signs of degradation. Recommend inspection within 7 days.
            </p>
          </div>
          <div className="bg-green-50 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm font-medium text-green-900">Optimization</span>
            </div>
            <p className="text-sm text-green-700">
              Weather forecast suggests 15% increase in output tomorrow. Optimal cleaning window: 6-8 AM.
            </p>
          </div>
          <div className="bg-yellow-50 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <span className="text-sm font-medium text-yellow-900">Maintenance Alert</span>
            </div>
            <p className="text-sm text-yellow-700">
              Panel row 7-9 due for preventive maintenance. Schedule before efficiency drops below 90%.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};