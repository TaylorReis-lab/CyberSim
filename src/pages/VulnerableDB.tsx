import React, { useState } from 'react';
import { VULNERABLE_DB_DATA, SQL_INJECTION_EXAMPLES } from '@/data/mockData';
import { Search, Database, AlertTriangle, Lock, Unlock } from 'lucide-react';

export function VulnerableDB() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(VULNERABLE_DB_DATA);
  const [simulatedSql, setSimulatedSql] = useState("SELECT * FROM users WHERE username LIKE '%...%'");

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    
    // Naive simulation of filtering
    if (val === '') {
      setResults(VULNERABLE_DB_DATA);
      setSimulatedSql("SELECT * FROM users");
      return;
    }

    // SIMULATE SQL INJECTION VULNERABILITY (Purely visual)
    if (val.includes("' OR '1'='1")) {
      setResults(VULNERABLE_DB_DATA); // Show all
      setSimulatedSql(`SELECT * FROM users WHERE username = '${val}'`);
    } else {
      setResults(VULNERABLE_DB_DATA.filter(u => u.username.includes(val) || u.email.includes(val)));
      setSimulatedSql(`SELECT * FROM users WHERE username LIKE '%${val}%'`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-100 flex items-center gap-2">
            <Database className="text-red-500" />
            Banco de Dados Vulnerável
          </h1>
          <p className="text-slate-400 mt-2">
            Esta seção simula um banco de dados com uma vulnerabilidade de Injeção SQL.
            Tente digitar <code className="bg-slate-800 px-1 py-0.5 rounded text-yellow-400">' OR '1'='1</code> na caixa de busca.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Search & Simulation Panel */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 shadow-xl">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
              <input
                type="text"
                value={query}
                onChange={handleSearch}
                placeholder="Buscar por usuário..."
                className="w-full bg-slate-900 border border-slate-700 text-slate-100 pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-red-500 transition-colors font-mono"
              />
            </div>
            
            <div className="mt-4 p-4 bg-black/50 rounded-lg border border-slate-800">
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">Execução de Query Backend (Simulada)</p>
              <code className="text-green-400 font-mono text-sm break-all">
                {simulatedSql}
              </code>
            </div>
          </div>

          <div className="bg-slate-950 border border-red-900/30 rounded-xl overflow-hidden shadow-xl">
            <div className="p-4 bg-red-950/20 border-b border-red-900/30 flex items-center justify-between">
              <h2 className="font-semibold text-red-400 flex items-center gap-2">
                <AlertTriangle size={18} />
                Dados de Usuários Vazados
              </h2>
              <span className="text-xs text-red-400/70">CONFIDENCIAL</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left text-slate-400">
                <thead className="text-xs text-slate-500 uppercase bg-slate-900/50 border-b border-slate-800">
                  <tr>
                    <th className="px-6 py-3">ID</th>
                    <th className="px-6 py-3">Usuário</th>
                    <th className="px-6 py-3">Email</th>
                    <th className="px-6 py-3">Hash Senha (MD5)</th>
                    <th className="px-6 py-3">Admin?</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((user) => (
                    <tr key={user.id} className="border-b border-slate-800 hover:bg-slate-900/30">
                      <td className="px-6 py-4 font-mono">{user.id}</td>
                      <td className="px-6 py-4 text-slate-200">{user.username}</td>
                      <td className="px-6 py-4">{user.email}</td>
                      <td className="px-6 py-4 font-mono text-yellow-600/80 blur-[2px] hover:blur-none transition-all cursor-crosshair select-all">
                        {user.passwordHash}
                      </td>
                      <td className="px-6 py-4">
                        {user.isAdmin ? (
                          <span className="flex items-center gap-1 text-red-400 font-bold">
                            <Unlock size={14} /> YES
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 text-slate-600">
                            <Lock size={14} /> NO
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                  {results.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-6 py-8 text-center text-slate-500">
                        No results found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Educational Sidebar */}
        <div className="space-y-6">
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 shadow-xl">
            <h3 className="text-lg font-semibold text-slate-200 mb-4">Attack Payloads</h3>
            <div className="space-y-4">
              {SQL_INJECTION_EXAMPLES.map((example, idx) => (
                <div key={idx} className="p-4 bg-slate-900 rounded-lg border border-slate-800">
                  <h4 className="font-bold text-red-400 text-sm mb-1">{example.title}</h4>
                  <code className="block bg-black px-2 py-1.5 rounded text-yellow-400 font-mono text-xs mb-2">
                    {example.payload}
                  </code>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {example.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-blue-950/20 border border-blue-900/30 p-6 rounded-xl">
            <h3 className="text-blue-400 font-bold mb-2">How to Fix This?</h3>
            <p className="text-sm text-blue-200/70 mb-4">
              Never concatenate user input directly into SQL queries.
            </p>
            <ul className="list-disc list-inside text-sm text-slate-400 space-y-2">
              <li>Use <strong>Prepared Statements</strong> (Parameterized Queries).</li>
              <li>Use an <strong>ORM</strong> (Object Relational Mapper) like Prisma, TypeORM, or Sequelize.</li>
              <li>Validate and sanitize all user inputs.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
