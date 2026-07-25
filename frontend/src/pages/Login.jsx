import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login({ onLogin }) {
  const navigate = useNavigate();
  const [role, setRole] = useState('Lead Maintenance Engineer');
  const [email, setEmail] = useState('engineer@nexa-industrial.com');
  const [password, setPassword] = useState('••••••••••••');
  const [plant, setPlant] = useState('Plant Alpha - Main Assembly Line');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      onLogin({
        name: role === 'Lead Maintenance Engineer' ? 'Alex Chen' : role === 'Plant Supervisor' ? 'Elena Rostova' : 'Marcus Vance',
        email,
        role,
        plant,
      });
      setLoading(false);
      navigate('/dashboard');
    }, 800);
  };

  const handleQuickDemo = () => {
    setLoading(true);
    setTimeout(() => {
      onLogin({
        name: 'Alex Chen',
        email: 'alex.chen@nexa-industrial.com',
        role: 'Lead Maintenance Engineer',
        plant: 'Plant Alpha - Main Assembly Line',
      });
      setLoading(false);
      navigate('/dashboard');
    }, 500);
  };

  return (
    <div className="bg-[#f7f9fb] min-h-screen flex flex-col font-['Inter'] relative overflow-hidden dot-grid">
      {/* Background dot matrix */}
      <div className="fixed inset-0 pointer-events-none opacity-50"></div>

      {/* Top Bar */}
      <header className="relative z-10 flex justify-between items-center w-full px-6 md:px-10 py-6 border-b border-[#c3c6d7]">
        <div className="flex items-center gap-3">
          <span className="font-['Plus_Jakarta_Sans'] text-2xl md:text-3xl font-extrabold text-[#004ac6] tracking-tight">
            NEXA PMMS
          </span>
          <div className="flex items-center gap-2 bg-[#eceef0] px-3 py-1 rounded-full border border-[#c3c6d7]">
            <span className="w-2 h-2 bg-[#10b981] rounded-full animate-pulse"></span>
            <span className="font-['Space_Mono'] text-[10px] uppercase tracking-widest text-[#434655]">
              System Online
            </span>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <button className="flex items-center gap-2 text-[#434655] hover:text-[#004ac6] transition-colors">
            <span className="material-symbols-outlined text-[20px]">language</span>
            <span className="hidden md:inline text-xs font-semibold">EN</span>
          </button>
          <button className="flex items-center gap-2 text-[#434655] hover:text-[#004ac6] transition-colors">
            <span className="material-symbols-outlined text-[20px]">help</span>
            <span className="hidden md:inline text-xs font-semibold">Support</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-grow flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-[480px] bg-white rounded-2xl glass-glow border border-[#F1F5F9] p-8 md:p-10 shadow-lg">
          <div className="space-y-2 mb-8">
            <h1 className="text-2xl font-bold font-['Plus_Jakarta_Sans'] text-[#191c1e]">
              Welcome Back, Engineer
            </h1>
            <p className="text-[#434655] text-sm">
              Sign in to access factory machine telemetry and predictive maintenance AI.
            </p>
          </div>

          {/* Role Selector */}
          <div className="flex bg-[#f7f9fb] p-1 rounded-xl mb-8 border border-[#c3c6d7]">
            {['Lead Maintenance Engineer', 'Plant Supervisor', 'Technician'].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className={`flex-1 py-2 text-center rounded-lg text-xs font-semibold transition-all ${
                  role === r
                    ? 'bg-[#2563eb] text-white shadow-md'
                    : 'text-[#434655] hover:bg-[#eceef0]'
                }`}
              >
                {r === 'Lead Maintenance Engineer' ? 'Lead Engineer' : r}
              </button>
            ))}
          </div>

          {/* Login Form */}
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Email Input */}
            <div className="space-y-2">
              <label className="block text-[11px] font-semibold text-[#434655] uppercase tracking-wider">
                Work Email
              </label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#434655] group-focus-within:text-[#2563eb] transition-colors">
                  person
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 bg-[#f7f9fb] border border-[#c3c6d7] rounded-xl focus:ring-4 focus:ring-[#2563eb]/10 focus:border-[#2563eb] outline-none text-sm text-[#191c1e] transition-all"
                  placeholder="engineer@nexa-industrial.com"
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-2">
              <div className="flex justify-between">
                <label className="block text-[11px] font-semibold text-[#434655] uppercase tracking-wider">
                  Password
                </label>
                <a href="#forgot" className="text-xs font-semibold text-[#2563eb] hover:underline">
                  Forgot?
                </a>
              </div>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#434655] group-focus-within:text-[#2563eb] transition-colors">
                  lock
                </span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 bg-[#f7f9fb] border border-[#c3c6d7] rounded-xl focus:ring-4 focus:ring-[#2563eb]/10 focus:border-[#2563eb] outline-none text-sm text-[#191c1e] transition-all"
                  placeholder="••••••••••••"
                  required
                />
              </div>
            </div>

            {/* Plant Location */}
            <div className="space-y-2">
              <label className="block text-[11px] font-semibold text-[#434655] uppercase tracking-wider">
                Plant Location
              </label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#434655] group-focus-within:text-[#2563eb] transition-colors">
                  factory
                </span>
                <select
                  value={plant}
                  onChange={(e) => setPlant(e.target.value)}
                  className="w-full pl-12 pr-8 py-3.5 bg-[#f7f9fb] border border-[#c3c6d7] rounded-xl focus:ring-4 focus:ring-[#2563eb]/10 focus:border-[#2563eb] outline-none text-sm text-[#191c1e] appearance-none transition-all"
                >
                  <option>Plant Alpha - Main Assembly Line</option>
                  <option>Plant Beta - Precision Machining</option>
                  <option>Plant Gamma - Logistics & QC</option>
                </select>
                <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-[#434655] pointer-events-none">
                  expand_more
                </span>
              </div>
            </div>

            {/* Remember & Security */}
            <div className="flex items-center justify-between py-1">
              <label className="flex items-center gap-3 cursor-pointer group">
                <input type="checkbox" defaultChecked className="rounded border-[#c3c6d7] text-[#2563eb] focus:ring-[#2563eb]" />
                <span className="text-xs font-semibold text-[#434655]">Remember this terminal</span>
              </label>
              <div className="flex items-center gap-1 bg-[#eceef0] px-2 py-1 rounded-md">
                <span className="material-symbols-outlined text-[14px] text-[#434655]">verified_user</span>
                <span className="font-['Space_Mono'] text-[9px] text-[#434655]">256-BIT ENCRYPTED</span>
              </div>
            </div>

            {/* Primary CTA */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#2563eb] hover:bg-[#004ac6] text-white py-4 px-6 rounded-xl font-bold font-['Plus_Jakarta_Sans'] flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-xl active:scale-[0.98] disabled:opacity-70"
            >
              {loading ? (
                <>
                  <span className="material-symbols-outlined animate-spin">progress_activity</span>
                  Authenticating...
                </>
              ) : (
                <>
                  Sign In to Control Center
                  <span class="material-symbols-outlined">arrow_forward</span>
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Badge */}
          <div className="mt-8 pt-8 border-t border-[#c3c6d7] text-center">
            <button
              type="button"
              onClick={handleQuickDemo}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#fefce8] border border-[#fef08a] text-[#854d0e] rounded-full hover:bg-[#fef9c3] transition-colors"
            >
              <span className="material-symbols-outlined text-[18px] animate-pulse">bolt</span>
              <span className="text-xs font-semibold">⚡ Quick Demo Login as Lead Engineer</span>
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 px-6 md:px-10 py-6 flex flex-col md:flex-row justify-between items-center gap-4 border-t border-[#c3c6d7]/40 bg-white/50">
        <div className="flex items-center gap-4">
          <span className="font-['Space_Mono'] text-[11px] text-[#434655]">PMMS v2.4.0</span>
          <div className="w-px h-3 bg-[#c3c6d7] hidden md:block"></div>
          <p className="text-xs font-medium text-[#434655]">AI-Powered Predictive Maintenance System</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-[#434655]">All Systems Operational</span>
          <span className="w-2 h-2 bg-[#10b981] rounded-full"></span>
        </div>
        <div className="flex items-center gap-6 text-xs text-[#434655]">
          <a href="#privacy" className="hover:text-[#004ac6]">Privacy Policy</a>
          <a href="#security" className="hover:text-[#004ac6]">Security Architecture</a>
        </div>
      </footer>
    </div>
  );
}
