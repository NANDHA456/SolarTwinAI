export interface SolarPanel {
  id: string;
  name: string;
  position: { x: number; y: number };
  status: 'active' | 'warning' | 'fault' | 'maintenance';
  efficiency: number;
  temperature: number;
  voltage: number;
  current: number;
  powerOutput: number;
  lastMaintenance: Date;
  installedDate: Date;
}

export interface FaultData {
  id: string;
  panelId: string;
  type: 'micro-crack' | 'hot-spot' | 'diode-failure' | 'inverter-degradation' | 'soiling' | 'shading';
  severity: 'low' | 'medium' | 'high' | 'critical';
  detectedAt: Date;
  confidence: number;
  description: string;
  estimatedCost: number;
  predictedFailureDate?: Date;
}

export interface MaintenanceData {
  id: string;
  panelId: string;
  type: 'preventive' | 'corrective' | 'predictive';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  scheduledDate: Date;
  estimatedDuration: number;
  cost: number;
  description: string;
  status: 'scheduled' | 'in-progress' | 'completed' | 'overdue';
}

export interface WeatherData {
  temperature: number;
  humidity: number;
  windSpeed: number;
  solarIrradiance: number;
  cloudCover: number;
  timestamp: Date;
}

export interface AIModel {
  name: string;
  accuracy: number;
  lastTrained: Date;
  dataPoints: number;
  faultTypes: string[];
}