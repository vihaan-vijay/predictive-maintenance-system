import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Header({ user, onLogout }) {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="bg-white/95 backdrop-blur border-b border-[#c3c6d7] sticky top-0 z-50 shadow-sm h-20">
      <div className="flex justify-between items-center w-full px-4 sm:px-6 md:px-8 h-full max-w-[1440px] mx-auto gap-4">
        {/* Left Side: Brand Logo & Nav Items in a single line */}
        <div className="flex items-center gap-6 lg:gap-8 flex-shrink-0">
          <Link to="/dashboard" className="flex items-center gap-2.5 flex-shrink-0">
            <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-[#004ac6] font-['Plus_Jakarta_Sans'] whitespace-nowrap">
              NEXA PMMS
            </span>
            <div className="hidden xl:flex items-center gap-2 bg-[#eceef0] px-3 py-1 rounded-full border border-[#c3c6d7] flex-shrink-0">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              <span className="font-['Space_Mono'] text-[10px] uppercase tracking-widest text-[#434655] whitespace-nowrap">
                System Online
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-5 lg:gap-6 h-full flex-shrink-0">
            <Link
              to="/dashboard"
              className={`font-['Inter'] text-sm font-semibold whitespace-nowrap transition-colors h-full flex items-center pt-1 border-b-2 ${
                isActive('/dashboard')
                  ? 'border-[#2563eb] text-[#2563eb]'
                  : 'border-transparent text-[#434655] hover:text-[#2563eb]'
              }`}
            >
              Dashboard
            </Link>
            <Link
              to="/fleet"
              className={`font-['Inter'] text-sm font-semibold whitespace-nowrap transition-colors h-full flex items-center pt-1 border-b-2 ${
                isActive('/fleet') || location.pathname.startsWith('/inspector')
                  ? 'border-[#2563eb] text-[#2563eb]'
                  : 'border-transparent text-[#434655] hover:text-[#2563eb]'
              }`}
            >
              Fleet Directory
            </Link>
            <Link
              to="/studio"
              className={`font-['Inter'] text-sm font-semibold whitespace-nowrap transition-colors h-full flex items-center pt-1 border-b-2 ${
                isActive('/studio')
                  ? 'border-[#2563eb] text-[#2563eb]'
                  : 'border-transparent text-[#434655] hover:text-[#2563eb]'
              }`}
            >
              Predict Studio
            </Link>
            <Link
              to="/analytics"
              className={`font-['Inter'] text-sm font-semibold whitespace-nowrap transition-colors h-full flex items-center pt-1 border-b-2 ${
                isActive('/analytics')
                  ? 'border-[#2563eb] text-[#2563eb]'
                  : 'border-transparent text-[#434655] hover:text-[#2563eb]'
              }`}
            >
              Analytics & History
            </Link>
          </nav>
        </div>

        {/* Right Side: Search, Notifications & User Info in a single line */}
        <div className="flex items-center gap-3 sm:gap-4 flex-shrink-0">
          <div className="relative hidden xl:block">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#737686] text-[18px]">
              search
            </span>
            <input
              type="text"
              placeholder="Search assets..."
              className="bg-[#f2f4f6] border border-[#c3c6d7] rounded-full pl-9 pr-3 py-1.5 text-xs w-48 xl:w-56 focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
            />
          </div>

          <button className="p-2 text-[#434655] hover:bg-[#f2f4f6] rounded-full transition-all flex-shrink-0">
            <span className="material-symbols-outlined text-[20px]">notifications</span>
          </button>

          <div className="flex items-center gap-3 pl-3 border-l border-[#c3c6d7] flex-shrink-0">
            <div className="text-right hidden sm:block whitespace-nowrap">
              <p className="text-xs font-bold text-[#191c1e] whitespace-nowrap">
                {user ? user.name : 'Alex Chen'}
              </p>
              <p className="text-[10px] text-[#505f76] uppercase tracking-wider font-semibold whitespace-nowrap">
                {user ? user.role : 'Lead Maintenance Engineer'}
              </p>
            </div>
            <Link to="/login" title="Logout or Switch User" onClick={onLogout} className="flex-shrink-0">
              <div className="w-9 h-9 rounded-full bg-[#2563eb] text-white flex items-center justify-center font-bold text-sm shadow-sm cursor-pointer hover:ring-2 hover:ring-[#2563eb]/40 transition-all flex-shrink-0">
                {user ? user.name.charAt(0) : 'A'}
              </div>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
