import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AttackProvider } from './contexts/AttackContext';
import { Layout } from './components/Layout';
import { DashboardNew } from './pages/DashboardNew';
import { TerminalNew } from './pages/TerminalNew';
import { DetailedLogs } from './pages/DetailedLogs';
import { VulnerableDB } from './pages/VulnerableDB';
import { Documentation } from './pages/Documentation';
import { Sobre } from './pages/Sobre';

export function App() {
  return (
    <AttackProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<DashboardNew />} />
            <Route path="terminal" element={<TerminalNew />} />
            <Route path="logs-detalhados" element={<DetailedLogs />} />
            <Route path="vulnerable-db" element={<VulnerableDB />} />
            <Route path="documentation" element={<Documentation />} />
            <Route path="sobre" element={<Sobre />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AttackProvider>
  );
}
