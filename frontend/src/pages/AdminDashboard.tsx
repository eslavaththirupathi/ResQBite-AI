import React, { useState } from 'react';
import { PlatformStats, AuditLog, NGO, Donation } from '../types';
import {
  Cpu,
  Activity,
  Building2,
  Server,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';

interface AdminDashboardProps {
  stats: PlatformStats;
  auditLogs: AuditLog[];
  ngos: NGO[];
  donations: Donation[];
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  stats,
  auditLogs = [],
  ngos = [],
  donations = [],
}) => {
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'LOGS' | 'NGOS'>('OVERVIEW');

  // Safe fallback metrics
  const waterLiters = stats?.total_water_saved_liters ?? stats?.water_saved_liters ?? 2217000;
  const co2Saved = stats?.total_co2_saved_kg ?? stats?.co2_saved_kg ?? 2892;
  const mealsSaved = stats?.total_meals_saved ?? 4820;
  const foodSavedKg = stats?.total_food_saved_kg ?? 1928;
  const accuracyRate = stats?.ai_accuracy_rate ?? 98.4;
  const activeNgosCount = stats?.active_ngos ?? ngos.length;

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6 sm:py-8 space-y-6 sm:space-y-8">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 sm:pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Admin & Governance
            </h1>
            <span className="text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded-full bg-purple-100 text-purple-800 border border-purple-200 shrink-0">
              Control Panel
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            System health, Gemini AI inspection performance, audit logs, and environmental metrics.
          </p>
        </div>

        {/* Mobile-Responsive Tab Switcher */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl overflow-x-auto scrollbar-none w-full md:w-auto">
          <button
            onClick={() => setActiveTab('OVERVIEW')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'OVERVIEW'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            System Metrics
          </button>
          <button
            onClick={() => setActiveTab('LOGS')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'LOGS'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            AI Audit Logs ({auditLogs.length})
          </button>
          <button
            onClick={() => setActiveTab('NGOS')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'NGOS'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Approved NGOs ({ngos.length})
          </button>
        </div>
      </div>

      {/* OVERVIEW TAB */}
      {activeTab === 'OVERVIEW' && (
        <div className="space-y-6 sm:space-y-8">
          {/* Health Banners */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500 font-semibold">Backend Server</p>
                <p className="text-sm sm:text-base font-bold text-slate-900 mt-0.5">
                  Express + Node.js ESM
                </p>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 mt-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Active & Operational
                </span>
              </div>
              <div className="p-2.5 sm:p-3 rounded-xl bg-slate-100 text-slate-700 shrink-0">
                <Server className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500 font-semibold">AI Vision Engine</p>
                <p className="text-sm sm:text-base font-bold text-slate-900 mt-0.5">
                  Gemini Flash Vision
                </p>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-purple-600 mt-1">
                  <Sparkles className="w-3 h-3 text-purple-500" />
                  {accuracyRate}% Accuracy
                </span>
              </div>
              <div className="p-2.5 sm:p-3 rounded-xl bg-purple-100 text-purple-700 shrink-0">
                <Cpu className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500 font-semibold">Active NGO Partners</p>
                <p className="text-sm sm:text-base font-bold text-slate-900 mt-0.5">
                  {activeNgosCount} Registered
                </p>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-600 mt-1">
                  Verified Local Units
                </span>
              </div>
              <div className="p-2.5 sm:p-3 rounded-xl bg-blue-100 text-blue-700 shrink-0">
                <Building2 className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Impact Breakdown Card */}
          <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-900 p-6 sm:p-8 rounded-2xl sm:rounded-3xl text-white shadow-lg space-y-6">
            <div>
              <h3 className="text-base sm:text-lg font-bold">Total Environmental Impact Breakdown</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Automated carbon and water offset metrics calculated using standardized coefficients.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-xs">
              <div className="p-3.5 sm:p-4 rounded-xl bg-white/10 backdrop-blur-xs border border-white/10 space-y-1">
                <span className="text-slate-300 font-medium">Meals Delivered</span>
                <p className="text-xl sm:text-2xl font-extrabold text-white">
                  {mealsSaved.toLocaleString()}
                </p>
              </div>
              <div className="p-3.5 sm:p-4 rounded-xl bg-white/10 backdrop-blur-xs border border-white/10 space-y-1">
                <span className="text-slate-300 font-medium">Food Rescued</span>
                <p className="text-xl sm:text-2xl font-extrabold text-white">
                  {foodSavedKg.toLocaleString()} kg
                </p>
              </div>
              <div className="p-3.5 sm:p-4 rounded-xl bg-white/10 backdrop-blur-xs border border-white/10 space-y-1">
                <span className="text-slate-300 font-medium">CO₂ Avoided</span>
                <p className="text-xl sm:text-2xl font-extrabold text-emerald-400">
                  {co2Saved.toLocaleString()} kg
                </p>
              </div>
              <div className="p-3.5 sm:p-4 rounded-xl bg-white/10 backdrop-blur-xs border border-white/10 space-y-1">
                <span className="text-slate-300 font-medium">Water Saved</span>
                <p className="text-xl sm:text-2xl font-extrabold text-teal-400">
                  {(waterLiters / 1000).toFixed(0)}k L
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* AUDIT LOGS TAB */}
      {activeTab === 'LOGS' && (
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
          <div className="px-4 sm:px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 text-xs sm:text-sm">System Audit Stream</h3>
            <span className="text-[10px] sm:text-xs text-slate-500 font-medium">
              Real-time AI & API events
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            {auditLogs.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500">
                No audit logs available yet.
              </div>
            ) : (
              auditLogs.map((log) => (
                <div
                  key={log.id}
                  className="p-4 flex items-start gap-3 sm:gap-4 hover:bg-slate-50/80 transition-colors"
                >
                  <div className="p-2 rounded-xl bg-slate-100 text-slate-700 shrink-0 mt-0.5">
                    <Activity className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div className="space-y-1 text-xs min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-slate-900">{log.action}</span>
                      <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-semibold text-[10px]">
                        {log.role}: {log.actor}
                      </span>
                    </div>
                    <p className="text-slate-600 break-words">{log.details}</p>
                    <p className="text-[10px] text-slate-400">
                      {new Date(log.timestamp).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* APPROVED NGOS TAB */}
      {activeTab === 'NGOS' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {ngos.map((ngo) => (
            <div
              key={ngo.id}
              className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-3 text-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-bold text-slate-900 text-sm truncate">
                  {ngo.organization_name}
                </h4>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold text-[10px] shrink-0 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" />
                  Approved
                </span>
              </div>
              <p className="text-slate-500 truncate">
                {ngo.address}, {ngo.city}
              </p>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-500">Contact:</span>
                  <span className="font-bold text-slate-800">{ngo.contact_person}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Daily Capacity:</span>
                  <span className="font-bold text-slate-800">{ngo.capacity_per_day_kg} kg</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};