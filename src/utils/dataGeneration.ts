import type { SolarPanel, FaultData, MaintenanceData } from '../types';

export const generateSensorData = () => {
  return {
    voltage: 24 + Math.random() * 4,
    current: 8 + Math.random() * 3,
    temperature: 45 + Math.random() * 20,
    powerOutput: 190 + Math.random() * 60,
    efficiency: 85 + Math.random() * 15
  };
};

export const generateFaultData = (): FaultData[] => {
  const faultTypes = ['micro-crack', 'hot-spot', 'diode-failure', 'inverter-degradation', 'soiling', 'shading'] as const;
  const severityLevels = ['low', 'medium', 'high', 'critical'] as const;
  
  const faults: FaultData[] = [];
  
  for (let i = 0; i < 15; i++) {
    const faultType = faultTypes[Math.floor(Math.random() * faultTypes.length)];
    const severity = severityLevels[Math.floor(Math.random() * severityLevels.length)];
    
    faults.push({
      id: `fault-${i + 1}`,
      panelId: `panel-${Math.floor(Math.random() * 120) + 1}`,
      type: faultType,
      severity,
      detectedAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
      confidence: 85 + Math.random() * 15,
      description: getFaultDescription(faultType),
      estimatedCost: getEstimatedCost(faultType, severity),
      predictedFailureDate: severity === 'critical' ? 
        new Date(Date.now() + Math.random() * 30 * 24 * 60 * 60 * 1000) : 
        undefined
    });
  }
  
  return faults.sort((a, b) => {
    const severityOrder = { critical: 4, high: 3, medium: 2, low: 1 };
    return severityOrder[b.severity] - severityOrder[a.severity];
  });
};

export const generateMaintenanceData = (): MaintenanceData[] => {
  const maintenanceTypes = ['preventive', 'corrective', 'predictive'] as const;
  const priorities = ['low', 'medium', 'high', 'urgent'] as const;
  const statuses = ['scheduled', 'in-progress', 'completed', 'overdue'] as const;
  
  const maintenance: MaintenanceData[] = [];
  
  for (let i = 0; i < 25; i++) {
    const type = maintenanceTypes[Math.floor(Math.random() * maintenanceTypes.length)];
    const priority = priorities[Math.floor(Math.random() * priorities.length)];
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    
    maintenance.push({
      id: `maintenance-${i + 1}`,
      panelId: `panel-${Math.floor(Math.random() * 120) + 1}`,
      type,
      priority,
      scheduledDate: new Date(Date.now() + Math.random() * 60 * 24 * 60 * 60 * 1000),
      estimatedDuration: 2 + Math.random() * 6,
      cost: 200 + Math.random() * 1800,
      description: getMaintenanceDescription(type),
      status
    });
  }
  
  return maintenance.sort((a, b) => {
    const priorityOrder = { urgent: 4, high: 3, medium: 2, low: 1 };
    return priorityOrder[b.priority] - priorityOrder[a.priority];
  });
};

const getFaultDescription = (faultType: string): string => {
  const descriptions = {
    'micro-crack': 'Microscopic cracks detected in solar cell surface that may reduce efficiency over time.',
    'hot-spot': 'Localized heating detected indicating potential cell damage or bypass diode failure.',
    'diode-failure': 'Bypass diode malfunction detected, may cause reverse current flow and power loss.',
    'inverter-degradation': 'Inverter performance declining, affecting DC to AC conversion efficiency.',
    'soiling': 'Dust, dirt, or debris accumulation reducing light transmission and power output.',
    'shading': 'Partial shading detected from nearby objects affecting panel performance.'
  };
  
  return descriptions[faultType as keyof typeof descriptions] || 'Unknown fault detected';
};

const getEstimatedCost = (faultType: string, severity: string): number => {
  const baseCosts = {
    'micro-crack': 150,
    'hot-spot': 300,
    'diode-failure': 250,
    'inverter-degradation': 800,
    'soiling': 50,
    'shading': 100
  };
  
  const severityMultipliers = {
    low: 1,
    medium: 1.5,
    high: 2.5,
    critical: 4
  };
  
  const baseCost = baseCosts[faultType as keyof typeof baseCosts] || 200;
  const multiplier = severityMultipliers[severity as keyof typeof severityMultipliers] || 1;
  
  return Math.round(baseCost * multiplier);
};

const getMaintenanceDescription = (type: string): string => {
  const descriptions = {
    preventive: 'Regular cleaning and inspection to maintain optimal performance.',
    corrective: 'Repair or replacement of faulty components to restore functionality.',
    predictive: 'Proactive maintenance based on AI-predicted potential issues.'
  };
  
  return descriptions[type as keyof typeof descriptions] || 'Maintenance required';
};