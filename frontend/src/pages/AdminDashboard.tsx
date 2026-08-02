import React, { useState } from 'react';
import { PlatformStats, Donation, NGO } from '../types';
import {
  ShieldCheck,
  Building2,
  Utensils,
  Leaf,
  Droplets,
  Activity,
  MapPin,
  Search,
  Users
} from 'lucide-react';
import { StatusBadge } from '../components/StatusBadge';

interface AdminDashboardProps {
  stats: PlatformStats;
  donations: Donation[];
  ngos: NGO[];
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ stats, donations, ngos }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'ngos' | 'listings'>('overview');
  const [ngoSearch, setNgoSearch] = useState('');

  const filteredNgos = ngos.filter(
    (n) =>
      n.organization_name.toLowerCase().includes(ngoSearch.toLowerCase()) ||
      n.city.toLowerCase().includes(ngoSearch.toLowerCase())
  );

  return (
    <div className="space-y-8 py-6 max-w-7xl mx-auto px-4 sm:px-6">
      {/* 1. Admin Header */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-slate-900 text-white">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                Platform Impact & System Oversight
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Monitor system-wide UN SDG metrics, active NGO registrations, and live dispatch logs.
              </p>
            </div>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl w-full sm:w-auto">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'overview' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Metrics Overview
          </button>
          <button
            onClick={() => setActiveTab('ngos')}
            className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'ngos' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            NGO Registry ({ngos.length})
          </button>
          <button
            onClick={() => setActiveTab('listings')}
            className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'listings' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All Listings ({donations.length})
          </button>
        </div>
      </div>

      {activeTab === 'overview' && (
        <>
          {/* 2. Environmental & Social Impact Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">Food Rescued</span>
                <span className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
                  <Utensils className="w-4 h-4" />
                </span>
              </div>
              <p className="text-2xl sm:text-3xl font-black text-slate-900">{stats.total_food_saved_kg} kg</p>
              <p className="text-[11px] text-emerald-700 font-semibold">~{stats.total_meals_saved} meals provided</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">CO₂ Emissions Saved</span>
                <span className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
                  <Leaf className="w-4 h-4" />
                </span>
              </div>
              <p className="text-2xl sm:text-3xl font-black text-slate-900">{stats.total_co2_saved_kg} kg</p>
              <p className="text-[11px] text-slate-500 font-medium">Prevented landfill decomposition</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">Virtual Water Conserved</span>
                <span className="p-2 rounded-xl bg-blue-50 text-blue-600">
                  <Droplets className="w-4 h-4" />
                </span>
              </div>
              <p className="text-2xl sm:text-3xl font-black text-slate-900">{stats.total_water_saved_liters.toLocaleString()} L</p>
              <p className="text-[11px] text-slate-500 font-medium">Embedded agricultural water</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">Active Partners</span>
                <span className="p-2 rounded-xl bg-purple-50 text-purple-600">
                  <Users className="w-4 h-4" />
                </span>
              </div>
              <p className="text-2xl sm:text-3xl font-black text-slate-900">{stats.active_ngos} NGOs</p>
              <p className="text-[11px] text-slate-500 font-medium">Operating in local network</p>
            </div>
          </div>

          {/* 3. Operational Activity Feed */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Activity className="w-5 h-5 text-emerald-600" /> Recent System Audit Logs
            </h2>
            <div className="divide-y divide-slate-100">
              {donations.slice(0, 5).map((d) => (
                <div key={d.id} className="py-3 flex items-center justify-between gap-4 text-xs">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                    <div>
                      <p className="font-bold text-slate-800">{d.donor_name} listed {d.food_name}</p>
                      <p className="text-slate-400 text-[11px]">Category: {d.category} • {d.quantity}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <StatusBadge status={d.status} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {activeTab === 'ngos' && (
        <div className="space-y-4">
          <div className="relative max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filter NGO by name or city..."
              value={ngoSearch}
              onChange={(e) => setNgoSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 text-xs"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredNgos.map((ngo) => (
              <div key={ngo.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">{ngo.organization_name}</h3>
                    <p className="text-xs text-slate-500">Reg #: {ngo.registration_number}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                    Verified Partner
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 p-3 rounded-xl">
                  <div>
                    <p className="text-slate-400 font-medium">Contact Person</p>
                    <p className="font-semibold text-slate-800">{ngo.contact_person}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 font-medium">Daily Capacity</p>
                    <p className="font-semibold text-slate-800">{ngo.capacity_per_day_kg} kg/day</p>
                  </div>
                </div>

                <div className="space-y-1 text-xs text-slate-600">
                  <p className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-slate-400" /> {ngo.address}, {ngo.city}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'listings' && (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-slate-50 border-b border-slate-200 font-bold text-slate-700 uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="px-4 py-3">Dish / Category</th>
                  <th className="px-4 py-3">Donor</th>
                  <th className="px-4 py-3">Weight</th>
                  <th className="px-4 py-3">City</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {donations.map((d) => (
                  <tr key={d.id} className="hover:bg-slate-50/80">
                    <td className="px-4 py-3">
                      <p className="font-bold text-slate-900">{d.food_name}</p>
                      <span className="text-[10px] text-emerald-600 font-semibold">{d.category}</span>
                    </td>
                    <td className="px-4 py-3">{d.donor_name}</td>
                    <td className="px-4 py-3 font-semibold text-slate-800">{d.estimated_weight_kg} kg</td>
                    <td className="px-4 py-3">{d.city}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={d.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};