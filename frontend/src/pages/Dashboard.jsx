import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    fetch('/api/history/summary')
      .then(res => res.json())
      .then(data => setSummary(data))
      .catch(err => console.log('Summary fetch note:', err));
  }, []);

  return (
    <div className="space-y-6">
      {/* Top Row: CMI Hero & Machine Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* CMI Hero Card (Top Left) */}
        <section className="lg:col-span-4 bg-white rounded-2xl border border-[#c3c6d7] p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-xs uppercase font-semibold tracking-wider text-[#737686] mb-1">
                  Condition Monitoring Index
                </h2>
                <div className="text-4xl font-extrabold font-['Space_Mono'] text-[#004ac6] leading-none">
                  98 CMI
                </div>
              </div>
              <div className="px-3 py-1 bg-green-100 text-green-700 rounded-full flex items-center gap-1.5 text-xs font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                Normal
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-[#434655]">30-Day Health Spectrum</span>
                  <span className="text-[#2563eb] font-bold">+2.4% vs LY</span>
                </div>
                <div className="flex items-end gap-1 h-20 px-1 bg-[#f8fafc] rounded-xl p-2 border border-[#f1f5f9]">
                  {[60, 55, 70, 65, 85, 90, 80, 95, 98, 40, 50, 88].map((val, idx) => (
                    <div
                      key={idx}
                      className="w-full bg-[#2563eb] rounded-sm transition-all hover:bg-[#004ac6]"
                      style={{ height: `${val}%`, opacity: val > 80 ? 1 : 0.4 }}
                      title={`Day ${idx + 1}: ${val}% Index`}
                    ></div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-[#c3c6d7]">
            <div>
              <div className="text-xs text-[#737686] mb-1">Total Predictions</div>
              <div className="font-['Space_Mono'] text-lg font-bold text-[#191c1e]">
                {summary ? summary.total_predictions : '1,280'}
              </div>
            </div>
            <div>
              <div className="text-xs text-[#737686] mb-1">Active Sensors</div>
              <div className="font-['Space_Mono'] text-lg font-bold text-[#191c1e]">15 Sensors</div>
            </div>
          </div>
        </section>

        {/* Machine Inspector Card (Top Right) */}
        <section className="lg:col-span-8 bg-white rounded-2xl border border-[#c3c6d7] p-6 md:p-8 shadow-sm flex flex-col md:flex-row gap-6">
          <div className="flex-1 space-y-5">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-2xl font-bold font-['Plus_Jakarta_Sans'] text-[#191c1e]">
                  CNC Mill Alpha (M-001)
                </h2>
                <p className="text-[#434655] text-sm mt-0.5">
                  94% Healthy • Last serviced 4d ago
                </p>
              </div>
              <Link
                to="/inspector"
                className="p-2 border border-[#c3c6d7] rounded-xl hover:bg-[#f2f4f6] transition-colors"
                title="View Inspector"
              >
                <span className="material-symbols-outlined text-[20px]">launch</span>
              </Link>
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-[#eceef0] rounded-full text-xs font-semibold text-[#737686] border border-[#c3c6d7]">
                ASSET: #M-001
              </span>
              <span className="px-3 py-1 bg-[#eceef0] rounded-full text-xs font-semibold text-[#737686] border border-[#c3c6d7]">
                TYPE: H-Speed Mill
              </span>
              <span className="px-3 py-1 bg-[#eceef0] rounded-full text-xs font-semibold text-[#737686] border border-[#c3c6d7]">
                LOCATION: Floor A
              </span>
            </div>

            <div className="border-b border-[#c3c6d7] flex gap-6 text-xs font-bold">
              <button className="pb-2 text-[#2563eb] border-b-2 border-[#2563eb]">Thermal</button>
              <button className="pb-2 text-[#434655] hover:text-[#2563eb]">Motor</button>
              <button className="pb-2 text-[#434655] hover:text-[#2563eb]">Tool Wear</button>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="bg-[#f2f4f6] rounded-xl p-3.5 border border-[#c3c6d7]">
                <div className="text-xs text-[#737686] mb-1">Process Temp</div>
                <div className="font-['Space_Mono'] text-base font-bold">308.6 K</div>
              </div>
              <div className="bg-[#f2f4f6] rounded-xl p-3.5 border border-[#c3c6d7]">
                <div className="text-xs text-[#737686] mb-1">Torque</div>
                <div className="font-['Space_Mono'] text-base font-bold">42.8 Nm</div>
              </div>
              <div className="bg-[#2563eb] rounded-xl p-3.5 text-white shadow-md">
                <div className="text-xs text-white/80 mb-1">Speed</div>
                <div className="font-['Space_Mono'] text-base font-bold">1551 RPM</div>
              </div>
            </div>
          </div>

          <div className="w-full md:w-72 bg-[#f7f9fb] rounded-xl overflow-hidden border border-[#c3c6d7] flex flex-col items-center justify-center p-4 relative min-h-[240px]">
            <div className="w-24 h-24 rounded-full bg-[#2563eb]/10 border border-[#2563eb]/30 flex items-center justify-center mb-3">
              <span className="material-symbols-outlined text-[#2563eb] text-[48px]">
                precision_manufacturing
              </span>
            </div>
            <span className="font-bold text-sm text-[#191c1e]">CNC Mill Alpha</span>
            <span className="text-xs text-[#505f76] font-['Space_Mono'] mt-1">Status: OPERATIONAL</span>
            <div className="mt-3 bg-white px-3 py-1 rounded-full border border-[#c3c6d7] text-[10px] font-['Space_Mono'] text-[#737686]">
              TELEMETRY_FEED_ONLINE
            </div>
          </div>
        </section>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Tool Analysis Card */}
        <div className="bg-white rounded-2xl border border-[#c3c6d7] p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xs uppercase font-semibold text-[#737686] mb-1">
                  Tool Analysis
                </h3>
                <div className="text-lg font-bold font-['Plus_Jakarta_Sans'] text-[#191c1e]">
                  Carbide Insert #1
                </div>
              </div>
              <span className="material-symbols-outlined text-[#737686]">analytics</span>
            </div>

            <div className="h-32 rounded-xl bg-[#f8fafc] border border-[#c3c6d7] mb-4 flex items-center justify-center">
              <div className="text-center p-4">
                <span className="material-symbols-outlined text-[#2563eb] text-[36px] mb-1">build</span>
                <p className="text-xs text-[#505f76] font-semibold">Tungsten Carbide Milling Tool</p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#737686]">Wear Coefficient</span>
              <span className="font-bold font-['Space_Mono'] text-[#191c1e]">0.12 mm</span>
            </div>
            <div className="w-full h-2 bg-[#eceef0] rounded-full overflow-hidden">
              <div className="bg-[#2563eb] h-full w-[12%]"></div>
            </div>
          </div>
        </div>

        {/* Factory Location Card */}
        <div className="bg-[#2563eb] rounded-2xl p-6 shadow-xl text-white flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-white/80 text-xs font-semibold uppercase tracking-wider mb-1">
                  Factory Location
                </h3>
                <div className="text-xl font-bold font-['Plus_Jakarta_Sans']">
                  Plant Alpha — Assembly Line A
                </div>
              </div>
              <Link to="/fleet">
                <button className="bg-white text-[#2563eb] w-10 h-10 rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform">
                  <span className="material-symbols-outlined">north_east</span>
                </button>
              </Link>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 mb-4 space-y-2">
              <div className="flex justify-between text-xs">
                <span>Active Assets in Line</span>
                <span className="font-bold font-['Space_Mono']">5 Machines</span>
              </div>
              <div className="flex justify-between text-xs">
                <span>Fleet Operational Status</span>
                <span className="font-bold text-emerald-300 font-['Space_Mono']">100% HEALTHY</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 relative z-10 text-xs font-semibold">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span> 5 Assets Active
            </span>
            <span className="text-white/40">|</span>
            <span>Bay-01 & Bay-02 Sectors</span>
          </div>
        </div>

        {/* Anomaly Feed */}
        <div className="bg-white rounded-2xl border border-[#c3c6d7] p-6 shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold font-['Plus_Jakarta_Sans'] text-base text-[#191c1e]">
              Real-time Anomaly Feed
            </h3>
            <span className="text-xs text-[#737686]">Live Alerts</span>
          </div>

          <div className="space-y-3 flex-1 overflow-y-auto max-h-[220px] pr-1">
            <div className="flex gap-3 p-3 rounded-xl border border-[#c3c6d7] bg-[#f8fafc]">
              <div className="w-9 h-9 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[18px]">warning</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between mb-0.5">
                  <span className="font-semibold text-xs text-[#191c1e]">M-002 Lathe Check</span>
                  <span className="text-[10px] text-[#737686]">2m ago</span>
                </div>
                <p className="text-xs text-[#434655]">Tool wear nearing 180 min threshold.</p>
              </div>
            </div>

            <div className="flex gap-3 p-3 rounded-xl border border-[#c3c6d7] bg-[#f8fafc]">
              <div className="w-9 h-9 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[18px]">info</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between mb-0.5">
                  <span className="font-semibold text-xs text-[#191c1e]">ML Engine Update</span>
                  <span className="text-[10px] text-[#737686]">14m ago</span>
                </div>
                <p className="text-xs text-[#434655]">RandomForest model v1.0 trained & active.</p>
              </div>
            </div>

            <div className="flex gap-3 p-3 rounded-xl border border-[#c3c6d7] bg-[#f8fafc]">
              <div className="w-9 h-9 rounded-lg bg-green-100 text-green-600 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[18px]">check_circle</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between mb-0.5">
                  <span className="font-semibold text-xs text-[#191c1e]">M-001 Calibration</span>
                  <span className="text-[10px] text-[#737686]">1h ago</span>
                </div>
                <p className="text-xs text-[#434655]">Self-test completed with 98% CMI.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
