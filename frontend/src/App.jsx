import React, { useState, useEffect } from 'react';
import { Activity, Cpu, AlertTriangle, CheckCircle, RefreshCw, Server } from 'lucide-react';

function App() {
  const [apiStatus, setApiStatus] = useState('checking');
  const [kpis, setKpis] = useState(null);

  useEffect(() => {
    fetch('/api/health')
      .then(res => res.json())
      .then(data => setApiStatus(data.status === 'healthy' ? 'online' : 'error'))
      .catch(() => setApiStatus('offline'));

    fetch('/api/history/summary')
      .then(res => res.json())
      .then(data => setKpis(data))
      .catch(err => console.log('Backend history not loaded yet', err));
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-cyan-500/10 border border-cyan-500/30 rounded-lg">
            <Activity className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-wide text-white">Predictive Maintenance Management System</h1>
            <p className="text-xs text-slate-400">Industry 4.0 Industrial Telemetry & Machine Health Analytics</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <span className="flex items-center text-xs px-3 py-1.5 rounded-full border border-slate-700 bg-slate-800 text-slate-300">
            <Server className="w-3.5 h-3.5 mr-1.5" />
            API Status: 
            <span className={`ml-1.5 font-medium ${
              apiStatus === 'online' ? 'text-emerald-400' :
              apiStatus === 'checking' ? 'text-amber-400 animate-pulse' : 'text-rose-400'
            }`}>
              ● {apiStatus.toUpperCase()}
            </span>
          </span>
        </div>
      </header>

      {/* Main Content Skeleton Placeholder */}
      <main className="flex-1 p-8 max-w-7xl mx-auto w-full flex flex-col gap-6">
        {/* Status Banner */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 bg-cyan-950/60 border border-cyan-800/50 px-2.5 py-1 rounded">
              Foundation Built & Ready
            </span>
            <h2 className="text-2xl font-bold mt-2 text-white">PMMS Project Scaffold Complete</h2>
            <p className="text-slate-400 text-sm mt-1">
              Backend FastAPI ML server & Database ready. Frontend Vite + React + Tailwind CSS foundation established.
            </p>
          </div>
        </div>

        {/* Fleet KPI Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <div className="flex items-center justify-between text-slate-400 text-sm">
              <span>Total Predictions</span>
              <Cpu className="w-4 h-4 text-cyan-400" />
            </div>
            <p className="text-3xl font-extrabold mt-2 text-white">{kpis ? kpis.total_predictions : '—'}</p>
            <p className="text-xs text-slate-500 mt-1">Seeded telemetry logs</p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <div className="flex items-center justify-between text-slate-400 text-sm">
              <span>Healthy Fleet</span>
              <CheckCircle className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-3xl font-extrabold mt-2 text-emerald-400">{kpis ? kpis.healthy : '—'}</p>
            <p className="text-xs text-slate-500 mt-1">Normal operating range</p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <div className="flex items-center justify-between text-slate-400 text-sm">
              <span>Maintenance Req.</span>
              <RefreshCw className="w-4 h-4 text-amber-400" />
            </div>
            <p className="text-3xl font-extrabold mt-2 text-amber-400">{kpis ? kpis.maintenance_required : '—'}</p>
            <p className="text-xs text-slate-500 mt-1">Scheduled service needed</p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <div className="flex items-center justify-between text-slate-400 text-sm">
              <span>Critical Status</span>
              <AlertTriangle className="w-4 h-4 text-rose-400" />
            </div>
            <p className="text-3xl font-extrabold mt-2 text-rose-400">{kpis ? kpis.critical : '—'}</p>
            <p className="text-xs text-slate-500 mt-1">High failure risk alerts</p>
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-800/80 bg-slate-900/30 px-6 py-4 text-center text-xs text-slate-500">
        PMMS Baseline Foundation • Ready for Stitch AI UI/UX Design Phase
      </footer>
    </div>
  );
}

export default App;
