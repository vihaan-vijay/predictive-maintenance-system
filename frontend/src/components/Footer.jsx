import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-[#c3c6d7] py-4 mt-auto">
      <div className="flex flex-col sm:flex-row justify-between items-center w-full px-6 md:px-10 max-w-[1440px] mx-auto gap-4">
        <div className="flex items-center gap-3">
          <span className="font-['Space_Mono'] text-xs text-[#505f76]">
            NEXA PMMS v2.4.0-stable
          </span>
          <span className="text-[#c3c6d7]">•</span>
          <span className="text-xs text-[#505f76]">
            Industry 4.0 Predictive Maintenance System
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
          <span className="text-xs text-[#505f76] font-medium">All API Services Operational</span>
        </div>

        <div className="flex items-center gap-6 text-xs text-[#505f76]">
          <a href="#docs" className="hover:text-[#004ac6] transition-colors">Documentation</a>
          <a href="#support" className="hover:text-[#004ac6] transition-colors">Support</a>
          <a href="#security" className="hover:text-[#004ac6] transition-colors">Security</a>
        </div>
      </div>
    </footer>
  );
}
