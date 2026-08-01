import React, { useState } from 'react';
import { PlatformStats, AuditLog, NGO, Donation } from '../types';
import {
  ShieldCheck,
  Cpu,
  Activity,
  Users,
  Building2,
  Utensils,
  Leaf,
  Droplets,
  Server,
  Sparkles,
  Search,
  CheckCircle2,
  AlertCircle,
  Clock,
} from 'lucide-react';

interface AdminDashboardProps {
  stats: PlatformStats;
  auditLogs: AuditLog[];
  ngos: NGO[];
  donations: Donation[];
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ stats, auditLogs, ngos, donations }) => {
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'LOGS' | 'NGOS'>('OVERVIEW');

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Admin & Platform Governance</h1>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-purple-100 text-purple-800 border border-purple-200">
              Control Panel
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            System health, Gemini AI inspection performance, audit logs, and environmental metrics.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab('OVERVIEW')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
              activeTab === 'OVERVIEW' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            System Metrics
          </button>
          <button
            onClick={() => setActiveTab('LOGS')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
              activeTab === 'LOGS' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            AI Audit Logs ({auditLogs.length})
          </button>
          <button
            onClick={() => setActiveTab('NGOS')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
              activeTab === 'NGOS' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Approved NGOs ({ngos.length})
          </button>
        </div>
      </div>

      {activeTab === 'OVERVIEW' && (
        <div className="space-y-8">
          {/* Server & AI Health Banner */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500 font-semibold">Backend Server</p>
                <p className="text-base font-bold text-slate-900 mt-0.5">Express + Node.js ESM</p>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 mt-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> 0.0.0.0:3000 Healthy
                </span>
              </div>
              <div className="p-3 rounded-xl bg-slate-100 text-slate-700">
                <Server className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500 font-semibold">AI Vision Model</p>
                <p className="text-base font-bold text-slate-900 mt-0.5">Gemini 3.6 Flash</p>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-purple-600 mt-1">
                  <Sparkles className="w-3 h-3 text-purple-500" /> {stats.ai_accuracy_rate}% Accuracy Rate
                </span>
              </div>
              <div className="p-3 rounded-xl bg-purple-100 text-purple-700">
                <Cpu className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500 font-semibold">Active NGO Partners</p>
                <p className="text-base font-bold text-slate-900 mt-0.5">{stats.active_ngos} Registered</p>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-600 mt-1">
                  Across 5 Major Cities
                </span>
              </div>
              <div className="p-3 rounded-xl bg-blue-100 text-blue-700">
                <Building2 className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Environmental Savings Summary */}
          <div className="bg-gradient-to-r from-emerald-900 via-slate-900 to-slate-900 p-8 rounded-3xl text-white shadow-lg space-y-6">
            <div>
              <h3 className="text-lg font-bold">Total Environmental Impact Breakdown</h3>
              <p className="text-xs text-slate-400">
                Automated carbon and water offset metrics calculated using standardized UNEP coefficients.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-xs">
              <div className="p-4 rounded-xl bg-white/10 backdrop-blur-xs border border-white/10 space-y-1">
                <span className="text-slate-300 font-medium">Meals Delivered</span>
                <p className="text-2xl font-extrabold text-white">{stats.total_meals_saved}</p>
              </div>
              <div className="p-4 rounded-xl bg-white/10 backdrop-blur-xs border border-white/10 space-y-1">
                <span className="text-slate-300 font-medium">Food Rescued (kg)</span>
                <p className="text-2xl font-extrabold text-white">{stats.total_food_saved_kg} kg</p>
              </div>
              <div className="p-4 rounded-xl bg-white/10 backdrop-blur-xs border border-white/10 space-y-1">
                <span className="text-slate-300 font-medium">CO₂ Avoided</span>
                <p className="text-2xl font-extrabold text-emerald-400">{stats.total_co2_saved_kg} kg</p>
              </div>
              <div className="p-4 rounded-xl bg-white/10 backdrop-blur-xs border border-white/10 space-y-1">
                <span className="text-slate-300 font-medium">Water Saved</span>
                <p className="text-2xl font-extrabold text-teal-400">
                  {(stats.total_water_saved_liters / 1000).toFixed(0)}k L
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'LOGS' && (
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 text-sm">System Audit Stream</h3>
            <span className="text-xs text-slate-500 font-medium">Real-time AI & API events</span>
          </div>

          <div className="divide-y divide-slate-100">
            {auditLogs.map((log) => (
              <div key={log.id} className="p-4 sm:p-5 flex items-start gap-4 hover:bg-slate-50/80 transition-colors">
                <div className="p-2 rounded-xl bg-slate-100 text-slate-700 shrink-0 mt-0.5">
                  <Activity className="w-4 h-4 text-emerald-600" />
                </div>
                <div className="space-y-1 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900">{log.action}</span>
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-semibold text-[10px]">
                      {log.role}: {log.actor}
                    </span>
                  </div>
                  <p className="text-slate-600">{log.details}</p>
                  <p className="text-[10px] text-slate-400">{new Date(log.timestamp).toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'NGOS' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ngos.map((ngo) => (
            <div key={ngo.id} className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-slate-900 text-sm">{ngo.organization_name}</h4>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">
                  Approved
                </span>
              </div>
              <p className="text-slate-500">{ngo.address}, {ngo.city}</p>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-500">Contact Person:</span>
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
