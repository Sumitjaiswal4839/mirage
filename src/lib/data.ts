export type Alert = {
  id: string;
  ip: string;
  target: string;
  attempts: number;
  source: string;
};

const ips = ["10.64.129.13", "10.64.135.173", "10.64.136.226", "10.64.129.7", "10.65.2.118", "10.65.11.4"];
const targets = ["admin@mirage.com", "root@mirage.com", "api.mirage.com", "db.mirage.com"];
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
