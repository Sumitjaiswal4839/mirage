export type Alert = {
  id: string;
  ip: string;
  target: string;
  attempts: number;
  source: string;
};

const ips = ["10.64.129.13", "10.64.135.173", "10.64.136.226", "10.64.129.7", "10.65.2.118", "10.65.11.4", "185.220.101.47", "203.0.113.42"];
const targets = ["admin@mirage.com", "root@mirage.com", "api.mirage.com", "db.mirage.com", "Finance Database Server", "Corporate Email System", "Public Web Servers"];
const sources = ["MIRAGE", "CYBERCORP", "UNIT-731", "GHOSTNET"];

export const generateRandomAlert = (): Alert => {
  const newAlert: Alert = {
    id: crypto.randomUUID(),
    ip: ips[Math.floor(Math.random() * ips.length)],
    target: targets[Math.floor(Math.random() * targets.length)],
    attempts: Math.floor(Math.random() * 20) + 1,
    source: sources[Math.floor(Math.random() * sources.length)],
  };
  return newAlert;
};

export const initialAlerts: Alert[] = Array.from({ length: 7 }, generateRandomAlert);


export type ForensicRecord = {
  id: string;
  ip: string;
  location: string;
  threatLevel: 'HIGH' | 'MEDIUM' | 'LOW';
  timestamp: Date;
  attackMethods: string[];
};

const attackMethods = ["brute_force", "sql_injection", "ddos", "phishing", "xss", "malware", "zero-day"];

const generateRandomForensicRecord = (): ForensicRecord => {
    return {
        id: crypto.randomUUID(),
        ip: ips[Math.floor(Math.random() * ips.length)],
        location: 'Unknown',
        threatLevel: (['HIGH', 'MEDIUM', 'LOW'] as const)[Math.floor(Math.random() * 3)],
        timestamp: new Date(Date.now() - Math.random() * 1000 * 3600 * 24 * 7), // within last 7 days
        attackMethods: [attackMethods[Math.floor(Math.random() * attackMethods.length)]],
    };
};

export const initialForensicRecords: ForensicRecord[] = [
    { id: '1', ip: '10.64.129.13', location: 'Unknown', threatLevel: 'HIGH', timestamp: new Date('2026-01-28T20:31:57Z'), attackMethods: ['brute_force']},
    { id: '2', ip: '10.64.135.173', location: 'Unknown', threatLevel: 'HIGH', timestamp: new Date('2026-01-28T20:31:57Z'), attackMethods: ['brute_force']},
    { id: '3', ip: '10.64.136.226', location: 'Unknown', threatLevel: 'HIGH', timestamp: new Date('2026-01-28T20:31:56Z'), attackMethods: ['brute_force']},
    { id: '4', ip: '10.64.129.7', location: 'Unknown', threatLevel: 'HIGH', timestamp: new Date('2026-01-28T20:31:56Z'), attackMethods: ['brute_force']},
    ...Array.from({ length: 6 }, generateRandomForensicRecord)
];

export type Threat = {
  id: string;
  title: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  status: 'ACTIVE' | 'INVESTIGATING' | 'CONTAINED' | 'RESOLVED';
  type: string;
  description: string;
  ip: string;
  target: string;
  timestamp: Date;
  createdBy: string;
  affectedSystems: string[];
};

export const initialThreatData: Threat[] = [
  {
    id: '1',
    title: 'Ransomware Attack on Finance...',
    severity: 'CRITICAL',
    status: 'ACTIVE',
    type: 'ransomware',
    description: 'Detected encryption activity on critical finance server. Multiple files being encrypted with a known ransomware variant. Immediate action required.',
    ip: '185.220.101.47',
    target: 'Finance Database Server',
    timestamp: new Date('2025-01-15T13:53:00Z'),
    createdBy: 'system@mirage.com',
    affectedSystems: ['FIN-DB-01', 'FIN-DB-02', 'BACKUP-SRV-01'],
  },
  {
    id: '2',
    title: 'Phishing Campaign Targeting Employees',
    severity: 'HIGH',
    status: 'INVESTIGATING',
    type: 'phishing',
    description: 'Mass phishing email campaign detected. Emails impersonating IT department requesting password reset. 23 employees clicked suspicious link.',
    ip: '203.0.113.42',
    target: 'Corporate Email System',
    timestamp: new Date('2025-01-15T11:45:00Z'),
    createdBy: 'sj0269950@gmail.com',
    affectedSystems: ['MAIL-01', 'MAIL-02'],
  },
  {
    id: '3',
    title: 'DDoS Attack on Web...',
    severity: 'HIGH',
    status: 'CONTAINED',
    type: 'ddos',
    description: 'Distributed denial of service attack detected. Peak traffic reached 150Gbps. Attack has been mitigated by traffic scrubbing service.',
    ip: 'Multiple IPs',
    target: 'Public Web Servers',
    timestamp: new Date('2025-01-15T09:15:00Z'),
    createdBy: 'netops@mirage.com',
    affectedSystems: ['WEB-01', 'WEB-02', 'WEB-03', 'LB-01'],
  },
  {
    id: '4',
    title: 'Potential XSS Vulnerability',
    severity: 'MEDIUM',
    status: 'RESOLVED',
    type: 'xss',
    description: 'A potential cross-site scripting vulnerability was identified and patched in the user profile page.',
    ip: 'N/A',
    target: 'WebApp Frontend',
    timestamp: new Date('2025-01-14T18:20:00Z'),
    createdBy: 'devsecops@mirage.com',
    affectedSystems: ['webapp-v1.2.3'],
  },
  {
    id: '5',
    title: 'Anomalous Login Activity',
    severity: 'MEDIUM',
    status: 'INVESTIGATING',
    type: 'brute-force',
    description: 'Multiple failed login attempts from a suspicious IP range, followed by a successful login.',
    ip: '198.51.100.0/24',
    target: 'VPN Gateway',
    timestamp: new Date('2025-01-15T14:05:00Z'),
    createdBy: 'system@mirage.com',
    affectedSystems: ['VPN-GW-01'],
  },
  {
    id: '6',
    title: 'Malware Detected on Workstation',
    severity: 'HIGH',
    status: 'CONTAINED',
    type: 'malware',
    description: 'Antivirus flagged and quarantined a malicious executable on a marketing department workstation.',
    ip: '10.1.10.54',
    target: 'MK-PC-075',
    timestamp: new Date('2025-01-13T10:00:00Z'),
    createdBy: 'endpoint-security@mirage.com',
    affectedSystems: ['MK-PC-075'],
  },
];
