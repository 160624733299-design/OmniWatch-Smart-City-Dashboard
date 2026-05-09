import { CameraFeed, Incident, TrafficData, ChartData } from './types';

export const CAMERA_FEEDS: CameraFeed[] = [
  {
    id: 'CAM-01',
    location: 'Main St. & 5th Ave',
    status: 'active',
    incidents: 0,
    lastUpdate: 'Just now',
    videoUrl: 'https://picsum.photos/seed/cam1/400/225',
    type: 'traffic'
  },
  {
    id: 'CAM-02',
    location: 'Central Plaza Entrance',
    status: 'warning',
    incidents: 2,
    lastUpdate: '2 mins ago',
    videoUrl: 'https://picsum.photos/seed/cam2/400/225',
    type: 'security'
  },
  {
    id: 'CAM-03',
    location: 'Grand Metro Station',
    status: 'alert',
    incidents: 5,
    lastUpdate: '1 min ago',
    videoUrl: 'https://picsum.photos/seed/cam3/400/225',
    type: 'security'
  },
  {
    id: 'CAM-04',
    location: 'West Harbor Bridge',
    status: 'active',
    incidents: 0,
    lastUpdate: 'Just now',
    videoUrl: 'https://picsum.photos/seed/cam4/400/225',
    type: 'traffic'
  }
];

export const INCIDENTS: Incident[] = [
  {
    id: 'INC-204',
    type: 'Unauthorized Access',
    severity: 'high',
    timestamp: '2024-05-09 14:30',
    location: 'Data Center B-4',
    status: 'active',
    description: 'Biometric bypass attempt detected at primary vault.'
  },
  {
    id: 'INC-203',
    type: 'Traffic Congestion',
    severity: 'medium',
    timestamp: '2024-05-09 13:45',
    location: 'Tunnel 3 South',
    status: 'pending',
    description: 'Minor collision causing 15-minute delay.'
  },
  {
    id: 'INC-202',
    type: 'Public Safety',
    severity: 'low',
    timestamp: '2024-05-09 12:15',
    location: 'City Garden West',
    status: 'resolved',
    description: 'Lost item returned to owner.'
  }
];

export const TRAFFIC_HISTORY: TrafficData[] = [
  { time: '08:00', density: 45, avgSpeed: 65, incidents: 0 },
  { time: '10:00', density: 65, avgSpeed: 45, incidents: 1 },
  { time: '12:00', density: 80, avgSpeed: 30, incidents: 3 },
  { time: '14:00', density: 55, avgSpeed: 55, incidents: 0 },
  { time: '16:00', density: 90, avgSpeed: 20, incidents: 4 },
  { time: '18:00', density: 95, avgSpeed: 15, incidents: 2 },
  { time: '20:00', density: 40, avgSpeed: 60, incidents: 0 },
];

export const INCIDENT_DISTRIBUTION: ChartData[] = [
  { name: 'Traffic', value: 45 },
  { name: 'Security', value: 25 },
  { name: 'Medical', value: 15 },
  { name: 'Fire', value: 10 },
  { name: 'Others', value: 5 },
];
