import { useEffect } from 'react';
import { useAttackContext } from '../contexts/AttackContext';

export const useWebSocket = () => {
  const { updateContainerStatus } = useAttackContext();

  useEffect(() => {
    // Simular verificação de status dos containers periodicamente
    const interval = setInterval(() => {
      const containers = [
        { name: 'ddos_target', ip: '172.20.0.10' },
        { name: 'ddos_attacker', ip: '172.20.0.20' },
        { name: 'ddos_dashboard', ip: '172.20.0.30' },
      ];

      containers.forEach(container => {
        updateContainerStatus({
          name: container.name,
          ip: container.ip,
          status: Math.random() > 0.3 ? 'online' : 'offline',
          lastCheck: new Date(),
        });
      });
    }, 10000);

    return () => clearInterval(interval);
  }, [updateContainerStatus]);

  const sendCommand = (_command: string, _args: string[] = []) => {
    // Comandos agora são processados diretamente no Terminal
  };

  return { sendCommand };
};
