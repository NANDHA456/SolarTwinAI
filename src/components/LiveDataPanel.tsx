import React, { useState, useEffect } from 'react';
import { Activity, Thermometer, Zap, Sun, Wind, Droplets } from 'lucide-react';
import type { SolarPanel, WeatherData } from '../types';

interface LiveDataPanelProps {
  panels: SolarPanel[];
}

export const LiveDataPanel: React.FC<LiveDataPanelProps> = ({ panels }) => {
  const [weatherData, setWeatherData] = useState<WeatherData>({
    temperature: 28,
    humidity: 65,
    windSpeed: 12,
    solarIrradiance: 850,
    cloudCover: 25,
    timestamp: new Date()
  });

  const [sensorData, setSensorData] = useState({
    totalVoltage: 0,
    totalCurrent: 0,
    avgTemperature: 0,
    peakPower: 0
  });

  useEffect(() => {
    if (panels.length > 0) {
      const totalVoltage = panels.reduce((sum, panel) => sum + panel.voltage, 0);
      const totalCurrent = panels.reduce((sum, panel) => sum + panel.current, 0);
      const avgTemperature = panels.reduce((sum, panel) => sum + panel.temperature, 0) / panels.length;
      const peakPower = Math.max(...panels.map(panel => panel.powerOutput));

      setSensorData({
        totalVoltage,
        totalCurrent,
        avgTemperature,
        peakPower
      });
    }
  }, [panels]);

  // Simulate weather updates
  useEffect(() => {
    const interval = setInterval(() => {
      setWeatherData(prev => ({
        ...prev,
        temperature: 25 + Math.random() * 10,
        humidity: 60 + Math.random() * 20,
        windSpeed: 8 + Math.random() * 10,
        solarIrradiance: 750 + Math.random() * 200,
        cloudCover: Math.random() * 40,
        timestamp: new Date()
      }));
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      {/* Live Sensor Data */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Live Sensor Data</h3>
          <div className="flex items-center space-x-1 text-green-600">
            <Activity className="h-4 w-4" />
            <span className="text-sm font-medium">Live</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
            <div className="flex items-center space-x-2">
              <Zap className="h-5 w-5 text-blue-600" />
              <span className="font-medium text-blue-900">Total Voltage</span>
            </div>
            <span className="text-lg font-bold text-blue-900">
              {sensorData.totalVoltage.toFixed(1)}V
            </span>
          </div>

          <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
            <div className="flex items-center space-x-2">
              <Activity className="h-5 w-5 text-green-600" />
              <span className="font-medium text-green-900">Total Current</span>
            </div>
            <span className="text-lg font-bold text-green-900">
              {sensorData.totalCurrent.toFixed(1)}A
            </span>
          </div>

          <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
            <div className="flex items-center space-x-2">
              <Thermometer className="h-5 w-5 text-orange-600" />
              <span className="font-medium text-orange-900">Avg Temperature</span>
            </div>
            <span className="text-lg font-bold text-orange-900">
              {sensorData.avgTemperature.toFixed(1)}°C
            </span>
          </div>

          <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
            <div className="flex items-center space-x-2">
              <Zap className="h-5 w-5 text-purple-600" />
              <span className="font-medium text-purple-900">Peak Power</span>
            </div>
            <span className="text-lg font-bold text-purple-900">
              {sensorData.peakPower.toFixed(0)}W
            </span>
          </div>
        </div>
      </div>

      {/* Environmental Data */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Environmental Conditions</h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Sun className="h-5 w-5 text-yellow-500" />
              <span className="font-medium">Solar Irradiance</span>
            </div>
            <span className="font-bold">{weatherData.solarIrradiance.toFixed(0)} W/m²</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Thermometer className="h-5 w-5 text-red-500" />
              <span className="font-medium">Ambient Temperature</span>
            </div>
            <span className="font-bold">{weatherData.temperature.toFixed(1)}°C</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Droplets className="h-5 w-5 text-blue-500" />
              <span className="font-medium">Humidity</span>
            </div>
            <span className="font-bold">{weatherData.humidity.toFixed(0)}%</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Wind className="h-5 w-5 text-gray-500" />
              <span className="font-medium">Wind Speed</span>
            </div>
            <span className="font-bold">{weatherData.windSpeed.toFixed(1)} km/h</span>
          </div>
        </div>

        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-600">Last Updated:</span>
            <span className="font-medium">{weatherData.timestamp.toLocaleTimeString()}</span>
          </div>
        </div>
      </div>

      {/* IoT Connection Status */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">IoT Device Status</h3>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Raspberry Pi Hub</span>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm text-green-600">Connected</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Thermal Cameras (4)</span>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm text-green-600">Active</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Weather Station</span>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm text-green-600">Online</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Voltage Sensors (120)</span>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <span className="text-sm text-yellow-600">118 Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};