import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Header({ user, onLogout }) {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="bg-white/95 backdrop-blur border-b border-[#c3c6d7] sticky top-0 z-50 shadow-sm h-20">
      <div className="flex justify-between items-center w-full px-6 md:px-10 h-full max-w-[1440px] mx-auto">
        <div className="flex items-center gap-10">
          <Link to="/dashboard" className="flex items-center gap-3">
            <span className="font-extrabold text-2xl tracking-tight text-[#004ac6] font-['Plus_Jakarta_Sans']">
              NEXA PMMS
            </span>
            <div className="hidden sm:flex items-center gap-2 bg-[#eceef0] px-3 py-1 rounded-full border border-[#c3c6d7]">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              <span className="font-['Space_Mono'] text-[10px] uppercase tracking-widest text-[#434655]">
                System Online
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8 h-full">
            <Link
              to="/dashboard"
              className={`font-['Inter'] text-sm font-medium transition-colors h-full flex items-center pt-1 border-b-2 ${
                isActive('/dashboard')
                  ? 'border-[#2563eb] text-[#2563eb] font-bold'
                  : 'border-transparent text-[#434655] hover:text-[#2563eb]'
              }`}
            >
              Dashboard
            </Link>
            <Link
              to="/fleet"
              className={`font-['Inter'] text-sm font-medium transition-colors h-full flex items-center pt-1 border-b-2 ${
                isActive('/fleet') || location.pathname.startsWith('/inspector')
                  ? 'border-[#2563eb] text-[#2563eb] font-bold'
                  : 'border-transparent text-[#434655] hover:text-[#2563eb]'
              }`}
            >
              Fleet Directory
            </Link>
            <Link
              to="/studio"
              className={`font-['Inter'] text-sm font-medium transition-colors h-full flex items-center pt-1 border-b-2 ${
                isActive('/studio')
                  ? 'border-[#2563eb] text-[#2563eb] font-bold'
                  : 'border-transparent text-[#434655] hover:text-[#2563eb]'
              }`}
            >
              Predict Studio
            </Link>
            <Link
              to="/analytics"
              className={`font-['Inter'] text-sm font-medium transition-colors h-full flex items-center pt-1 border-b-2 ${
                isActive('/analytics')
                  ? 'border-[#2563eb] text-[#2563eb] font-bold'
                  : 'border-transparent text-[#434655] hover:text-[#2563eb]'
              }`}
            >
              Analytics & History
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-5">
          <div className="relative hidden lg:block">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#737686] text-[20px]">
              search
            </span>
            <input
              type="text"
              placeholder="Search assets (e.g. M-001)..."
              className="bg-[#f2f4f6] border border-[#c3c6d7] rounded-full pl-10 pr-4 py-2 text-xs w-64 focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
            />
          </div>

          <button className="p-2 text-[#434655] hover:bg-[#f2f4f6] rounded-full transition-all">
            <span className="material-symbols-outlined text-[22px]">notifications</span>
          </button>

          <div className="flex items-center gap-3 pl-3 border-l border-[#c3c6d7]">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-[#191c1e]">
                {user ? user.name : 'Lead Engineer'}
              </p>
              <p className="text-[10px] text-[#505f76] uppercase tracking-wider">
                {user ? user.role : 'Plant Alpha'}
              </p>
            </div>
            <Link to="/login" title="Logout or Switch User" onClick={onLogout}>
              <div className="w-9 h-9 rounded-full bg-[#2563eb] text-white flex items-center justify-center font-bold text-sm shadow-sm cursor-pointer hover:ring-2 hover:ring-[#2563eb]/40 transition-all">
                {user ? user.name.charAt(0) : 'E'}
              </div>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
