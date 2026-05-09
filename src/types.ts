export interface CameraFeed {
  id: string;
  location: string;
  status: 'active' | 'warning' | 'alert';
  incidents: number;
  lastUpdate: string;
  videoUrl: string;
  type: 'security' | 'traffic' | 'thermal';
}

export interface Incident {
  id: string;
  type: string;
  severity: 'low' | 'medium' | 'high';
  timestamp: string;
  location: string;
  status: 'resolved' | 'pending' | 'active';
  description: string;
}

export interface TrafficData {
  time: string;
  density: number;
  avgSpeed: number;
  incidents: number;
}

export interface ChartData {
  name: string;
  value: number;
}
