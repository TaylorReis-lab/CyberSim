import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';

interface AttackLog {
  id: string;
  timestamp: Date;
  sourceIp: string;
  targetIp: string;
  attackType: string;
  bandwidth: number;
  packetsSent: number;
  packetsReceived: number;
  errorRate: number;
  duration: number;
  status: 'SUCESSO' | 'FALHA' | 'EM_ANDAMENTO';
  details: {
    method?: string;
    userAgent?: string;
    payload?: string;
    port?: number;
    protocol?: string;
  };
}

interface ContainerStatus {
  name: string;
  ip: string;
  status: 'online' | 'offline';
  lastCheck: Date;
}

interface AttackContextType {
  attackLogs: AttackLog[];
  containerStatus: ContainerStatus[];
  isMonitoring: boolean;
  operationMode: 'simulado' | 'container_local';
  addAttackLog: (log: AttackLog) => void;
  updateContainerStatus: (container: ContainerStatus) => void;
  setIsMonitoring: (monitoring: boolean) => void;
  setOperationMode: (mode: 'simulado' | 'container_local') => void;
  clearLogs: () => void;
}

const AttackContext = createContext<AttackContextType | undefined>(undefined);

export const useAttackContext = () => {
  const context = useContext(AttackContext);
  if (!context) {
    throw new Error('useAttackContext must be used within AttackProvider');
  }
  return context;
};

interface AttackProviderProps {
  children: ReactNode;
}

export const AttackProvider: React.FC<AttackProviderProps> = ({ children }) => {
  const [attackLogs, setAttackLogs] = useState<AttackLog[]>(() => {
    try {
      const saved = localStorage.getItem('cyberSimLogs');
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.map((l: AttackLog) => ({
          ...l,
          timestamp: new Date(l.timestamp),
        }));
      }
    } catch { /* ignore */ }
    return [];
  });

  const [containerStatus, setContainerStatus] = useState<ContainerStatus[]>([
    { name: 'ddos_target', ip: '172.20.0.10', status: 'offline', lastCheck: new Date() },
    { name: 'ddos_attacker', ip: '172.20.0.20', status: 'offline', lastCheck: new Date() },
    { name: 'ddos_dashboard', ip: '172.20.0.30', status: 'offline', lastCheck: new Date() },
  ]);

  const [isMonitoring, setIsMonitoring] = useState(false);
  const [operationMode, setOperationMode] = useState<'simulado' | 'container_local'>('simulado');

  // Persist logs
  useEffect(() => {
    try {
      const toSave = attackLogs.slice(0, 100);
      localStorage.setItem('cyberSimLogs', JSON.stringify(toSave));
    } catch { /* ignore */ }
  }, [attackLogs]);

  const addAttackLog = useCallback((log: AttackLog) => {
    setAttackLogs(prev => [log, ...prev].slice(0, 200));
  }, []);

  const updateContainerStatus = useCallback((container: ContainerStatus) => {
    setContainerStatus(prev =>
      prev.map(c => c.name === container.name ? container : c)
    );
  }, []);

  const clearLogs = useCallback(() => {
    setAttackLogs([]);
    localStorage.removeItem('cyberSimLogs');
  }, []);

  return (
    <AttackContext.Provider value={{
      attackLogs,
      containerStatus,
      isMonitoring,
      operationMode,
      addAttackLog,
      updateContainerStatus,
      setIsMonitoring,
      setOperationMode,
      clearLogs,
    }}>
      {children}
    </AttackContext.Provider>
  );
};
