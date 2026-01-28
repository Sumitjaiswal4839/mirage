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
