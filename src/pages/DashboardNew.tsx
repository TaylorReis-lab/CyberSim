import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area, CartesianGrid } from 'recharts';
import { Shield, ShieldAlert, Globe, Server, Activity, Cpu, HardDrive, Network } from 'lucide-react';
import { useAttackContext } from '../contexts/AttackContext';
import { useWebSocket } from '../hooks/useWebSocket';

export function DashboardNew() {
  const { attackLogs, containerStatus, isMonitoring, operationMode, setIsMonitoring, setOperationMode } = useAttackContext();
  const [bandwidthData, setBandwidthData] = useState<{ time: string; bandwidth: number }[]>([]);
  const [systemMetrics, setSystemMetrics] = useState({
    cpu: 45,
    memory: 68,
    disk: 32,
    network: 850
  });

  useWebSocket(); // Inicializar WebSocket

  // Atualizar métricas do sistema
  useEffect(() => {
    if (!isMonitoring) return;

    const interval = setInterval(() => {
      setSystemMetrics(prev => ({
        cpu: Math.min(100, Math.max(0, prev.cpu + (Math.random() * 10 - 5))),
        memory: Math.min(100, Math.max(0, prev.memory + (Math.random() * 5 - 2.5))),
        disk: Math.min(100, Math.max(0, prev.disk + (Math.random() * 2 - 1))),
        network: Math.min(1000, Math.max(0, prev.network + (Math.random() * 100 - 50)))
      }));

      // Atualizar dados de bandwidth
      if (attackLogs.length > 0) {
        const latestBandwidth = attackLogs[0]?.bandwidth || 0;
        setBandwidthData(prev => {
          const newData = [...prev, { 
            time: new Date().toLocaleTimeString(), 
            bandwidth: latestBandwidth 
          }];
          return newData.slice(-20);
        });
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [isMonitoring, attackLogs]);

  const blockedAttacks = attackLogs.filter(l => l.status === 'FALHA').length;
  const activeThreats = attackLogs.filter(l => l.status === 'SUCESSO').length;
  const ongoingAttacks = attackLogs.filter(l => l.status === 'EM_ANDAMENTO').length;

  const onlineContainers = containerStatus.filter(c => c.status === 'online').length;
  const totalContainers = containerStatus.length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-100">Monitor de Ataques (Botnet Control)</h1>
          <p className="text-slate-400 text-sm mt-1">
            Criado por: <a href="https://github.com/TaylorReis-lab" className="text-red-500 hover:underline">TaylorReis-lab</a> | 
            Motor: <a href="https://github.com/Markus-Go/bonesi" className="text-blue-500 hover:underline">BoNeSi (Markus-Go)</a>
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex items-center gap-2">
            <label className="text-slate-400 text-sm">Modo:</label>
            <select 
              value={operationMode}
              onChange={(e) => setOperationMode(e.target.value as 'simulado' | 'container_local')}
              className="bg-slate-900 border border-slate-700 text-slate-100 px-3 py-1.5 rounded-lg text-sm"
            >
              <option value="simulado">Simulado</option>
              <option value="container_local">Container Local (Real)</option>
            </select>
          </div>
          
          <button
            onClick={() => setIsMonitoring(!isMonitoring)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              isMonitoring 
                ? 'bg-red-600 hover:bg-red-700 text-white' 
                : 'bg-green-600 hover:bg-green-700 text-white'
            }`}
          >
            {isMonitoring ? 'PARAR MONITORAMENTO' : 'INICIAR MONITORAMENTO'}
          </button>
        </div>
      </div>

      {/* Status dos Containers */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-slate-200 mb-4 flex items-center gap-2">
          <Server size={20} />
          Status dos Containers Docker
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {containerStatus.map((container) => (
            <div 
              key={container.name}
              className={`p-4 rounded-lg border ${
                container.status === 'online' 
                  ? 'bg-green-900/20 border-green-500/30' 
                  : 'bg-red-900/20 border-red-500/30'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-slate-300">{container.name}</span>
                <div className={`w-3 h-3 rounded-full ${container.status === 'online' ? 'bg-green-500' : 'bg-red-500'}`}></div>
              </div>
              <p className="text-sm text-slate-400 mb-1">IP: {container.ip}</p>
              <p className="text-xs text-slate-500">
                Última verificação: {container.lastCheck.toLocaleTimeString()}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-4 text-sm text-slate-400">
          {onlineContainers} de {totalContainers} containers online
          {operationMode === 'container_local' && ' (Modo Real - Docker)'}
          {operationMode === 'simulado' && ' (Modo Simulado)'}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard 
          icon={<ShieldAlert className="text-red-500" />} 
          label="Ataques Bem-sucedidos" 
          value={activeThreats} 
          color="red" 
          subtitle="SUCESSO"
        />
        <StatCard 
          icon={<Shield className="text-green-500" />} 
          label="Ataques Bloqueados" 
          value={blockedAttacks} 
          color="green" 
          subtitle="FALHA"
        />
        <StatCard 
          icon={<Activity className="text-blue-500" />} 
          label="Ataques em Andamento" 
          value={ongoingAttacks} 
          color="blue" 
          subtitle="EM_ANDAMENTO"
        />
        <StatCard 
          icon={<Globe className="text-purple-500" />} 
          label="IPs de Origem Únicos" 
          value={new Set(attackLogs.map(l => l.sourceIp)).size} 
          color="purple" 
          subtitle="ORIGENS"
        />
      </div>

      {/* System Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <MetricCard 
          icon={<Cpu className="text-cyan-500" />}
          label="CPU"
          value={`${systemMetrics.cpu.toFixed(1)}%`}
          color="cyan"
          progress={systemMetrics.cpu}
        />
        <MetricCard 
          icon={<HardDrive className="text-yellow-500" />}
          label="Memória"
          value={`${systemMetrics.memory.toFixed(1)}%`}
          color="yellow"
          progress={systemMetrics.memory}
        />
        <MetricCard 
          icon={<Server className="text-green-500" />}
          label="Disco"
          value={`${systemMetrics.disk.toFixed(1)}%`}
          color="green"
          progress={systemMetrics.disk}
        />
        <MetricCard 
          icon={<Network className="text-red-500" />}
          label="Rede"
          value={`${systemMetrics.network.toFixed(0)} Mbps`}
          color="red"
          progress={systemMetrics.network / 10}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 shadow-xl">
          <h2 className="text-lg font-semibold text-slate-200 mb-4">Volume de Tráfego de Rede</h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={bandwidthData}>
                <defs>
                  <linearGradient id="colorBandwidth" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="time" stroke="#64748b" fontSize={12} tick={{fill: '#64748b'}} />
                <YAxis stroke="#64748b" fontSize={12} tick={{fill: '#64748b'}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f1f5f9' }}
                  itemStyle={{ color: '#ef4444' }}
                />
                <Area type="monotone" dataKey="bandwidth" stroke="#ef4444" fillOpacity={1} fill="url(#colorBandwidth)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 shadow-xl">
          <h2 className="text-lg font-semibold text-slate-200 mb-4">Tipos de Ataque</h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attackLogs.slice(0, 10)}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="attackType" stroke="#64748b" fontSize={10} tick={{fill: '#64748b'}} />
                <YAxis stroke="#64748b" fontSize={12} tick={{fill: '#64748b'}} />
                <Tooltip
                  cursor={{fill: '#1e293b'}}
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f1f5f9' }}
                />
                <Bar dataKey="bandwidth" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Logs Table */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
        <div className="p-4 border-b border-slate-800 bg-slate-900/50 flex justify-between items-center">
          <div>
            <h2 className="text-lg font-semibold text-slate-200">Logs de Ataques em Tempo Real</h2>
            <p className="text-xs text-slate-500 mt-1">
              {operationMode === 'container_local' 
                ? 'Ataques reais executados via Docker + BoNeSi' 
                : 'Ataques simulados - Modo de demonstração'}
            </p>
          </div>
          <div className="text-sm text-slate-400">
            Total: {attackLogs.length} logs
          </div>
        </div>
        <div className="overflow-x-auto max-h-[400px]">
          <table className="w-full text-sm text-left text-slate-400">
            <thead className="text-xs text-slate-500 uppercase bg-slate-900/50 border-b border-slate-800 sticky top-0">
              <tr>
                <th className="px-6 py-3">Timestamp</th>
                <th className="px-6 py-3">IP Origem</th>
                <th className="px-6 py-3">IP Destino</th>
                <th className="px-6 py-3">Tipo</th>
                <th className="px-6 py-3">Bandwidth</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {attackLogs.map((log) => (
                <tr key={log.id} className="border-b border-slate-800 hover:bg-slate-900/30 transition-colors">
                  <td className="px-6 py-4 font-mono text-slate-300">
                    {log.timestamp.toLocaleTimeString()}
                  </td>
                  <td className="px-6 py-4 font-mono text-blue-400">
                    {log.sourceIp}
                  </td>
                  <td className="px-6 py-4 font-mono text-indigo-400">
                    {log.targetIp}
                  </td>
                  <td className="px-6 py-4 text-slate-300">
                    {log.attackType}
                  </td>
                  <td className="px-6 py-4 text-slate-300">
                    {log.bandwidth} Mbps
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${
                      log.status === 'FALHA' ? 'bg-green-900/20 text-green-400 border-green-500/30' : 
                      log.status === 'EM_ANDAMENTO' ? 'bg-yellow-900/20 text-yellow-400 border-yellow-500/30' : 
                      'bg-red-900/20 text-red-400 border-red-500/30'
                    }`}>
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {attackLogs.length === 0 && (
            <div className="text-center py-8 text-slate-500">
              Nenhum ataque registrado ainda. Execute comandos no Terminal.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({ 
  icon, 
  label, 
  value, 
  color, 
  subtitle 
}: { 
  icon: React.ReactNode; 
  label: string; 
  value: string | number; 
  color: string; 
  subtitle: string;
}) {
  return (
    <div className={`bg-slate-950 border border-slate-800 p-6 rounded-xl flex items-center gap-4 shadow-lg hover:border-${color}-500/50 transition-colors duration-300`}>
      <div className={`p-3 rounded-lg bg-slate-900 border border-slate-800`}>
        {icon}
      </div>
      <div>
        <p className="text-slate-500 text-sm font-medium">{label}</p>
        <p className="text-2xl font-bold text-slate-100">{value}</p>
        <p className="text-xs text-slate-500 mt-1">{subtitle}</p>
      </div>
    </div>
  );
}

function MetricCard({ 
  icon, 
  label, 
  value, 
  color, 
  progress 
}: { 
  icon: React.ReactNode; 
  label: string; 
  value: string; 
  color: string; 
  progress: number;
}) {
  const colorClasses = {
    cyan: 'bg-cyan-500',
    yellow: 'bg-yellow-500',
    green: 'bg-green-500',
    red: 'bg-red-500',
  };

  return (
    <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          {icon}
          <span className="text-slate-300 text-sm">{label}</span>
        </div>
        <span className="text-slate-100 font-bold">{value}</span>
      </div>
      <div className="w-full bg-slate-800 rounded-full h-2">
        <div 
          className={`h-2 rounded-full ${colorClasses[color as keyof typeof colorClasses]}`}
          style={{ width: `${Math.min(100, progress)}%` }}
        ></div>
      </div>
    </div>
  );
}