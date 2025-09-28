import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { SolarPanelGrid } from './components/SolarPanelGrid';
import { FaultDetection } from './components/FaultDetection';
import { MaintenancePanel } from './components/MaintenancePanel';
import { LiveDataPanel } from './components/LiveDataPanel';
import { PanelDetail } from './components/PanelDetail';
import { generateSensorData, generateFaultData, generateMaintenanceData } from './utils/dataGeneration';
import type { SolarPanel, FaultData, MaintenanceData } from './types';

function App() {
  const [activeTab, setActiveTab] = useState<'overview' | 'panels' | 'faults' | 'maintenance'>('overview');
  const [selectedPanel, setSelectedPanel] = useState<SolarPanel | null>(null);
  const [solarPanels, setSolarPanels] = useState<SolarPanel[]>([]);
  const [faultData, setFaultData] = useState<FaultData[]>([]);
  const [maintenanceData, setMaintenanceData] = useState<MaintenanceData[]>([]);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  // Initialize solar panels
  useEffect(() => {
    const initialPanels: SolarPanel[] = [];
    for (let i = 1; i <= 120; i++) {
      initialPanels.push({
        id: `panel-${i}`,
        name: `Solar Panel ${i}`,
        position: { x: (i % 12), y: Math.floor((i - 1) / 12) },
        status: Math.random() > 0.9 ? 'fault' : Math.random() > 0.8 ? 'warning' : 'active',
        efficiency: 85 + Math.random() * 15,
        temperature: 45 + Math.random() * 20,
        voltage: 24 + Math.random() * 4,
        current: 8 + Math.random() * 3,
        powerOutput: 190 + Math.random() * 60,
        lastMaintenance: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000),
        installedDate: new Date(Date.now() - Math.random() * 2 * 365 * 24 * 60 * 60 * 1000)
      });
    }
    setSolarPanels(initialPanels);
    setFaultData(generateFaultData());
    setMaintenanceData(generateMaintenanceData());
  }, []);

  // Update sensor data every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setSolarPanels(prev => prev.map(panel => ({
        ...panel,
        ...generateSensorData()
      })));
      setLastUpdate(new Date());
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const totalPower = solarPanels.reduce((sum, panel) => sum + panel.powerOutput, 0);
  const averageEfficiency = solarPanels.reduce((sum, panel) => sum + panel.efficiency, 0) / solarPanels.length;
  const faultyPanels = solarPanels.filter(panel => panel.status === 'fault').length;
  const warningPanels = solarPanels.filter(panel => panel.status === 'warning').length;

  const handlePanelSelect = (panel: SolarPanel) => {
    setSelectedPanel(panel);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        totalPower={totalPower}
        faultyPanels={faultyPanels}
        lastUpdate={lastUpdate}
      />
      
      <main className="max-w-7xl mx-auto px-4 py-6">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <Dashboard 
              totalPower={totalPower}
              averageEfficiency={averageEfficiency}
              faultyPanels={faultyPanels}
              warningPanels={warningPanels}
              totalPanels={solarPanels.length}
            />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <SolarPanelGrid 
                  panels={solarPanels} 
                  onPanelSelect={handlePanelSelect}
                />
              </div>
              <div>
                <LiveDataPanel panels={solarPanels} />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'panels' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <SolarPanelGrid 
                panels={solarPanels} 
                onPanelSelect={handlePanelSelect}
                detailed={true}
              />
            </div>
            <div>
              {selectedPanel ? (
                <PanelDetail panel={selectedPanel} />
              ) : (
                <div className="bg-white rounded-lg shadow p-6">
                  <p className="text-gray-500 text-center">Select a panel to view details</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'faults' && (
          <FaultDetection faultData={faultData} panels={solarPanels} />
        )}

        {activeTab === 'maintenance' && (
          <MaintenancePanel 
            maintenanceData={maintenanceData} 
            panels={solarPanels}
          />
        )}
      </main>
    </div>
  );
}

export default App;