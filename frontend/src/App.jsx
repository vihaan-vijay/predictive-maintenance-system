import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import FleetDirectory from './pages/FleetDirectory';
import TelemetryInspector from './pages/TelemetryInspector';
import DiagnosticStudio from './pages/DiagnosticStudio';
import AnalyticsHistory from './pages/AnalyticsHistory';

function App() {
  const [user, setUser] = useState({
    name: 'Alex Chen',
    email: 'alex.chen@nexa-industrial.com',
    role: 'Lead Maintenance Engineer',
    plant: 'Plant Alpha - Main Assembly Line',
  });

  const handleLogin = (userInfo) => {
    setUser(userInfo);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* Unauthenticated Login Screen */}
        <Route path="/login" element={<Login onLogin={handleLogin} />} />

        {/* Authenticated Layout Routes */}
        <Route
          path="/*"
          element={
            <div className="min-h-screen bg-[#f8fafc] text-[#191c1e] flex flex-col font-['Inter'] dot-grid">
              <Header user={user} onLogout={handleLogout} />
              
              <main className="flex-grow max-w-[1440px] mx-auto w-full px-6 md:px-10 py-8">
                <Routes>
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/fleet" element={<FleetDirectory />} />
                  <Route path="/inspector" element={<TelemetryInspector />} />
                  <Route path="/studio" element={<DiagnosticStudio />} />
                  <Route path="/analytics" element={<AnalyticsHistory />} />
                  <Route path="*" element={<Navigate to="/dashboard" replace />} />
                </Routes>
              </main>

              <Footer />
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
