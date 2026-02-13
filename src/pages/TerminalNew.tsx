import { useState, useEffect, useRef, useCallback } from 'react';
import { Terminal as TerminalIcon, Trash2, AlertTriangle } from 'lucide-react';
import { useAttackContext } from '../contexts/AttackContext';

interface LogEntry {
  type: 'input' | 'output' | 'error' | 'success' | 'info' | 'bot' | 'warning';
  content: string;
}

const VALID_ATTACKS: Record<string, { name: string; protocol: string; port: number; desc: string }> = {
  http:  { name: 'HTTP FLOOD',  protocol: 'HTTP/1.1', port: 80,  desc: 'Inundação de requisições HTTP GET/POST' },
  syn:   { name: 'SYN FLOOD',   protocol: 'TCP',      port: 80,  desc: 'Exploração do handshake TCP (half-open)' },
  udp:   { name: 'UDP FLOOD',   protocol: 'UDP',      port: 53,  desc: 'Inundação de pacotes UDP aleatórios' },
  icmp:  { name: 'ICMP FLOOD',  protocol: 'ICMP',     port: 0,   desc: 'Ping of Death / Echo Request flood' },
};

const BOT_IPS = [
  '192.168.1.10', '192.168.1.11', '192.168.1.12', '192.168.1.13',
  '192.168.1.14', '192.168.1.15', '10.0.1.20', '10.0.1.21',
  '10.0.1.22', '10.0.1.23', '10.0.1.24', '10.0.1.25',
  '172.16.0.50', '172.16.0.51', '172.16.0.52', '172.16.0.53',
  '203.0.113.10', '198.51.100.22',
];

const IP_REGEX = /^(\d{1,3}\.){3}\d{1,3}$/;

export function TerminalNew() {
  const [input, setInput] = useState('');
  const [logs, setLogs] = useState<LogEntry[]>([
    { type: 'output',  content: '' },
    { type: 'output',  content: '╔══════════════════════════════════════════════════════════════════╗' },
    { type: 'output',  content: '║           BoNeSi Terminal - DDoS Botnet Simulator               ║' },
    { type: 'output',  content: '║                                                                  ║' },
    { type: 'info',    content: '║   Criador: https://github.com/TaylorReis-lab                    ║' },
    { type: 'info',    content: '║   BoNeSi:  https://github.com/Markus-Go/bonesi                  ║' },
    { type: 'output',  content: '║                                                                  ║' },
    { type: 'warning', content: '║   ⚠  AMBIENTE 100% SIMULADO - FINS EDUCACIONAIS                ║' },
    { type: 'output',  content: '╚══════════════════════════════════════════════════════════════════╝' },
    { type: 'output',  content: '' },
    { type: 'success', content: '[✓] Sistema inicializado' },
    { type: 'success', content: '[✓] 18 bots carregados de bots.txt' },
    { type: 'output',  content: '[i] Digite "help" para ver os comandos disponíveis' },
    { type: 'output',  content: '' },
  ]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [isAttacking, setIsAttacking] = useState(false);
  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const attackIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const { addAttackLog } = useAttackContext();

  // Scroll to bottom whenever logs change
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [logs]);

  // Focus input on click
  const focusInput = () => inputRef.current?.focus();

  const addLog = useCallback((type: LogEntry['type'], content: string) => {
    setLogs(prev => [...prev, { type, content }]);
  }, []);

  const addLogs = useCallback((entries: LogEntry[]) => {
    setLogs(prev => [...prev, ...entries]);
  }, []);

  const runAttack = useCallback((attackType: string, targetIp: string) => {
    const attack = VALID_ATTACKS[attackType];
    if (!attack) return;

    setIsAttacking(true);
    let packetCount = 0;
    let botPhase = 0;
    const totalBots = BOT_IPS.length;
    const rate = 1000;
    const duration = 30;
    const startTime = Date.now();

    // Phase 1: Show bots connecting one by one
    const botInterval = setInterval(() => {
      if (botPhase >= totalBots) {
        clearInterval(botInterval);
        addLog('success', '');
        addLog('success', `[BoNeSi] ✓ Todos os ${totalBots} bots conectados!`);
        addLog('success', `[BoNeSi] ✓ Iniciando envio de pacotes ${attack.protocol}...`);
        addLog('output', `[BoNeSi] Taxa: ${rate} pkt/s | Duração: ${duration}s | Alvo: ${targetIp}:${attack.port}`);
        addLog('output', '');

        // Phase 2: Show packets being sent in real time
        attackIntervalRef.current = setInterval(() => {
          const elapsed = Math.floor((Date.now() - startTime) / 1000);
          const randomBot = BOT_IPS[Math.floor(Math.random() * totalBots)];
          const pktBurst = Math.floor(Math.random() * 300) + 100;
          packetCount += pktBurst;
          const bw = Math.floor(Math.random() * 400) + 200;
          const progress = Math.min(100, Math.floor((elapsed / duration) * 100));

          // Random bot sending packets
          addLog('bot', `[${new Date().toLocaleTimeString()}] ${randomBot} ──► ${targetIp}:${attack.port} | ${pktBurst} pkts | ${bw} Mbps | ${attack.protocol}`);

          // Add to global logs
          addAttackLog({
            id: `atk_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            timestamp: new Date(),
            sourceIp: randomBot,
            targetIp,
            attackType: attack.name,
            bandwidth: bw,
            packetsSent: pktBurst,
            packetsReceived: Math.floor(pktBurst * 0.7),
            errorRate: Math.random() * 0.08,
            duration: elapsed,
            status: 'EM_ANDAMENTO',
            details: {
              method: attackType === 'http' ? 'GET' : undefined,
              protocol: attack.protocol,
              port: attack.port,
            }
          });

          // Progress updates every ~5 seconds
          if (elapsed > 0 && elapsed % 5 === 0) {
            addLog('info', `[BoNeSi] Progresso: ${progress}% | Pacotes: ${packetCount.toLocaleString()} | Tempo: ${elapsed}s/${duration}s`);
          }

          // Attack complete
          if (elapsed >= duration) {
            if (attackIntervalRef.current) clearInterval(attackIntervalRef.current);
            setIsAttacking(false);

            addLog('output', '');
            addLog('success', '╔══════════════════════════════════════════════╗');
            addLog('success', '║          ATAQUE FINALIZADO COM SUCESSO       ║');
            addLog('success', '╚══════════════════════════════════════════════╝');
            addLog('output', '');
            addLog('info', `[BoNeSi] Resumo do Ataque:`);
            addLog('output', `  Tipo:           ${attack.name}`);
            addLog('output', `  Alvo:           ${targetIp}:${attack.port}`);
            addLog('output', `  Protocolo:      ${attack.protocol}`);
            addLog('output', `  Duração:        ${duration}s`);
            addLog('output', `  Bots usados:    ${totalBots}`);
            addLog('output', `  Total pacotes:  ${packetCount.toLocaleString()}`);
            addLog('output', `  Bandwidth med:  ~${Math.floor(packetCount * 0.064 / duration)} Mbps`);
            addLog('output', '');
            addLog('info', '[BoNeSi] Verifique o Dashboard e Logs Detalhados para análise completa');
            addLog('output', '');

            // Final log entry
            addAttackLog({
              id: `atk_final_${Date.now()}`,
              timestamp: new Date(),
              sourceIp: '172.20.0.20',
              targetIp,
              attackType: attack.name,
              bandwidth: Math.floor(packetCount * 0.064 / duration),
              packetsSent: packetCount,
              packetsReceived: Math.floor(packetCount * 0.7),
              errorRate: Math.random() * 0.05,
              duration,
              status: 'SUCESSO',
              details: {
                method: attackType === 'http' ? 'GET' : undefined,
                protocol: attack.protocol,
                port: attack.port,
              }
            });
          }
        }, 800);

        return;
      }

      const ip = BOT_IPS[botPhase];
      addLog('bot', `[Bot ${botPhase + 1}/${totalBots}] ${ip} ──► Conectado ao C&C | Alvo: ${targetIp}`);
      botPhase++;
    }, 120);
  }, [addLog, addAttackLog]);

  const executeCommand = useCallback((cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    addLog('input', `root@bonesi:~$ ${trimmed}`);
    setCommandHistory(prev => [...prev, trimmed]);
    setHistoryIdx(-1);

    const parts = trimmed.split(/\s+/);
    const command = parts[0].toLowerCase();
    const args = parts.slice(1);

    switch (command) {
      case 'help':
        addLogs([
          { type: 'output', content: '' },
          { type: 'info',    content: '═══════════════ COMANDOS DISPONÍVEIS ═══════════════' },
          { type: 'output', content: '' },
          { type: 'success', content: '  ATAQUES DDoS (BoNeSi):' },
          { type: 'output', content: '    attack http <ip>    Ataque HTTP Flood (GET/POST)' },
          { type: 'output', content: '    attack syn  <ip>    Ataque SYN Flood (TCP half-open)' },
          { type: 'output', content: '    attack udp  <ip>    Ataque UDP Flood (pacotes aleatórios)' },
          { type: 'output', content: '    attack icmp <ip>    Ataque ICMP Flood (Ping of Death)' },
          { type: 'output', content: '' },
          { type: 'success', content: '  NAVEGAÇÃO:' },
          { type: 'output', content: '    ls                  Listar arquivos do diretório' },
          { type: 'output', content: '    pwd                 Mostrar diretório atual' },
          { type: 'output', content: '    cat <arquivo>       Ver conteúdo de arquivo' },
          { type: 'output', content: '' },
          { type: 'success', content: '  INFORMAÇÕES:' },
          { type: 'output', content: '    status              Status dos containers Docker' },
          { type: 'output', content: '    targets             Listar alvos disponíveis' },
          { type: 'output', content: '    bots                Listar IPs dos bots carregados' },
          { type: 'output', content: '' },
          { type: 'success', content: '  SISTEMA:' },
          { type: 'output', content: '    clear               Limpar terminal' },
          { type: 'output', content: '    help                Mostrar esta ajuda' },
          { type: 'output', content: '' },
          { type: 'info',    content: '═════════════════════════════════════════════════════' },
          { type: 'output', content: '' },
        ]);
        break;

      case 'attack': {
        if (isAttacking) {
          addLog('error', '[✗] ERRO: Já existe um ataque em andamento! Aguarde finalizar.');
          addLog('output', '');
          break;
        }

        if (args.length < 2) {
          addLog('error', '[✗] ERRO: Uso incorreto do comando.');
          addLog('output', '    Uso: attack <tipo> <ip>');
          addLog('output', '    Tipos válidos: http, syn, udp, icmp');
          addLog('output', '    Exemplo: attack http 172.20.0.10');
          addLog('output', '');
          break;
        }

        const attackType = args[0].toLowerCase();
        const targetIp = args[1];

        // Validate attack type
        if (!VALID_ATTACKS[attackType]) {
          addLog('error', `[✗] ERRO: Tipo de ataque "${args[0]}" NÃO RECONHECIDO!`);
          addLog('output', '');
          addLog('error', '    Tipos de ataque válidos:');
          Object.entries(VALID_ATTACKS).forEach(([key, val]) => {
            addLog('output', `      ${key.padEnd(6)} - ${val.name} (${val.desc})`);
          });
          addLog('output', '');
          addLog('info', '    Uso correto: attack <tipo> <ip>');
          addLog('output', '');
          break;
        }

        // Validate IP
        if (!IP_REGEX.test(targetIp)) {
          addLog('error', `[✗] ERRO: IP "${targetIp}" inválido!`);
          addLog('output', '    Formato esperado: xxx.xxx.xxx.xxx');
          addLog('output', '    Exemplo: attack ${attackType} 172.20.0.10');
          addLog('output', '');
          break;
        }

        const ipParts = targetIp.split('.').map(Number);
        if (ipParts.some(p => p > 255)) {
          addLog('error', `[✗] ERRO: IP "${targetIp}" contém octetos inválidos (>255)!`);
          addLog('output', '');
          break;
        }

        const attack = VALID_ATTACKS[attackType];

        // Valid attack! Show initialization
        addLogs([
          { type: 'output', content: '' },
          { type: 'info',   content: '╔══════════════════════════════════════════════╗' },
          { type: 'info',   content: '║         INICIALIZANDO ATAQUE DDoS           ║' },
          { type: 'info',   content: '╚══════════════════════════════════════════════╝' },
          { type: 'output', content: '' },
          { type: 'success', content: `[BoNeSi] ✓ Tipo de ataque verificado: ${attack.name}` },
          { type: 'success', content: `[BoNeSi] ✓ Alvo validado: ${targetIp}:${attack.port}` },
          { type: 'success', content: `[BoNeSi] ✓ Protocolo: ${attack.protocol}` },
          { type: 'success', content: `[BoNeSi] ✓ Descrição: ${attack.desc}` },
          { type: 'output', content: '' },
          { type: 'info',   content: `[BoNeSi] Carregando ${BOT_IPS.length} bots de bots.txt...` },
          { type: 'output', content: '' },
        ]);

        // Start the attack simulation
        runAttack(attackType, targetIp);
        break;
      }

      case 'bots':
        addLog('output', '');
        addLog('info', '═══════════ BOTS CARREGADOS (bots.txt) ═══════════');
        addLog('output', '');
        BOT_IPS.forEach((ip, i) => {
          addLog('output', `  [${String(i + 1).padStart(2, '0')}] ${ip}`);
        });
        addLog('output', '');
        addLog('info', `  Total: ${BOT_IPS.length} bots disponíveis`);
        addLog('output', '');
        break;

      case 'ls':
        addLogs([
          { type: 'output', content: '' },
          { type: 'info',   content: 'drwxr-xr-x  root  4096  payloads/' },
          { type: 'info',   content: 'drwxr-xr-x  root  4096  logs/' },
          { type: 'info',   content: 'drwxr-xr-x  root  4096  scripts/' },
          { type: 'success', content: '-rwxr-xr-x  root  2048  bonesi' },
          { type: 'output', content: '-rw-r--r--  root   512  bots.txt' },
          { type: 'output', content: '-rw-r--r--  root   256  config.conf' },
          { type: 'output', content: '-rw-r--r--  root   128  targets.txt' },
          { type: 'output', content: '-rwxr-xr-x  root  1024  attack.sh' },
          { type: 'output', content: '' },
        ]);
        break;

      case 'pwd':
        addLog('output', '/opt/bonesi');
        addLog('output', '');
        break;

      case 'cat':
        if (!args[0]) {
          addLog('error', '[✗] Uso: cat <arquivo>');
          addLog('output', '');
        } else if (args[0] === 'bots.txt') {
          addLog('output', '');
          addLog('info', '# Lista de IPs de Bots Simulados');
          BOT_IPS.forEach(ip => addLog('output', ip));
          addLog('output', '');
        } else if (args[0] === 'targets.txt') {
          addLogs([
            { type: 'output', content: '' },
            { type: 'info',   content: '# Alvos Configurados - CyberSim Lab' },
            { type: 'output', content: '172.20.0.10:80     Servidor Web Nginx (Alvo Principal)' },
            { type: 'output', content: '172.20.0.10:443    HTTPS (SSL/TLS)' },
            { type: 'output', content: '192.168.1.100:80   Servidor de Teste 1' },
            { type: 'output', content: '192.168.1.101:80   Servidor de Teste 2' },
            { type: 'output', content: '' },
          ]);
        } else if (args[0] === 'config.conf') {
          addLogs([
            { type: 'output', content: '' },
            { type: 'info',   content: '# Configuração BoNeSi - CyberSim' },
            { type: 'output', content: 'threads    = 50' },
            { type: 'output', content: 'timeout    = 30' },
            { type: 'output', content: 'rate       = 1000' },
            { type: 'output', content: 'duration   = 30' },
            { type: 'output', content: 'bot_file   = bots.txt' },
            { type: 'output', content: 'target     = 172.20.0.10' },
            { type: 'output', content: '' },
          ]);
        } else {
          addLog('error', `[✗] Arquivo "${args[0]}" não encontrado`);
          addLog('output', '');
        }
        break;

      case 'status':
        addLogs([
          { type: 'output',  content: '' },
          { type: 'info',    content: '═══════════ STATUS DOS CONTAINERS ═══════════' },
          { type: 'output',  content: '' },
          { type: 'success', content: '  🟢 ddos_target      172.20.0.10   ONLINE   (Nginx)' },
          { type: 'success', content: '  🟢 ddos_attacker    172.20.0.20   ONLINE   (BoNeSi)' },
          { type: 'success', content: '  🟢 ddos_dashboard   172.20.0.30   ONLINE   (React)' },
          { type: 'output',  content: '' },
          { type: 'info',    content: '  Modo atual: SIMULADO' },
          { type: 'info',    content: `  Ataque em andamento: ${isAttacking ? 'SIM ⚡' : 'NÃO'}` },
          { type: 'output',  content: '' },
          { type: 'info',    content: '════════════════════════════════════════════' },
          { type: 'output',  content: '' },
        ]);
        break;

      case 'targets':
        addLogs([
          { type: 'output',  content: '' },
          { type: 'info',    content: '═══════════ ALVOS DISPONÍVEIS ═══════════' },
          { type: 'output',  content: '' },
          { type: 'success', content: '  Alvo Principal:' },
          { type: 'output',  content: '    IP:      172.20.0.10' },
          { type: 'output',  content: '    Portas:  80, 443' },
          { type: 'output',  content: '    Tipo:    Nginx Web Server' },
          { type: 'warning', content: '    Status:  VULNERÁVEL' },
          { type: 'output',  content: '' },
          { type: 'info',    content: '════════════════════════════════════════════' },
          { type: 'output',  content: '' },
        ]);
        break;

      case 'clear':
        setLogs([]);
        break;

      default:
        addLog('error', `[✗] Comando não reconhecido: "${command}"`);
        addLog('output', '    Digite "help" para ver os comandos disponíveis');
        addLog('output', '');
        break;
    }
  }, [addLog, addLogs, isAttacking, runAttack]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      executeCommand(input);
      setInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIdx = historyIdx < commandHistory.length - 1 ? historyIdx + 1 : historyIdx;
        setHistoryIdx(newIdx);
        setInput(commandHistory[commandHistory.length - 1 - newIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx > 0) {
        const newIdx = historyIdx - 1;
        setHistoryIdx(newIdx);
        setInput(commandHistory[commandHistory.length - 1 - newIdx]);
      } else {
        setHistoryIdx(-1);
        setInput('');
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const cmds = ['attack', 'help', 'status', 'targets', 'bots', 'ls', 'pwd', 'cat', 'clear'];
      const match = cmds.find(c => c.startsWith(input.toLowerCase()));
      if (match) setInput(match + ' ');
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (attackIntervalRef.current) clearInterval(attackIntervalRef.current);
    };
  }, []);

  const getLogColor = (type: LogEntry['type']) => {
    switch (type) {
      case 'input':   return 'text-cyan-400 font-bold';
      case 'error':   return 'text-red-400';
      case 'success': return 'text-green-400';
      case 'info':    return 'text-blue-400';
      case 'bot':     return 'text-yellow-300';
      case 'warning': return 'text-yellow-500';
      default:        return 'text-slate-300';
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-100 flex items-center gap-3">
            <TerminalIcon className="text-green-500" />
            Terminal BoNeSi
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Simulador de ataques DDoS em ambiente controlado
          </p>
        </div>
        {isAttacking && (
          <div className="flex items-center gap-2 px-4 py-2 bg-red-900/40 border border-red-500/50 rounded-lg animate-pulse">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
            <span className="text-red-400 font-mono text-sm font-bold">ATAQUE EM ANDAMENTO</span>
          </div>
        )}
      </div>

      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
        {/* Terminal Header */}
        <div className="bg-slate-900 px-4 py-2.5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 cursor-pointer"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-400 cursor-pointer"></div>
              <div className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-400 cursor-pointer"></div>
            </div>
            <span className="ml-3 text-slate-500 text-xs font-mono">
              root@bonesi:/opt/bonesi — bash
            </span>
          </div>
          <button
            onClick={() => setLogs([])}
            className="p-1.5 hover:bg-slate-800 rounded transition-colors"
            title="Limpar terminal"
          >
            <Trash2 size={14} className="text-slate-500" />
          </button>
        </div>

        {/* Terminal Body */}
        <div
          ref={terminalRef}
          onClick={focusInput}
          className="bg-black p-4 h-[580px] overflow-y-auto font-mono text-[13px] leading-5 cursor-text select-text"
        >
          {logs.map((log, idx) => (
            <div key={idx} className={getLogColor(log.type)}>
              {log.content || '\u00A0'}
            </div>
          ))}

          {/* Current input line (visual) */}
          <div className="flex items-center text-cyan-400 font-bold mt-1">
            <span>root@bonesi:~$&nbsp;</span>
            <span className="border-r-2 border-green-500 animate-pulse">&nbsp;</span>
          </div>
        </div>

        {/* Terminal Input */}
        <form onSubmit={handleSubmit} className="bg-[#0a0a0a] px-4 py-3 flex items-center gap-2 border-t border-slate-800/50">
          <span className="text-cyan-500 font-mono text-sm font-bold shrink-0">root@bonesi:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent text-green-400 font-mono text-sm outline-none caret-green-500"
            placeholder="Digite um comando..."
            autoFocus
            spellCheck={false}
            autoComplete="off"
          />
        </form>
      </div>

      {/* Warning Banner */}
      <div className="bg-yellow-900/20 border border-yellow-700/40 rounded-lg p-4 flex items-start gap-3">
        <AlertTriangle className="text-yellow-500 shrink-0 mt-0.5" size={18} />
        <div>
          <p className="text-yellow-300 text-sm font-semibold">⚠ SIMULAÇÃO EDUCACIONAL</p>
          <p className="text-yellow-200/70 text-xs mt-1">
            Este terminal opera em ambiente 100% simulado. Para ataques reais, use os containers Docker com BoNeSi.
            Veja a documentação para instruções completas.
          </p>
        </div>
      </div>
    </div>
  );
}