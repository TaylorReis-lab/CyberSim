export const ATTACK_TYPES = [
  "UDP Flood (BoNeSi)",
  "SYN Flood (BoNeSi)",
  "HTTP Flood (BoNeSi)",
  "Slowloris",
  "ICMP Flood (BoNeSi)",
  "DNS Amplification",
  "NTP Amplification"
];

export const COUNTRIES = [
  "CN", "RU", "US", "BR", "IN", "DE", "FR", "KR", "JP", "UA"
];

export const STATUS_MAP = {
  "BLOCKED": "BLOQUEADO",
  "SUCCESS": "SUCESSO",
  "MITIGATED": "MITIGADO"
};

export const IP_RANGES = {
  CN: ["218.92.0.0", "221.178.0.0", "119.147.0.0"],
  RU: ["95.142.0.0", "93.158.0.0", "188.120.0.0"],
  US: ["8.8.8.0", "1.1.1.0", "23.45.0.0"],
  BR: ["177.54.0.0", "200.142.0.0", "189.8.0.0"],
  IN: ["103.21.0.0", "117.239.0.0", "182.48.0.0"],
  DE: ["46.4.0.0", "78.47.0.0", "85.214.0.0"],
  FR: ["80.12.0.0", "82.64.0.0", "90.63.0.0"],
  KR: ["1.201.0.0", "14.63.0.0", "27.0.0.0"],
  JP: ["49.212.0.0", "126.0.0.0", "153.122.0.0"],
  UA: ["31.131.0.0", "46.211.0.0", "91.198.0.0"]
};

export interface AttackLog {
  id: string;
  timestamp: string;
  sourceIp: string;
  targetIp: string;
  type: string;
  status: "BLOQUEADO" | "SUCESSO" | "MITIGADO";
  bandwidth: number; // in Mbps
}

const generateRealisticIP = (country: keyof typeof IP_RANGES): string => {
  const ranges = IP_RANGES[country];
  const baseIP = ranges[Math.floor(Math.random() * ranges.length)];
  const parts = baseIP.split('.');
  parts[2] = Math.floor(Math.random() * 255).toString();
  parts[3] = Math.floor(Math.random() * 255).toString();
  return parts.join('.');
};

export const generateAttackData = (count: number): AttackLog[] => {
  const data: AttackLog[] = [];
  for (let i = 0; i < count; i++) {
    const country = COUNTRIES[Math.floor(Math.random() * COUNTRIES.length)] as keyof typeof IP_RANGES;
    data.push({
      id: Math.random().toString(36).substring(7),
      timestamp: new Date(Date.now() - Math.floor(Math.random() * 10000000)).toISOString(),
      sourceIp: generateRealisticIP(country),
      targetIp: `192.168.1.${Math.floor(Math.random() * 255)}`,
      type: ATTACK_TYPES[Math.floor(Math.random() * ATTACK_TYPES.length)],
      status: Math.random() > 0.7 ? "SUCESSO" : Math.random() > 0.4 ? "MITIGADO" : "BLOQUEADO",
      bandwidth: Math.floor(Math.random() * 1000) + 50,
    });
  }
  return data.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
};

export interface VulnerableUser {
  id: number;
  username: string;
  email: string;
  passwordHash: string; // "Leaked" hash
  isAdmin: boolean;
  lastLogin: string;
}

export const VULNERABLE_DB_DATA: VulnerableUser[] = [
  { id: 1, username: "admin", email: "admin@corp.local", passwordHash: "21232f297a57a5a743894a0e4a801fc3", isAdmin: true, lastLogin: "2023-10-25 10:00:00" },
  { id: 2, username: "jdoe", email: "john.doe@corp.local", passwordHash: "e10adc3949ba59abbe56e057f20f883e", isAdmin: false, lastLogin: "2023-10-24 14:30:00" },
  { id: 3, username: "asmith", email: "alice.smith@corp.local", passwordHash: "5f4dcc3b5aa765d61d8327deb882cf99", isAdmin: false, lastLogin: "2023-10-25 09:15:00" },
  { id: 4, username: "guest", email: "guest@corp.local", passwordHash: "084e0343a0486ff05530df6c705c8bb4", isAdmin: false, lastLogin: "2023-10-20 18:00:00" },
  { id: 5, username: "test_user", email: "test@corp.local", passwordHash: "098f6bcd4621d373cade4e832627b4f6", isAdmin: false, lastLogin: "2023-10-21 11:45:00" },
];

export const SQL_INJECTION_EXAMPLES = [
  {
    title: "Bypass de Autenticação",
    payload: "' OR '1'='1",
    description: "Força o banco de dados a avaliar a condição como verdadeira, ignorando a verificação de senha."
  },
  {
    title: "Union Based",
    payload: "' UNION SELECT username, password FROM users--",
    description: "Combina os resultados da consulta original com resultados de outra tabela, vazando dados."
  }
];
