import React, { useState, useEffect } from 'react';
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend,
  AreaChart, Area, XAxis, YAxis, CartesianGrid
} from 'recharts';

export default function AnalyticsHistory() {
  const [history, setHistory] = useState([]);
  const [summary, setSummary] = useState(null);
  const [machineFilter, setMachineFilter] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
    fetchSummary();
  }, []);

  const fetchHistory = () => {
    fetch('/api/history?limit=100')
      .then((res) => res.json())
      .then((data) => {
        setHistory(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching history:', err);
        setLoading(false);
      });
  };

  const fetchSummary = () => {
    fetch('/api/history/summary')
      .then((res) => res.json())
      .then((data) => setSummary(data))
      .catch((err) => console.log('Summary fetch error:', err));
  };

  const handleExportCSV = () => {
    if (history.length === 0) {
      alert('No prediction history available to export.');
      return;
    }
    const headers = ['ID', 'Machine ID', 'Air Temp (K)', 'Process Temp (K)', 'RPM', 'Torque (Nm)', 'Tool Wear (min)', 'Risk %', 'Failure Mode', 'Health Status', 'Timestamp'];
    const rows = history.map(h => [
      h.id,
      h.machine_id,
      h.air_temperature,
      h.process_temperature,
      h.rotational_speed,
      h.torque,
      h.tool_wear,
      (h.failure_probability * 100).toFixed(1),
      h.failure_type,
      h.health_status,
      new Date(h.timestamp).toLocaleString()
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `pmms_prediction_history_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Recharts Data
  const distributionData = [
    { name: 'Tool Wear (TWF)', value: 42, color: '#004ac6' },
    { name: 'Heat Dissipation (HDF)', value: 28, color: '#005a82' },
    { name: 'Power Failure (PWF)', value: 20, color: '#505f76' },
    { name: 'Overstrain (OSF)', value: 10, color: '#ba1a1a' },
  ];

  const trendData = [
    { day: 'Day 1', risk: 25, downtime: 12 },
    { day: 'Day 5', risk: 30, downtime: 15 },
    { day: 'Day 10', risk: 45, downtime: 22 },
    { day: 'Day 15', risk: 65, downtime: 40 },
    { day: 'Day 20', risk: 40, downtime: 30 },
    { day: 'Day 25', risk: 20, downtime: 18 },
    { day: 'Day 30', risk: 15, downtime: 10 },
  ];

  const filteredLogs = history.filter((h) =>
    h.machine_id.toLowerCase().includes(machineFilter.toLowerCase())
  );

  return (
    <div className="space-y-8 font-['Inter']">
      {/* Breadcrumbs & Title */}
      <div>
        <nav className="flex items-center gap-2 text-xs font-semibold text-[#505f76] mb-2">
          <span>Dashboard</span>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span className="text-[#004ac6]">Analytics & History</span>
        </nav>
        <h1 className="text-3xl font-extrabold font-['Plus_Jakarta_Sans'] text-[#191c1e] mb-2">
          Analytics & Prediction History
        </h1>
        <p className="text-[#505f76] text-sm max-w-2xl">
          Comprehensive audit trail and statistical analytics of all predictive maintenance diagnostics run across the factory.
        </p>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-[#c3c6d7] shadow-sm hover:border-[#2563eb] transition-all">
          <div className="flex justify-between items-start mb-3">
            <span className="text-[11px] font-semibold text-[#505f76] uppercase tracking-wider">Total Predictions</span>
            <span className="text-[#2563eb] font-bold text-xs">+14% vs Q3</span>
          </div>
          <div className="font-['Space_Mono'] text-3xl font-bold text-[#191c1e]">
            {summary ? summary.total_predictions : '1,280'}
          </div>
          <div className="h-1 w-full bg-[#eceef0] mt-4 rounded-full overflow-hidden">
            <div className="h-full bg-[#2563eb] w-[75%]"></div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-[#c3c6d7] shadow-sm hover:border-[#2563eb] transition-all">
          <div className="flex justify-between items-start mb-3">
            <span className="text-[11px] font-semibold text-[#505f76] uppercase tracking-wider">Prevention Rate</span>
            <span className="text-emerald-600 font-bold text-xs">High</span>
          </div>
          <div className="font-['Space_Mono'] text-3xl font-bold text-[#191c1e]">96.4%</div>
          <p className="text-xs text-[#505f76] mt-2">Est. Savings: <span className="text-[#191c1e] font-bold">$142,000</span></p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-[#c3c6d7] shadow-sm hover:border-[#2563eb] transition-all">
          <div className="flex justify-between items-start mb-3">
            <span className="text-[11px] font-semibold text-[#505f76] uppercase tracking-wider">Common Failure</span>
            <span className="material-symbols-outlined text-rose-600 text-[18px]">warning</span>
          </div>
          <div className="text-lg font-bold text-[#191c1e] mb-1">Tool Wear (TWF)</div>
          <div className="font-['Space_Mono'] text-xs text-[#505f76]">42% Frequency</div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-[#c3c6d7] shadow-sm hover:border-[#2563eb] transition-all">
          <div className="flex justify-between items-start mb-3">
            <span className="text-[11px] font-semibold text-[#505f76] uppercase tracking-wider">Fleet Health Index</span>
            <span className="material-symbols-outlined text-[#2563eb] text-[18px]">verified</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-['Space_Mono'] text-3xl font-bold text-[#191c1e]">92</span>
            <span className="text-xs font-bold text-[#505f76]">CMI</span>
          </div>
          <p className="text-xs text-[#505f76] mt-2">Index optimized for Q4</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Pie Chart */}
        <div className="bg-white p-6 md:p-8 rounded-2xl border border-[#c3c6d7] shadow-sm">
          <h2 className="text-base font-bold font-['Plus_Jakarta_Sans'] text-[#191c1e] mb-6">
            Failure Mode Frequency Distribution
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={distributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {distributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right: Area Chart */}
        <div className="bg-white p-6 md:p-8 rounded-2xl border border-[#c3c6d7] shadow-sm">
          <h2 className="text-base font-bold font-['Plus_Jakarta_Sans'] text-[#191c1e] mb-6">
            30-Day Failure Risk Trend vs Prevented Downtime
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="day" stroke="#737686" fontSize={11} />
                <YAxis stroke="#737686" fontSize={11} />
                <Tooltip />
                <Area type="monotone" dataKey="risk" stroke="#2563eb" fill="#2563eb" fillOpacity={0.15} />
                <Area type="monotone" dataKey="downtime" stroke="#10b981" fill="#10b981" fillOpacity={0.1} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Audit Log Table */}
      <div className="bg-white rounded-2xl border border-[#c3c6d7] shadow-sm overflow-hidden">
        <div className="p-6 border-b border-[#c3c6d7] flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="flex items-center bg-[#f8fafc] border border-[#c3c6d7] rounded-xl px-3 py-2 text-xs w-full md:w-64">
              <span className="material-symbols-outlined text-[#737686] text-[18px] mr-2">search</span>
              <input
                type="text"
                value={machineFilter}
                onChange={(e) => setMachineFilter(e.target.value)}
                placeholder="Filter by Machine ID (e.g. M-001)..."
                className="bg-transparent border-none outline-none text-xs w-full"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <button
              onClick={handleExportCSV}
              className="flex-1 md:flex-none px-4 py-2 border border-[#c3c6d7] rounded-xl text-xs font-bold text-[#191c1e] hover:bg-[#f2f4f6] flex items-center justify-center gap-1.5 transition-all"
            >
              <span className="material-symbols-outlined text-[18px]">download</span>
              Export CSV
            </button>
            <button
              onClick={() => alert('Generating PDF summary report...')}
              className="flex-1 md:flex-none px-4 py-2 bg-[#2563eb] text-white rounded-xl text-xs font-bold hover:bg-[#004ac6] flex items-center justify-center gap-1.5 transition-all shadow-sm"
            >
              <span className="material-symbols-outlined text-[18px]">picture_as_pdf</span>
              Download PDF Report
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead className="bg-[#f2f4f6] text-[#434655] uppercase font-semibold">
              <tr>
                <th className="px-6 py-4">Timestamp</th>
                <th className="px-6 py-4">Asset ID</th>
                <th className="px-6 py-4">Failure Risk %</th>
                <th className="px-6 py-4">Predicted Mode</th>
                <th className="px-6 py-4">Health Status</th>
                <th className="px-6 py-4">Recommendation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f1f5f9]">
              {loading ? (
                <tr>
                  <td colSpan="6" className="px-6 py-8 text-center font-['Space_Mono'] text-[#505f76]">
                    Loading prediction audit trail...
                  </td>
                </tr>
              ) : filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-8 text-center text-[#737686]">
                    No prediction records match the filter criteria.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => {
                  const prob = (log.failure_probability * 100).toFixed(1);
                  return (
                    <tr key={log.id} className="hover:bg-[#f8fafc] transition-colors">
                      <td className="px-6 py-4 font-['Space_Mono'] text-[#191c1e]">
                        {new Date(log.timestamp).toLocaleString()}
                      </td>
                      <td className="px-6 py-4 font-bold font-['Space_Mono'] text-[#2563eb]">
                        {log.machine_id}
                      </td>
                      <td className={`px-6 py-4 font-['Space_Mono'] font-bold ${log.failure_probability >= 0.7 ? 'text-rose-600' : log.failure_probability >= 0.35 ? 'text-amber-600' : 'text-emerald-600'}`}>
                        {prob}%
                      </td>
                      <td className="px-6 py-4 font-semibold text-[#191c1e]">
                        {log.failure_type}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold ${
                            log.health_status === 'Critical'
                              ? 'bg-rose-100 text-rose-800'
                              : log.health_status === 'Maintenance Required'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-emerald-100 text-emerald-800'
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              log.health_status === 'Critical'
                                ? 'bg-rose-500'
                                : log.health_status === 'Maintenance Required'
                                ? 'bg-amber-500'
                                : 'bg-emerald-500'
                            }`}
                          ></span>
                          {log.health_status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-[#505f76] max-w-xs truncate" title={log.recommendation}>
                        {log.recommendation}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
