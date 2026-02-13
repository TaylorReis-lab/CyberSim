import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, Database, BookOpen, ShieldAlert, Activity, Github, Terminal as TerminalIcon, FileText, Info } from 'lucide-react';
import { cn } from '../utils/cn';

export function Layout() {
  return (
    <div className="flex h-screen bg-slate-900 text-slate-100 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-950 border-r border-slate-800 flex flex-col shrink-0">
        <div className="p-5 border-b border-slate-800 flex items-center gap-3">
          <ShieldAlert className="h-8 w-8 text-red-500" />
          <h1 className="text-xl font-bold tracking-wider text-red-500">CYBER<span className="text-slate-100">SIM</span></h1>
        </div>
        
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          <NavItem to="/" icon={<LayoutDashboard size={18} />} label="Dashboard" />
          <NavItem to="/terminal" icon={<TerminalIcon size={18} />} label="Terminal BoNeSi" />
          <NavItem to="/logs-detalhados" icon={<FileText size={18} />} label="Logs Detalhados" />
          <NavItem to="/vulnerable-db" icon={<Database size={18} />} label="Banco Vulnerável" />
          <NavItem to="/documentation" icon={<BookOpen size={18} />} label="Documentação" />
          <NavItem to="/sobre" icon={<Info size={18} />} label="Sobre o Projeto" />
        </nav>

        <div className="p-4 border-t border-slate-800 space-y-3">
          <div className="flex items-center gap-2 text-slate-400 text-xs">
            <Activity className="h-3.5 w-3.5 animate-pulse text-green-500" />
            <span>Status: <span className="text-green-500 font-semibold">ONLINE</span></span>
          </div>
          
          <a 
            href="https://github.com/TaylorReis-lab" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-slate-400 hover:text-slate-200 text-xs transition-colors"
          >
            <Github size={13} />
            <span className="font-mono">TaylorReis-lab</span>
          </a>

          {/* Tecnologias Usadas */}
          <div className="pt-3 border-t border-slate-800 space-y-2">
            <p className="text-[10px] text-slate-600 uppercase tracking-widest font-semibold">Criado com</p>
            <div className="flex flex-wrap gap-1">
              <TechTag name="React" color="bg-blue-500/15 text-blue-400" />
              <TechTag name="TypeScript" color="bg-blue-600/15 text-blue-300" />
              <TechTag name="Vite" color="bg-purple-500/15 text-purple-400" />
              <TechTag name="Tailwind" color="bg-cyan-500/15 text-cyan-400" />
              <TechTag name="Recharts" color="bg-green-500/15 text-green-400" />
              <TechTag name="Docker" color="bg-sky-500/15 text-sky-400" />
              <TechTag name="BoNeSi" color="bg-red-500/15 text-red-400" />
            </div>
            <p className="text-[10px] text-slate-600 text-center mt-2 italic">CyberSim v1.0</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto bg-slate-900">
        <div className="p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

function NavItem({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          "flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 text-sm",
          isActive
            ? "bg-red-500/10 text-red-500 border border-red-500/20 shadow-[0_0_12px_rgba(239,68,68,0.15)]"
            : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
        )
      }
    >
      {icon}
      <span className="font-medium">{label}</span>
    </NavLink>
  );
}

function TechTag({ name, color }: { name: string; color: string }) {
  return (
    <span className={`px-1.5 py-0.5 text-[10px] rounded font-mono ${color}`}>
      {name}
    </span>
  );
}
