import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function FleetDirectory() {
  const navigate = useNavigate();
  const [machines, setMachines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newMachine, setNewMachine] = useState({
    machine_id: 'M-006',
    name: 'CNC Press Zeta',
    machine_type: 'H',
    location: 'Floor C — Bay 2',
  });

  useEffect(() => {
    fetchMachines();
  }, []);

  const fetchMachines = () => {
    fetch('/api/machines')
      .then((res) => res.json())
      .then((data) => {
        setMachines(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching machines:', err);
        // Fallback default sample fleet
        setMachines([
          { machine_id: 'M-001', name: 'CNC Mill Alpha', machine_type: 'H', location: 'Floor A — Bay 1', is_active: true },
          { machine_id: 'M-002', name: 'Lathe Press Beta', machine_type: 'L', location: 'Floor A — Bay 2', is_active: true },
          { machine_id: 'M-003', name: 'Milling Station Gamma', machine_type: 'M', location: 'Floor B — Bay 1', is_active: true },
          { machine_id: 'M-004', name: 'CNC Router Delta', machine_type: 'H', location: 'Floor B — Bay 3', is_active: true },
          { machine_id: 'M-005', name: 'Lathe Unit Epsilon', machine_type: 'L', location: 'Floor C — Bay 1', is_active: true },
        ]);
        setLoading(false);
      });
  };

  const handleAddMachine = (e) => {
    e.preventDefault();
    fetch('/api/machines/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newMachine),
    })
      .then((res) => {
        if (res.ok) {
          setShowAddModal(false);
          fetchMachines();
        } else {
          alert('Machine ID already registered or invalid.');
        }
      })
      .catch((err) => alert('Failed to register machine: ' + err));
  };

  // Mock health metrics for visualization
  const getMockStatus = (id) => {
    if (id === 'M-002') return { status: 'Maintenance Required', health: 74, color: 'amber', temp: '312 K', rpm: '1250 RPM', wear: 78 };
    if (id === 'M-005') return { status: 'Critical Risk', health: 32, color: 'rose', temp: '318 K', rpm: '980 RPM', wear: 94 };
    return { status: 'Healthy', health: 98, color: 'emerald', temp: '302 K', rpm: '1450 RPM', wear: 24 };
  };

  const filteredMachines = machines.filter((m) => {
    const statusObj = getMockStatus(m.machine_id);
    const matchesFilter =
      filter === 'all' ||
      (filter === 'healthy' && statusObj.status === 'Healthy') ||
      (filter === 'warning' && statusObj.status === 'Maintenance Required') ||
      (filter === 'critical' && statusObj.status === 'Critical Risk');

    const matchesSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.machine_id.toLowerCase().includes(search.toLowerCase()) ||
      m.location.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-8 font-['Inter']">
      {/* Header Section */}
      <div>
        <h1 className="text-3xl font-extrabold font-['Plus_Jakarta_Sans'] text-[#191c1e] mb-2">
          Factory Fleet Directory
        </h1>
        <p className="text-[#505f76] text-sm">
          Monitored Industrial Machinery Assets Across Factory Lines
        </p>
      </div>

      {/* Filters & Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
              filter === 'all'
                ? 'bg-[#004ac6] text-white shadow-sm'
                : 'bg-white border border-[#c3c6d7] text-[#434655] hover:bg-[#eceef0]'
            }`}
          >
            All Fleet ({machines.length})
          </button>
          <button
            onClick={() => setFilter('healthy')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all flex items-center gap-2 ${
              filter === 'healthy'
                ? 'bg-[#004ac6] text-white shadow-sm'
                : 'bg-white border border-[#c3c6d7] text-[#434655] hover:bg-[#eceef0]'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            Healthy
          </button>
          <button
            onClick={() => setFilter('warning')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all flex items-center gap-2 ${
              filter === 'warning'
                ? 'bg-[#004ac6] text-white shadow-sm'
                : 'bg-white border border-[#c3c6d7] text-[#434655] hover:bg-[#eceef0]'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-amber-500"></span>
            Maintenance Required
          </button>
          <button
            onClick={() => setFilter('critical')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all flex items-center gap-2 ${
              filter === 'critical'
                ? 'bg-[#004ac6] text-white shadow-sm'
                : 'bg-white border border-[#c3c6d7] text-[#434655] hover:bg-[#eceef0]'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-rose-500"></span>
            Critical Risk
          </button>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center bg-white border border-[#c3c6d7] rounded-xl px-3.5 py-2 gap-2.5 w-full lg:w-72 shadow-sm focus-within:border-[#2563eb]">
            <span className="material-symbols-outlined text-[#737686] text-[20px]">search</span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search machine name, ID, or location..."
              className="bg-transparent border-none outline-none text-xs w-full text-[#191c1e]"
            />
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 bg-[#2563eb] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm hover:bg-[#004ac6] transition-all"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            Add Machine
          </button>
        </div>
      </div>

      {/* Equipment Grid */}
      {loading ? (
        <div className="text-center py-16 text-[#505f76] font-['Space_Mono']">
          Loading machine fleet data...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMachines.map((m) => {
            const mock = getMockStatus(m.machine_id);
            return (
              <div
                key={m.machine_id}
                className="bg-white border border-[#c3c6d7] rounded-2xl shadow-sm overflow-hidden hover:border-[#2563eb] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 bg-[#f8fafc] border-b border-[#f1f5f9] flex items-center justify-center p-6">
                    <div className="w-24 h-24 rounded-full bg-[#2563eb]/10 border border-[#2563eb]/20 flex items-center justify-center">
                      <span className="material-symbols-outlined text-[#2563eb] text-[44px]">
                        {m.machine_type === 'H' ? 'precision_manufacturing' : m.machine_type === 'L' ? 'settings_suggest' : 'build_circle'}
                      </span>
                    </div>

                    <div className="absolute top-4 right-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 ${
                          mock.color === 'emerald'
                            ? 'bg-emerald-100 text-emerald-800'
                            : mock.color === 'amber'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            mock.color === 'emerald'
                              ? 'bg-emerald-500'
                              : mock.color === 'amber'
                              ? 'bg-amber-500'
                              : 'bg-rose-500 animate-pulse'
                          }`}
                        ></span>
                        {mock.status} ({mock.health}%)
                      </span>
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold font-['Plus_Jakarta_Sans'] text-lg text-[#191c1e]">
                          {m.name}
                        </h3>
                        <p className="text-xs font-['Space_Mono'] text-[#505f76]">
                          #{m.machine_id} • {m.location}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 border-t border-[#f1f5f9] pt-3 text-xs">
                      <div>
                        <span className="text-[#737686] block text-[10px] uppercase">Temperature</span>
                        <span className="font-['Space_Mono'] font-bold text-[#191c1e]">{mock.temp}</span>
                      </div>
                      <div>
                        <span className="text-[#737686] block text-[10px] uppercase">Rotation Speed</span>
                        <span className="font-['Space_Mono'] font-bold text-[#191c1e]">{mock.rpm}</span>
                      </div>
                      <div className="col-span-2">
                        <div className="flex justify-between items-center mb-1 text-[11px]">
                          <span className="text-[#737686] uppercase">Tool Wear</span>
                          <span className="font-['Space_Mono'] font-bold">{mock.wear}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-[#eceef0] rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              mock.wear > 80 ? 'bg-rose-500' : mock.wear > 60 ? 'bg-amber-500' : 'bg-[#2563eb]'
                            }`}
                            style={{ width: `${mock.wear}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button
                    onClick={() => navigate(`/inspector?machine_id=${m.machine_id}`)}
                    className="w-full py-3 bg-[#004ac6] hover:bg-[#2563eb] text-white rounded-xl font-bold text-xs transition-all shadow-sm active:scale-[0.98]"
                  >
                    View Live Telemetry
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal to Add New Machine */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 md:p-8 max-w-md w-full border border-[#c3c6d7] shadow-2xl">
            <h3 className="text-xl font-bold font-['Plus_Jakarta_Sans'] mb-4">Register New Machine</h3>
            <form onSubmit={handleAddMachine} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#434655] uppercase mb-1">Machine ID</label>
                <input
                  type="text"
                  value={newMachine.machine_id}
                  onChange={(e) => setNewMachine({ ...newMachine, machine_id: e.target.value })}
                  className="w-full p-3 bg-[#f8fafc] border border-[#c3c6d7] rounded-xl text-sm outline-none focus:border-[#2563eb]"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#434655] uppercase mb-1">Machine Name</label>
                <input
                  type="text"
                  value={newMachine.name}
                  onChange={(e) => setNewMachine({ ...newMachine, name: e.target.value })}
                  className="w-full p-3 bg-[#f8fafc] border border-[#c3c6d7] rounded-xl text-sm outline-none focus:border-[#2563eb]"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#434655] uppercase mb-1">Machine Type</label>
                <select
                  value={newMachine.machine_type}
                  onChange={(e) => setNewMachine({ ...newMachine, machine_type: e.target.value })}
                  className="w-full p-3 bg-[#f8fafc] border border-[#c3c6d7] rounded-xl text-sm outline-none focus:border-[#2563eb]"
                >
                  <option value="H">High-Speed CNC (H)</option>
                  <option value="L">Lathe Unit (L)</option>
                  <option value="M">Milling Station (M)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#434655] uppercase mb-1">Location</label>
                <input
                  type="text"
                  value={newMachine.location}
                  onChange={(e) => setNewMachine({ ...newMachine, location: e.target.value })}
                  className="w-full p-3 bg-[#f8fafc] border border-[#c3c6d7] rounded-xl text-sm outline-none focus:border-[#2563eb]"
                  required
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-3 border border-[#c3c6d7] rounded-xl font-bold text-xs hover:bg-[#eceef0]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-[#2563eb] text-white rounded-xl font-bold text-xs hover:bg-[#004ac6]"
                >
                  Save Machine
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
