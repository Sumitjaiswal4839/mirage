export type Threat = {
  id: string;
  name: string;
  severity: "Low" | "Medium" | "High" | "Critical";
  timestamp: Date;
  sourceIp: string;
};

const threatNames = [
  "Malware Detected", "Phishing Attempt", "DDoS Attack", "SQL Injection", "Brute Force Login", "XSS Attack", "Anomalous Login"
];
const severities: Threat["severity"][] = ["Low", "Medium", "High", "Critical"];
const ips = ["192.168.1.10", "10.0.0.5", "203.0.113.42", "198.51.100.7", "172.16.31.54", "8.8.8.8"];

export const generateRandomThreat = (): Threat => {
  return {
    id: crypto.randomUUID(),
    name: threatNames[Math.floor(Math.random() * threatNames.length)],
    severity: severities[Math.floor(Math.random() * severities.length)],
    timestamp: new Date(Date.now() - Math.random() * 1000 * 60 * 60), // within last hour
    sourceIp: ips[Math.floor(Math.random() * ips.length)],
  };
};

export const initialThreats: Threat[] = Array.from({ length: 7 }, generateRandomThreat);
