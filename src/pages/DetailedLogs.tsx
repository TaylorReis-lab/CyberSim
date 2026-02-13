import { useState } from 'react';
import { FileText, Filter, Download, Search, AlertTriangle, Clock, Globe, Server, Activity } from 'lucide-react';
import { useAttackContext } from '../contexts/AttackContext';

export function DetailedLogs() {
  const { attackLogs } = useAttackContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  // Filtrar logs
  const filteredLogs = attackLogs.filter(log => {
    const matchesSearch = 
      log.sourceIp.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.targetIp.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.attackType.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = selectedType === 'all' || log.attackType.includes(selectedType);
    const matchesStatus = selectedStatus === 'all' || log.status === selectedStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  // Estatísticas
  const stats = {
    total: attackLogs.length,
    successful: attackLogs.filter(l => l.status === 'SUCESSO').length,
    failed: attackLogs.filter(l => l.status === 'FALHA').length,
    ongoing: attackLogs.filter(l => l.status === 'EM_ANDAMENTO').length,
    uniqueIPs: new Set(attackLogs.map(l => l.sourceIp)).size,
    totalBandwidth: attackLogs.reduce((sum, log) => sum + log.bandwidth, 0),
    totalPackets: attackLogs.reduce((sum, log) => sum + log.packetsSent, 0),
  };

  // Tipos de ataque únicos
  const attackTypes = Array.from(new Set(attackLogs.map(l => l.attackType)));

  const exportToCSV = () => {
    const headers = ['Timestamp', 'Source IP', 'Target IP', 'Type', 'Bandwidth (Mbps)', 'Packets Sent', 'Packets Received', 'Error Rate', 'Duration (s)', 'Status'];
    const rows = attackLogs.map(log => [
      log.timestamp.toISOString(),
      log.sourceIp,
      log.targetIp,
      log.attackType,
      log.bandwidth,
      log.packetsSent,
      log.packetsReceived,
      log.errorRate.toFixed(4),
      log.duration,
      log.status
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ddos-logs-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-100 flex items-center gap-3">
            <FileText className="text-blue-500" />
            Logs Detalhados de Ataques
          </h1>
          <p className="text-slate-400 mt-2">
            Análise completa de todos os ataques executados
          </p>
        </div>
        <button
          onClick={exportToCSV}
          className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg flex items-center gap-2 transition-colors"
        >
          <Download size={16} />
          Exportar CSV
        </button>
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard 
          icon={<Activity className="text-red-500" />}
          label="Total de Ataques"
          value={stats.total}
        />
        <StatCard 
          icon={<Globe className="text-blue-500" />}
          label="IPs Únicos"
          value={stats.uniqueIPs}
        />
        <StatCard 
          icon={<Server className="text-green-500" />}
          label="Bandwidth Total"
          value={`${(stats.totalBandwidth / 1000).toFixed(1)} Gbps`}
        />
        <StatCard 
          icon={<Clock className="text-purple-500" />}
          label="Pacotes Totais"
          value={`${(stats.totalPackets / 1000000).toFixed(1)}M`}
        />
      </div>

      {/* Filtros */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-6">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500" size={20} />
              <input
                type="text"
                placeholder="Buscar por IP, tipo de ataque..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>
          
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <Filter size={16} className="text-slate-400" />
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="bg-slate-900 border border-slate-700 text-slate-100 px-3 py-2 rounded-lg text-sm"
              >
                <option value="all">Todos os Tipos</option>
                {attackTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
            
            <div className="flex items-center gap-2">
              <Filter size={16} className="text-slate-400" />
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="bg-slate-900 border border-slate-700 text-slate-100 px-3 py-2 rounded-lg text-sm"
              >
                <option value="all">Todos os Status</option>
                <option value="SUCESSO">Sucesso</option>
                <option value="FALHA">Falha</option>
                <option value="EM_ANDAMENTO">Em Andamento</option>
              </select>
            </div>
          </div>
        </div>

        <div className="text-sm text-slate-400 mb-4">
          Mostrando {filteredLogs.length} de {attackLogs.length} logs
        </div>

        {/* Tabela de Logs */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-slate-400">
            <thead className="text-xs text-slate-500 uppercase bg-slate-900/50 border-b border-slate-800">
              <tr>
                <th className="px-6 py-3">Timestamp</th>
                <th className="px-6 py-3">IP Origem</th>
                <th className="px-6 py-3">IP Destino</th>
                <th className="px-6 py-3">Tipo</th>
                <th className="px-6 py-3">Métricas</th>
                <th className="px-6 py-3">Detalhes</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map((log) => (
                <tr key={log.id} className="border-b border-slate-800 hover:bg-slate-900/30 transition-colors">
                  <td className="px-6 py-4 font-mono text-slate-300">
                    <div>{log.timestamp.toLocaleDateString()}</div>
                    <div className="text-xs text-slate-500">{log.timestamp.toLocaleTimeString()}</div>
                  </td>
                  <td className="px-6 py-4 font-mono text-blue-400">
                    {log.sourceIp}
                  </td>
                  <td className="px-6 py-4 font-mono text-indigo-400">
                    {log.targetIp}
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-slate-300">{log.attackType}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="text-xs">
                        <span className="text-slate-500">Bandwidth: </span>
                        <span className="text-slate-300">{log.bandwidth} Mbps</span>
                      </div>
                      <div className="text-xs">
                        <span className="text-slate-500">Pacotes: </span>
                        <span className="text-slate-300">{log.packetsSent.toLocaleString()} enviados</span>
                      </div>
                      <div className="text-xs">
                        <span className="text-slate-500">Erro: </span>
                        <span className="text-slate-300">{(log.errorRate * 100).toFixed(2)}%</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1 text-xs">
                      {log.details.method && (
                        <div>
                          <span className="text-slate-500">Método: </span>
                          <span className="text-slate-300">{log.details.method}</span>
                        </div>
                      )}
                      {log.details.port && (
                        <div>
                          <span className="text-slate-500">Porta: </span>
                          <span className="text-slate-300">{log.details.port}</span>
                        </div>
                      )}
                      {log.details.protocol && (
                        <div>
                          <span className="text-slate-500">Protocolo: </span>
                          <span className="text-slate-300">{log.details.protocol}</span>
                        </div>
                      )}
                      {log.duration && (
                        <div>
                          <span className="text-slate-500">Duração: </span>
                          <span className="text-slate-300">{log.duration}s</span>
                        </div>
                      )}
                    </div>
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
          
          {filteredLogs.length === 0 && (
            <div className="text-center py-12">
              <AlertTriangle className="mx-auto text-slate-600 mb-3" size={48} />
              <p className="text-slate-500">Nenhum log encontrado com os filtros atuais</p>
            </div>
          )}
        </div>
      </div>

      {/* Análise Detalhada */}
      {filteredLogs.length > 0 && (
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-200 mb-4">Análise Detalhada</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-medium text-slate-400 mb-3">Distribuição por Tipo</h4>
              <div className="space-y-2">
                {attackTypes.map(type => {
                  const count = filteredLogs.filter(l => l.attackType === type).length;
                  const percentage = (count / filteredLogs.length) * 100;
                  return (
                    <div key={type} className="flex items-center justify-between">
                      <span className="text-slate-300 text-sm">{type}</span>
                      <div className="flex items-center gap-3">
                        <div className="w-32 bg-slate-800 rounded-full h-2">
                          <div 
                            className="h-2 rounded-full bg-blue-500"
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                        <span className="text-slate-400 text-sm w-10 text-right">
                          {count} ({percentage.toFixed(1)}%)
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            <div>
              <h4 className="text-sm font-medium text-slate-400 mb-3">Top IPs de Origem</h4>
              <div className="space-y-2">
                {Array.from(new Set(filteredLogs.map(l => l.sourceIp)))
                  .slice(0, 5)
                  .map(ip => {
                    const count = filteredLogs.filter(l => l.sourceIp === ip).length;
                    return (
                      <div key={ip} className="flex items-center justify-between">
                        <span className="font-mono text-blue-400 text-sm">{ip}</span>
                        <span className="text-slate-400 text-sm">{count} ataques</span>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ 
  icon, 
  label, 
  value
}: { 
  icon: React.ReactNode; 
  label: string; 
  value: string | number;
}) {
  return (
    <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl">
      <div className="flex items-center gap-3 mb-2">
        {icon}
        <span className="text-slate-400 text-sm">{label}</span>
      </div>
      <p className="text-2xl font-bold text-slate-100">{value}</p>
    </div>
  );
}