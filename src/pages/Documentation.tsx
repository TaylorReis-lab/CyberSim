import { ShieldCheck, AlertTriangle, Book, Terminal } from 'lucide-react';

export function Documentation() {
  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="flex items-center gap-4 border-b border-slate-800 pb-6">
        <Book className="h-10 w-10 text-blue-500" />
        <div>
          <h1 className="text-3xl font-bold text-slate-100">Security Documentation</h1>
          <p className="text-slate-400">Understanding the simulated vulnerabilities and attack patterns.</p>
        </div>
      </div>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-red-400 flex items-center gap-2">
          <AlertTriangle className="h-6 w-6" />
          Ataques DDoS (Negação de Serviço Distribuída)
        </h2>
        <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-4">
          <p className="text-slate-300 leading-relaxed">
            Um <strong>ataque DDoS</strong> tenta tornar um serviço online indisponível sobrecarregando-o com tráfego de múltiplas fontes. Este dashboard integra-se com o <strong>BoNeSi</strong> para visualização de testes.
          </p>
          <div className="bg-blue-900/20 border border-blue-500/30 p-4 rounded-lg">
            <h3 className="font-bold text-blue-400 mb-2 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5" />
              Créditos: BoNeSi (Botnet Simulator)
            </h3>
            <p className="text-sm text-slate-300">
              O BoNeSi é uma biblioteca de simulação de botnet capaz de gerar tráfego de rede complexo para testar a resiliência de servidores. 
              Criado por <strong>Markus-Go</strong>. Repositório: <a href="https://github.com/Markus-Go/bonesi" className="text-blue-400 underline" target="_blank">Markus-Go/bonesi</a>.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div className="bg-slate-900 p-4 rounded-lg">
              <h3 className="font-bold text-slate-200 mb-2">Tipos Comuns</h3>
              <ul className="list-disc list-inside text-sm text-slate-400 space-y-1">
                <li><strong>UDP Flood:</strong> Inunda portas aleatórias em um host remoto.</li>
                <li><strong>SYN Flood:</strong> Consome recursos do servidor deixando conexões TCP semi-abertas.</li>
                <li><strong>HTTP Flood:</strong> Requisições HTTP GET ou POST projetadas para exaurir recursos.</li>
              </ul>
            </div>
            <div className="bg-slate-900 p-4 rounded-lg">
              <h3 className="font-bold text-slate-200 mb-2">Mitigation Strategies</h3>
              <ul className="list-disc list-inside text-sm text-slate-400 space-y-1">
                <li>Rate Limiting</li>
                <li>Web Application Firewalls (WAF)</li>
                <li>Anycast Network Diffusion</li>
                <li>Blackhole Routing</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-yellow-400 flex items-center gap-2">
          <Terminal className="h-6 w-6" />
          SQL Injection (SQLi)
        </h2>
        <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-4">
          <p className="text-slate-300 leading-relaxed">
            <strong>SQL Injection</strong> is a code injection technique where an attacker executes malicious SQL statements that control a web application's database server.
          </p>
          
          <div className="bg-slate-900 p-4 rounded-lg border-l-4 border-yellow-500">
            <h3 className="font-bold text-yellow-400 mb-2">Why does it happen?</h3>
            <p className="text-sm text-slate-400">
              It occurs when user input is incorrectly filtered or unsanitized and is directly concatenated into a SQL query string.
            </p>
            <div className="mt-3 bg-black p-3 rounded font-mono text-xs text-slate-300">
              <span className="text-red-400">VULNERABLE:</span><br/>
              <code>const query = "SELECT * FROM users WHERE name = '" + userInput + "'";</code>
            </div>
            <div className="mt-2 bg-black p-3 rounded font-mono text-xs text-slate-300">
              <span className="text-green-400">SECURE:</span><br/>
              <code>const query = "SELECT * FROM users WHERE name = ?"; // Parameterized</code>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-green-400 flex items-center gap-2">
          <ShieldCheck className="h-6 w-6" />
          Best Practices Summary
        </h2>
        <div className="bg-slate-950 p-6 rounded-xl border border-slate-800">
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <div className="h-6 w-6 rounded-full bg-green-500/20 flex items-center justify-center shrink-0 mt-0.5">
                <span className="text-green-500 font-bold text-xs">1</span>
              </div>
              <p className="text-slate-300"><strong>Never trust user input.</strong> Always validate and sanitize data on both client and server sides.</p>
            </li>
            <li className="flex items-start gap-3">
              <div className="h-6 w-6 rounded-full bg-green-500/20 flex items-center justify-center shrink-0 mt-0.5">
                <span className="text-green-500 font-bold text-xs">2</span>
              </div>
              <p className="text-slate-300"><strong>Use Prepared Statements.</strong> This is the most effective defense against SQL injection.</p>
            </li>
            <li className="flex items-start gap-3">
              <div className="h-6 w-6 rounded-full bg-green-500/20 flex items-center justify-center shrink-0 mt-0.5">
                <span className="text-green-500 font-bold text-xs">3</span>
              </div>
              <p className="text-slate-300"><strong>Least Privilege Principle.</strong> Database accounts used by web apps should only have the permissions necessary for their function.</p>
            </li>
            <li className="flex items-start gap-3">
              <div className="h-6 w-6 rounded-full bg-green-500/20 flex items-center justify-center shrink-0 mt-0.5">
                <span className="text-green-500 font-bold text-xs">4</span>
              </div>
              <p className="text-slate-300"><strong>Monitor Traffic.</strong> Use tools to detect abnormal traffic patterns indicative of DDoS attacks.</p>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
