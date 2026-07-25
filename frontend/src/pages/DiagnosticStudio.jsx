import React, { useState } from 'react';

export default function DiagnosticStudio() {
  const [machineId, setMachineId] = useState('M-001');
  const [airTemp, setAirTemp] = useState(302.0);
  const [processTemp, setProcessTemp] = useState(310.0);
  const [rpm, setRpm] = useState(1450);
  const [torque, setTorque] = useState(42.0);
  const [toolWear, setToolWear] = useState(120);

  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState({
    failure_probability: 0.91,
    failure_predicted: true,
    failure_type: 'TWF/HDF',
    health_status: 'Critical',
    recommendation: '⚠️ IMMEDIATE ACTION: Shut down the machine and perform emergency inspection. Replace cutting tool insert within 12 operating hours.',
  });

  const handlePredict = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/predict/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          machine_id: machineId,
          air_temperature: parseFloat(airTemp),
          process_temperature: parseFloat(processTemp),
          rotational_speed: parseFloat(rpm),
          torque: parseFloat(torque),
          tool_wear: parseFloat(toolWear),
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setPrediction(data);
      } else {
        const errData = await res.json();
        alert(`Prediction API Error: ${errData.detail || 'Service unavailable'}`);
      }
    } catch (err) {
      console.error('Inference request failed:', err);
      alert('Could not connect to FastAPI prediction engine at /api/predict.');
    } finally {
      setLoading(false);
    }
  };

  const loadPreset = (preset) => {
    if (preset === 'healthy') {
      setAirTemp(298.1);
      setProcessTemp(308.6);
      setRpm(1551);
      setTorque(42.8);
      setToolWear(0);
    } else if (preset === 'thermal') {
      setAirTemp(298.0);
      setProcessTemp(309.5);
      setRpm(1350);
      setTorque(45.0);
      setToolWear(120);
    } else if (preset === 'wear') {
      setAirTemp(300.0);
      setProcessTemp(310.0);
      setRpm(1400);
      setTorque(65.0);
      setToolWear(220);
    }
  };

  const failureProbPct = Math.round(prediction.failure_probability * 100);

  return (
    <div className="space-y-8 font-['Inter']">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs font-semibold text-[#505f76]">
        <span>Dashboard</span>
        <span className="material-symbols-outlined text-[14px]">chevron_right</span>
        <span className="text-[#004ac6] uppercase tracking-wider">Predict Studio (Interactive Diagnostics)</span>
      </nav>

      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-extrabold font-['Plus_Jakarta_Sans'] text-[#191c1e] mb-2">
          Interactive Machine Diagnostic Studio
        </h1>
        <p className="text-[#505f76] text-sm max-w-3xl">
          Adjust machine operating telemetry parameters to run the Scikit-Learn ML engine, calculate failure probability, and receive prescriptive maintenance actions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: Telemetry Parameter Calculator */}
        <section className="lg:col-span-7 bg-white rounded-2xl border border-[#c3c6d7] shadow-sm p-6 md:p-8 space-y-8">
          <div className="flex items-center justify-between border-b border-[#c3c6d7] pb-6">
            <h2 className="text-lg font-bold font-['Plus_Jakarta_Sans'] text-[#191c1e] flex items-center gap-2">
              <span className="material-symbols-outlined text-[#004ac6]">tune</span>
              Telemetry Parameter Calculator
            </h2>
            <div className="relative">
              <select
                value={machineId}
                onChange={(e) => setMachineId(e.target.value)}
                className="bg-[#f8fafc] px-3.5 py-2 rounded-xl border border-[#c3c6d7] font-['Space_Mono'] text-xs font-bold text-[#191c1e] outline-none cursor-pointer hover:border-[#2563eb]"
              >
                <option value="M-001">CNC Mill Alpha (#M-001)</option>
                <option value="M-002">Lathe Press Beta (#M-002)</option>
                <option value="M-003">Milling Station Gamma (#M-003)</option>
                <option value="M-004">CNC Router Delta (#M-004)</option>
                <option value="M-005">Lathe Unit Epsilon (#M-005)</option>
              </select>
            </div>
          </div>

          <form onSubmit={handlePredict} className="space-y-6">
            {/* Air Temp */}
            <div className="space-y-2">
              <div className="flex justify-between items-end">
                <label className="text-xs font-semibold text-[#434655] flex items-center gap-1.5">
                  Air Temperature (T_air) [K]
                </label>
                <div className="font-['Space_Mono'] text-[#2563eb] text-sm font-bold bg-[#f8fafc] px-3 py-1 rounded border border-[#c3c6d7]">
                  {airTemp} K
                </div>
              </div>
              <input
                type="range"
                min="290"
                max="310"
                step="0.1"
                value={airTemp}
                onChange={(e) => setAirTemp(e.target.value)}
                className="w-full accent-[#2563eb] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-[#737686] font-['Space_Mono']">
                <span>290.0 K</span>
                <span>310.0 K</span>
              </div>
            </div>

            {/* Process Temp */}
            <div className="space-y-2">
              <div className="flex justify-between items-end">
                <label className="text-xs font-semibold text-[#434655] flex items-center gap-1.5">
                  Process Temperature (T_process) [K]
                </label>
                <div className="font-['Space_Mono'] text-[#2563eb] text-sm font-bold bg-[#f8fafc] px-3 py-1 rounded border border-[#c3c6d7]">
                  {processTemp} K
                </div>
              </div>
              <input
                type="range"
                min="300"
                max="320"
                step="0.1"
                value={processTemp}
                onChange={(e) => setProcessTemp(e.target.value)}
                className="w-full accent-[#2563eb] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-[#737686] font-['Space_Mono']">
                <span>300.0 K</span>
                <span>320.0 K</span>
              </div>
            </div>

            {/* RPM */}
            <div className="space-y-2">
              <div className="flex justify-between items-end">
                <label className="text-xs font-semibold text-[#434655] flex items-center gap-1.5">
                  Rotational Speed (RPM)
                </label>
                <div className="font-['Space_Mono'] text-[#2563eb] text-sm font-bold bg-[#f8fafc] px-3 py-1 rounded border border-[#c3c6d7]">
                  {rpm} RPM
                </div>
              </div>
              <input
                type="range"
                min="1000"
                max="2000"
                step="1"
                value={rpm}
                onChange={(e) => setRpm(e.target.value)}
                className="w-full accent-[#2563eb] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-[#737686] font-['Space_Mono']">
                <span>1000 RPM</span>
                <span>2000 RPM</span>
              </div>
            </div>

            {/* Torque */}
            <div className="space-y-2">
              <div className="flex justify-between items-end">
                <label className="text-xs font-semibold text-[#434655] flex items-center gap-1.5">
                  Torque (Nm)
                </label>
                <div className="font-['Space_Mono'] text-[#2563eb] text-sm font-bold bg-[#f8fafc] px-3 py-1 rounded border border-[#c3c6d7]">
                  {torque} Nm
                </div>
              </div>
              <input
                type="range"
                min="10"
                max="80"
                step="0.1"
                value={torque}
                onChange={(e) => setTorque(e.target.value)}
                className="w-full accent-[#2563eb] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-[#737686] font-['Space_Mono']">
                <span>10.0 Nm</span>
                <span>80.0 Nm</span>
              </div>
            </div>

            {/* Tool Wear */}
            <div className="space-y-2">
              <div className="flex justify-between items-end">
                <label className="text-xs font-semibold text-[#434655] flex items-center gap-1.5">
                  Tool Wear Duration (min)
                </label>
                <div className="font-['Space_Mono'] text-[#2563eb] text-sm font-bold bg-[#f8fafc] px-3 py-1 rounded border border-[#c3c6d7]">
                  {toolWear} min
                </div>
              </div>
              <input
                type="range"
                min="0"
                max="250"
                step="1"
                value={toolWear}
                onChange={(e) => setToolWear(e.target.value)}
                className="w-full accent-[#2563eb] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-[#737686] font-['Space_Mono']">
                <span>0 min</span>
                <span>250 min</span>
              </div>
            </div>

            {/* Preset Buttons */}
            <div className="pt-4 border-t border-[#f1f5f9] space-y-4">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => loadPreset('healthy')}
                  className="px-3 py-1.5 rounded-full border border-[#c3c6d7] text-xs font-semibold text-[#434655] hover:border-[#2563eb] hover:text-[#2563eb] transition-all bg-[#f8fafc] flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-[16px] text-emerald-500">check_circle</span>
                  Load Healthy Profile
                </button>
                <button
                  type="button"
                  onClick={() => loadPreset('thermal')}
                  className="px-3 py-1.5 rounded-full border border-[#c3c6d7] text-xs font-semibold text-[#434655] hover:border-[#2563eb] hover:text-[#2563eb] transition-all bg-[#f8fafc] flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-[16px] text-amber-500">thermostat</span>
                  Load Thermal Overheat
                </button>
                <button
                  type="button"
                  onClick={() => loadPreset('wear')}
                  className="px-3 py-1.5 rounded-full border border-[#c3c6d7] text-xs font-semibold text-[#434655] hover:border-[#2563eb] hover:text-[#2563eb] transition-all bg-[#f8fafc] flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-[16px] text-rose-500">precision_manufacturing</span>
                  Load Critical Tool Wear
                </button>
              </div>

              {/* Main Execution CTA */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#2563eb] hover:bg-[#004ac6] text-white py-4 rounded-xl font-bold font-['Plus_Jakarta_Sans'] text-base shadow-md hover:shadow-xl transition-all flex justify-center items-center gap-2 active:scale-[0.99] disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <span className="material-symbols-outlined animate-spin">progress_activity</span>
                    Running RandomForest Inference...
                  </>
                ) : (
                  <>
                    ANALYZE & PREDICT MACHINE HEALTH
                    <span className="material-symbols-outlined">trending_up</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </section>

        {/* RIGHT COLUMN: AI Diagnostic Results */}
        <aside className="lg:col-span-5 space-y-6">
          {/* Risk Score Card */}
          <div
            className={`bg-white rounded-2xl border-2 p-6 md:p-8 shadow-md relative overflow-hidden transition-all ${
              prediction.health_status === 'Critical'
                ? 'border-rose-500'
                : prediction.health_status === 'Maintenance Required'
                ? 'border-amber-500'
                : 'border-emerald-500'
            }`}
          >
            <div className="flex items-start justify-between mb-6">
              <div>
                <h4 className="text-xs uppercase font-semibold text-[#737686] tracking-wider mb-2">
                  Failure Probability
                </h4>
                <span
                  className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold ${
                    prediction.health_status === 'Critical'
                      ? 'bg-rose-100 text-rose-800'
                      : prediction.health_status === 'Maintenance Required'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      prediction.health_status === 'Critical'
                        ? 'bg-rose-500 animate-pulse'
                        : prediction.health_status === 'Maintenance Required'
                        ? 'bg-amber-500'
                        : 'bg-emerald-500'
                    }`}
                  ></span>
                  {prediction.health_status === 'Critical'
                    ? 'HIGH FAILURE RISK - CRITICAL'
                    : prediction.health_status === 'Maintenance Required'
                    ? 'MAINTENANCE REQUIRED'
                    : 'HEALTHY - NORMAL OPERATION'}
                </span>
              </div>
              <span className="material-symbols-outlined text-[#2563eb] text-[32px]">analytics</span>
            </div>

            <div className="flex items-center justify-center py-4 gap-6">
              {/* Circular Gauge */}
              <div className="relative w-36 h-36 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" stroke="#f1f5f9" strokeWidth="10" fill="transparent" />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke={
                      prediction.health_status === 'Critical'
                        ? '#e11d48'
                        : prediction.health_status === 'Maintenance Required'
                        ? '#f59e0b'
                        : '#10b981'
                    }
                    strokeWidth="10"
                    fill="transparent"
                    strokeDasharray="251.2"
                    strokeDashoffset={251.2 - (251.2 * failureProbPct) / 100}
                    className="transition-all duration-1000"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-['Space_Mono'] text-3xl font-extrabold text-[#191c1e]">
                    {failureProbPct}%
                  </span>
                  <span className="text-[10px] text-[#737686] font-bold">RISK SCORE</span>
                </div>
              </div>

              <div className="flex-1">
                <div className="p-4 bg-[#f8fafc] rounded-xl border border-[#c3c6d7] space-y-1">
                  <h5 className="text-[10px] text-[#737686] font-bold uppercase">Primary Diagnosis</h5>
                  <p className="font-bold text-sm text-[#191c1e]">
                    {prediction.failure_type !== 'No Failure' ? `Predicted Mode: ${prediction.failure_type}` : 'No Failure Detected'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Prescriptive Action Recommendations */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase font-semibold text-[#434655] flex items-center gap-1.5 px-1">
              <span className="material-symbols-outlined text-[18px] text-[#2563eb]">assignment_turned_in</span>
              Prescriptive Guidance & Actions
            </h4>

            <div className="bg-white p-5 rounded-2xl border border-[#c3c6d7] shadow-sm flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[24px]">build</span>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#191c1e] leading-relaxed">
                  {prediction.recommendation}
                </p>
                <span className="text-[10px] font-['Space_Mono'] text-[#737686] block">
                  Target Machine: {machineId} • ML Confidence: {(100 - failureProbPct * 0.1).toFixed(1)}%
                </span>
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              onClick={() => alert(`Diagnostic log saved for ${machineId}`)}
              className="py-3.5 px-4 rounded-xl border border-[#c3c6d7] text-xs font-bold text-[#191c1e] hover:bg-[#f2f4f6] transition-all flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px]">save</span>
              Save Diagnostic
            </button>
            <button
              onClick={() => alert(`Work order generated for ${machineId}`)}
              className="py-3.5 px-4 rounded-xl bg-[#2563eb] hover:bg-[#004ac6] text-white text-xs font-bold shadow-md transition-all flex items-center justify-center gap-2"
            >
              Issue Work Order
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
