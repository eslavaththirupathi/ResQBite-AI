import React from 'react';
import { HeartHandshake, Utensils, Building2, Truck, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PlatformStats } from '../types';

interface HomeProps {
  stats: PlatformStats;
  onNavigateToDonate: () => void;
  onNavigateToNGO: () => void;
}

export const Home: React.FC<HomeProps> = ({ stats, onNavigateToDonate, onNavigateToNGO }) => {
  return (
    <div className="space-y-16 py-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-900 via-slate-900 to-slate-950 text-white p-8 sm:p-12 shadow-2xl">
        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-500/30">
            <HeartHandshake className="w-4 h-4" /> Direct Surplus Food Rescue
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Connecting Extra Food to Local NGO Networks Instantaneously.
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Eliminate event food waste. Caterers, restaurants, and event hosts can categorize and broadcast surplus food listings directly to verified local shelters and community kitchens.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
            <button
              onClick={onNavigateToDonate}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              Donate Food Now <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onNavigateToNGO}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm border border-slate-700 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              Explore NGO Network
            </button>
          </div>
        </div>
      </section>

      {/* Impact Stats Grid */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs text-center">
          <p className="text-2xl sm:text-3xl font-extrabold text-emerald-600">{stats.total_food_saved_kg} kg</p>
          <p className="text-xs text-slate-500 font-medium mt-1">Food Rescued</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs text-center">
          <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">{stats.total_meals_saved}</p>
          <p className="text-xs text-slate-500 font-medium mt-1">Meals Served</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs text-center">
          <p className="text-2xl sm:text-3xl font-extrabold text-emerald-600">{stats.active_ngos}</p>
          <p className="text-xs text-slate-500 font-medium mt-1">Partner NGOs</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs text-center">
          <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">{stats.total_co2_saved_kg} kg</p>
          <p className="text-xs text-slate-500 font-medium mt-1">CO₂ Prevented</p>
        </div>
      </section>

      {/* How it Works Step-by-Step Process */}
      <section className="space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">How ResQBite Works</h2>
          <p className="text-sm text-slate-600">A seamless 4-step process connecting donors with nearby social workers.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3 relative">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-lg">1</div>
            <h3 className="font-bold text-slate-900 flex items-center gap-2"><Utensils className="w-4 h-4 text-emerald-600" /> Category Input</h3>
            <p className="text-xs text-slate-600 leading-relaxed">Donor inputs dish details, selects food category (Curry, Rice, Bakery), and specifies weight.</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3 relative">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-lg">2</div>
            <h3 className="font-bold text-slate-900 flex items-center gap-2"><Building2 className="w-4 h-4 text-emerald-600" /> Broadcast Listing</h3>
            <p className="text-xs text-slate-600 leading-relaxed">The surplus listing is broadcast live on the local NGO feed with pickup instructions.</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3 relative">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-lg">3</div>
            <h3 className="font-bold text-slate-900 flex items-center gap-2"><Truck className="w-4 h-4 text-emerald-600" /> Single-Click Claim</h3>
            <p className="text-xs text-slate-600 leading-relaxed">Verified local NGOs review the details, claim the batch, and dispatch pickup vehicles.</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3 relative">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-lg">4</div>
            <h3 className="font-bold text-slate-900 flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-emerald-600" /> Distribution</h3>
            <p className="text-xs text-slate-600 leading-relaxed">Food is collected, verified at site, and served safely to local beneficiaries.</p>
          </div>
        </div>
      </section>
    </div>
  );
};