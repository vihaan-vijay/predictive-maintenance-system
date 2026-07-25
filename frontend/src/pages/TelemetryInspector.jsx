import React, { useState, useEffect } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';

export default function TelemetryInspector() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const machineId = searchParams.get('machine_id') || 'M-001';
  const [machine, setMachine] = useState(null);

  useEffect(() => {
    fetch(`/api/machines/${machineId}`)
      .then(res => res.json())
      .then(data => setMachine(data))
      .catch(() => setMachine({ machine_id: machineId, name: 'CNC Mill Alpha', machine_type: 'H', location: 'Floor A — Bay 1' }));
  }, [machineId]);

  return (
    <div className="space-y-8 font-['Inter']">
      {/* Breadcrumbs & Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <nav className="flex items-center gap-2 text-xs font-semibold text-[#505f76]">
          <Link to="/dashboard" className="hover:text-[#004ac6]">Dashboard</Link>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <Link to="/fleet" className="hover:text-[#004ac6]">Fleet Directory</Link>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span className="text-[#191c1e] font-bold">{machine ? machine.name : machineId} Inspector</span>
        </nav>

        <Link
          to="/fleet"
          className="flex items-center gap-1.5 text-xs font-bold text-[#004ac6] hover:underline"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          Back to Fleet Directory
        </Link>
      </div>

      {/* Summary Banner */}
      <section className="bg-white rounded-2xl border border-[#c3c6d7] p-6 md:p-8 shadow-sm flex flex-col lg:flex-row gap-8 items-start">
        <div className="w-full lg:w-72 aspect-square bg-[#f8fafc] rounded-xl overflow-hidden relative border border-[#c3c6d7] flex flex-col items-center justify-center p-6">
          <div className="w-28 h-28 rounded-full bg-[#2563eb]/10 border border-[#2563eb]/30 flex items-center justify-center mb-3">
            <span className="material-symbols-outlined text-[#2563eb] text-[56px]">
              precision_manufacturing
            </span>
          </div>
          <span className="font-['Space_Mono'] text-xs font-bold text-[#434655]">#{machineId}</span>
          <div className="absolute top-3 right-3 bg-[#2563eb]/10 backdrop-blur-md px-3 py-1 rounded-full border border-[#2563eb]/20">
            <span className="text-[10px] text-[#2563eb] font-bold uppercase tracking-widest">Active Scan</span>
          </div>
        </div>

        <div className="flex-1 flex flex-col justify-between gap-6 w-full">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <h1 className="text-2xl font-bold font-['Plus_Jakarta_Sans'] text-[#191c1e]">
                {machine ? machine.name : 'CNC Mill Alpha'} ({machineId})
              </h1>
              <span className="bg-[#2563eb]/10 text-[#2563eb] px-3 py-1 rounded-md font-['Space_Mono'] text-xs font-bold">
                ZEUS CLASS
              </span>
            </div>

            <div className="flex flex-wrap gap-3 mt-4">
              <div className="flex items-center gap-2 bg-[#f2f4f6] py-2 px-3.5 rounded-xl border border-[#c3c6d7]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#10b981] animate-pulse"></span>
                <span className="text-xs font-bold">Healthy (98% CMI)</span>
              </div>
              <div className="flex items-center gap-2 bg-[#f2f4f6] py-2 px-3.5 rounded-xl border border-[#c3c6d7]">
                <span className="material-symbols-outlined text-[#737686] text-[18px]">location_on</span>
                <span className="text-xs">{machine ? machine.location : 'Floor A'}</span>
              </div>
              <div className="flex items-center gap-2 bg-[#f2f4f6] py-2 px-3.5 rounded-xl border border-[#c3c6d7]">
                <span className="material-symbols-outlined text-[#737686] text-[18px]">schedule</span>
                <span className="text-xs">Runtime: 148 Hours</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              onClick={() => alert('Exporting full sensor telemetry log CSV...')}
              className="flex items-center justify-center gap-2 py-3.5 px-6 border border-[#c3c6d7] rounded-xl text-xs font-bold text-[#191c1e] hover:bg-[#f2f4f6] transition-all"
            >
              <span className="material-symbols-outlined text-[18px]">download</span>
              Download Sensor Log
            </button>
            <button
              onClick={() => navigate('/studio')}
              className="flex items-center justify-center gap-2 py-3.5 px-6 bg-[#2563eb] text-white rounded-xl text-xs font-bold hover:bg-[#004ac6] shadow-md transition-all"
            >
              Launch Diagnostic Studio
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>
        </div>
      </section>

      {/* Telemetry Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Thermal Differential */}
        <div className="bg-white rounded-2xl border border-[#c3c6d7] p-6 shadow-sm space-y-4">
          <div className="flex justify-between items-start">
            <span className="text-xs uppercase font-semibold text-[#737686] tracking-wider">Thermal Differential</span>
            <span className="material-symbols-outlined text-[#2563eb]">thermostat</span>
          </div>
          <div className="space-y-1">
            <div className="flex items-baseline justify-between text-xs">
              <span className="text-[#737686]">Air Temp (T_air)</span>
              <span className="font-['Space_Mono'] text-lg font-bold text-[#191c1e]">298.1 K</span>
            </div>
            <div className="flex items-baseline justify-between text-xs">
              <span className="text-[#737686]">Process Temp (T_proc)</span>
              <span className="font-['Space_Mono'] text-lg font-bold text-[#2563eb]">308.6 K</span>
            </div>
          </div>
          <div className="h-12 border-t border-[#f1f5f9] pt-2">
            <svg className="w-full h-full" viewBox="0 0 200 40">
              <path d="M0 30 Q 50 10 100 25 T 200 15" fill="none" stroke="#2563eb" strokeWidth="2" />
              <path d="M0 35 Q 55 15 105 30 T 200 25" fill="none" stroke="#94a3b8" strokeWidth="2" />
            </svg>
          </div>
        </div>

        {/* Mechanical Load */}
        <div className="bg-white rounded-2xl border border-[#c3c6d7] p-6 shadow-sm space-y-4">
          <div className="flex justify-between items-start">
            <span className="text-xs uppercase font-semibold text-[#737686] tracking-wider">Mechanical Load</span>
            <span className="material-symbols-outlined text-[#2563eb]">speed</span>
          </div>
          <div className="space-y-1">
            <div className="flex items-baseline justify-between text-xs">
              <span className="text-[#737686]">Rotational Speed</span>
              <span className="font-['Space_Mono'] text-lg font-bold text-[#191c1e]">1551 RPM</span>
            </div>
            <div className="flex items-baseline justify-between text-xs">
              <span className="text-[#737686]">Torque</span>
              <span className="font-['Space_Mono'] text-lg font-bold text-[#191c1e]">42.8 Nm</span>
            </div>
          </div>
          <div className="h-12 border-t border-[#f1f5f9] pt-2 flex items-center justify-between text-[10px] text-[#737686] font-['Space_Mono']">
            <span>Power Output: 6.9 kW</span>
            <span className="text-emerald-600 font-bold">● IN RANGE</span>
          </div>
        </div>

        {/* Tool Wear */}
        <div className="bg-white rounded-2xl border border-[#c3c6d7] p-6 shadow-sm space-y-4">
          <div className="flex justify-between items-start">
            <span className="text-xs uppercase font-semibold text-[#737686] tracking-wider">Tool Wear</span>
            <span className="material-symbols-outlined text-[#2563eb]">build</span>
          </div>
          <div>
            <span className="font-['Space_Mono'] text-xl font-bold text-[#191c1e]">0 / 250</span>
            <span className="text-xs text-[#737686] block mt-0.5">minutes operating wear</span>
          </div>
          <div className="space-y-2">
            <div className="h-2 w-full bg-[#eceef0] rounded-full overflow-hidden">
              <div className="bg-[#2563eb] h-full w-[0%]"></div>
            </div>
            <div className="flex justify-between items-center text-[10px] font-['Space_Mono']">
              <span className="text-[#2563eb] font-bold">NEW INSERT</span>
              <span className="text-[#737686]">250m rem.</span>
            </div>
          </div>
        </div>

        {/* Vibration & Spindle */}
        <div className="bg-white rounded-2xl border border-[#c3c6d7] p-6 shadow-sm space-y-4">
          <div className="flex justify-between items-start">
            <span className="text-xs uppercase font-semibold text-[#737686] tracking-wider">Vibration & Spindle</span>
            <span className="material-symbols-outlined text-[#2563eb]">analytics</span>
          </div>
          <div className="space-y-1">
            <div className="flex items-baseline justify-between text-xs">
              <span className="text-[#737686]">Peak Amplitude</span>
              <span className="font-['Space_Mono'] text-lg font-bold text-[#191c1e]">0.24 mm/s</span>
            </div>
            <div className="flex items-baseline justify-between text-xs">
              <span className="text-[#737686]">Spindle Load</span>
              <span className="font-['Space_Mono'] text-lg font-bold text-[#191c1e]">4.8 kW</span>
            </div>
          </div>
          <div className="h-12 border-t border-[#f1f5f9] pt-2 flex items-center justify-center gap-1">
            {[40, 70, 50, 90, 60, 30, 80, 45, 65, 55].map((h, i) => (
              <div
                key={i}
                className="w-1 bg-[#2563eb] rounded-full transition-all animate-pulse"
                style={{ height: `${h}%`, animationDelay: `${i * 0.15}s` }}
              ></div>
            ))}
          </div>
        </div>
      </section>

      {/* Operational History Table */}
      <section className="bg-white rounded-2xl border border-[#c3c6d7] shadow-sm overflow-hidden">
        <div className="p-6 border-b border-[#c3c6d7] flex justify-between items-center">
          <h2 className="text-lg font-bold font-['Plus_Jakarta_Sans'] text-[#191c1e]">
            Operational Telemetry Log
          </h2>
          <span className="text-xs text-[#737686] font-['Space_Mono']">Real-time Sync</span>
        </div>
        <div className="overflow-x-auto">
          <table class="w-full text-left border-collapse text-xs">
            <thead className="bg-[#f2f4f6] text-[#434655] uppercase font-semibold">
              <tr>
                <th className="px-6 py-3.5">Timestamp</th>
                <th className="px-6 py-3.5">Event Type</th>
                <th className="px-6 py-3.5">Health Status</th>
                <th className="px-6 py-3.5">Technician / Source</th>
                <th className="px-6 py-3.5">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f1f5f9]">
              <tr className="hover:bg-[#f8fafc]">
                <td className="px-6 py-4 font-['Space_Mono']">2026-07-25 13:00</td>
                <td className="px-6 py-4 font-bold text-[#191c1e]">System Self-Diagnostic</td>
                <td className="px-6 py-4 text-emerald-600 font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Healthy
                </td>
                <td className="px-6 py-4">Automated (System)</td>
                <td className="px-6 py-4 text-[#737686]">CMI = 98%. All 5 sensor streams nominal.</td>
              </tr>
              <tr className="hover:bg-[#f8fafc]">
                <td className="px-6 py-4 font-['Space_Mono']">2026-07-24 16:45</td>
                <td className="px-6 py-4 font-bold text-[#191c1e]">Preventive Calibration</td>
                <td className="px-6 py-4 text-[#2563eb] font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#2563eb]"></span> Operational
                </td>
                <td className="px-6 py-4">J. Sterling (Lead Tech)</td>
                <td className="px-6 py-4 text-[#737686]">Spindle alignment checked. Tolerance &lt; 0.01mm.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
