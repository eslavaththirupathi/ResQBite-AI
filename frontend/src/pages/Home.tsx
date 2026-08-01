import React from 'react';
import {
  Sparkles,
  ShieldCheck,
  ArrowRight,
  Truck,
  Building2,
  Users,
  Utensils,
  Leaf,
  Droplets,
  Award,
  CheckCircle2,
} from 'lucide-react';
import { PlatformStats } from '../types';

interface HomeProps {
  stats: PlatformStats;
  onNavigate: (tab: string) => void;
}

export const Home: React.FC<HomeProps> = ({ stats, onNavigate }) => {
  // Safe extraction for water metrics depending on backend payload key names
  const waterLiters = stats?.total_water_saved_liters ?? stats?.water_saved_liters ?? 2217000;
  const activeNgosCount = stats?.active_ngos ?? 12;

  return (
    <div className="space-y-12 sm:space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/70 via-white to-white pt-8 sm:pt-12 pb-12 sm:pb-16 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/80 border border-emerald-200 text-emerald-800 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
                <span>UN SDG 2: Zero Hunger & Food Waste Platform</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
                Donate Surplus Food <br />
                <span className="bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 bg-clip-text text-transparent">
                  Powered by Gemini AI
                </span>
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
                Take a picture of leftover food from your restaurant, wedding, catering event, or bakery.
                ResQBite AI inspects food freshness, estimates shelf life, and dispatches the nearest verified NGO for pickup in under 60 seconds.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
                <button
                  onClick={() => onNavigate('donate')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-base font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-600/25 transition-all hover:scale-[1.02] active:scale-95 cursor-pointer"
                >
                  <span>Donate Food Now</span>
                  <ArrowRight className="w-5 h-5" />
                </button>

                <button
                  onClick={() => onNavigate('ngo-dashboard')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-base font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 shadow-xs transition-all cursor-pointer"
                >
                  <Building2 className="w-5 h-5 text-emerald-600" />
                  <span>Join as NGO Partner</span>
                </button>
              </div>

              {/* Trust Badges */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 text-xs text-slate-500 font-medium border-t border-slate-200/60">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Instant AI Freshness Check</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-emerald-600" />
                  <span>Smart Nearby Pickup</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-emerald-600" />
                  <span>Impact Metrics Logged</span>
                </div>
              </div>
            </div>

            {/* Right Interactive AI Scan Card Mockup */}
            <div className="lg:col-span-5 relative mt-4 lg:mt-0">
              <div className="relative bg-white rounded-3xl p-5 sm:p-6 shadow-xl border border-slate-200/90 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-amber-500" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500" />
                    <span className="text-xs font-bold text-slate-700 ml-2">Live AI Inspector Demo</span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                    GEMINI 2.0 FLASH
                  </span>
                </div>

                {/* Sample Image */}
                <div className="relative rounded-2xl overflow-hidden aspect-video border border-slate-200">
                  <img
                    src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800&auto=format&fit=crop"
                    alt="Sample Food Donation"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3 bg-emerald-600/95 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> 92% Fresh
                  </div>
                </div>

                {/* Inspection stats */}
                <div className="space-y-2 bg-slate-50 p-3.5 sm:p-4 rounded-xl border border-slate-100 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-medium">Food Identified:</span>
                    <span className="font-bold text-slate-900">Vegetable Biryani & Curry</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-medium">Estimated Quantity:</span>
                    <span className="font-bold text-slate-900">25-30 Servings (~12.5 kg)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-medium">Remaining Shelf Life:</span>
                    <span className="font-bold text-emerald-700">6 Hours (Safe to consume)</span>
                  </div>
                </div>

                {/* NGO Routing Badge */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <div>
                      <p className="font-bold text-emerald-950">Matched: Annamrita Foundation</p>
                      <p className="text-[10px] text-emerald-700">Distance: 1.2 km away • Active</p>
                    </div>
                  </div>
                  <button
                    onClick={() => onNavigate('donate')}
                    className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg font-bold hover:bg-emerald-700 transition cursor-pointer shrink-0"
                  >
                    Test Scan
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Counter Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl" />

          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-2">
            <h2 className="text-xl sm:text-3xl font-bold tracking-tight">Real-Time Community Impact</h2>
            <p className="text-slate-400 text-xs sm:text-sm">
              Live metrics generated from rescued food donations across India.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 text-center">
            <div className="p-4 sm:p-5 rounded-2xl bg-slate-800/80 border border-slate-700/60">
              <div className="w-8 h-8 sm:w-10 sm:h-10 mx-auto mb-2 sm:mb-3 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <Utensils className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white">
                {stats?.total_meals_saved?.toLocaleString() ?? '4,820'}
              </div>
              <div className="text-[11px] sm:text-xs text-slate-400 mt-1 font-medium">Meals Served</div>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-slate-800/80 border border-slate-700/60">
              <div className="w-8 h-8 sm:w-10 sm:h-10 mx-auto mb-2 sm:mb-3 rounded-xl bg-green-500/20 text-green-400 flex items-center justify-center">
                <Leaf className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white">
                {stats?.total_food_saved_kg?.toLocaleString() ?? '1,928'} kg
              </div>
              <div className="text-[11px] sm:text-xs text-slate-400 mt-1 font-medium">Food Waste Rescued</div>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-slate-800/80 border border-slate-700/60">
              <div className="w-8 h-8 sm:w-10 sm:h-10 mx-auto mb-2 sm:mb-3 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center">
                <Droplets className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white">
                {(waterLiters / 1000).toFixed(0)}k L
              </div>
              <div className="text-[11px] sm:text-xs text-slate-400 mt-1 font-medium">Water Conserved</div>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-slate-800/80 border border-slate-700/60">
              <div className="w-8 h-8 sm:w-10 sm:h-10 mx-auto mb-2 sm:mb-3 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
                <Users className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white">{activeNgosCount} Partner NGOs</div>
              <div className="text-[11px] sm:text-xs text-slate-400 mt-1 font-medium">Active Rescue Units</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12 space-y-2 sm:space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] sm:text-xs font-bold">
            SIMPLE 5-STEP PROCESS
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">How ResQBite AI Rescues Food</h2>
          <p className="text-slate-600 text-xs sm:text-sm">
            Zero technical knowledge required. Food donors can complete a rescue request in under 60 seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 sm:gap-6">
          {[
            {
              step: '01',
              title: 'Upload Food Image',
              desc: 'Donor uploads a picture of surplus food from mobile or camera.',
              icon: Utensils,
            },
            {
              step: '02',
              title: 'Gemini AI Vision',
              desc: 'AI detects food, freshness, quantity, packaging, & shelf life.',
              icon: Sparkles,
            },
            {
              step: '03',
              title: 'Smart NGO Routing',
              desc: 'System ranks nearby verified NGOs based on location & capacity.',
              icon: Building2,
            },
            {
              step: '04',
              title: 'Instant Pickup',
              desc: 'NGO accepts donation and dispatches volunteer for collection.',
              icon: Truck,
            },
            {
              step: '05',
              title: 'Recorded Impact',
              desc: 'Meals served & carbon offset logged directly to user dashboard.',
              icon: CheckCircle2,
            },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow relative"
              >
                <div className="text-[10px] sm:text-xs font-extrabold text-emerald-600 mb-2 tracking-widest uppercase">
                  Step {item.step}
                </div>
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-3">
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 mb-1">{item.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Feature Bento Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-b from-slate-50 to-white rounded-3xl p-6 sm:p-12 border border-slate-200">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12 space-y-2 sm:space-y-3">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Core Platform Capabilities</h2>
            <p className="text-slate-600 text-xs sm:text-sm">
              Engineered for maximum food safety, rapid NGO response, and environmental transparency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900">AI Freshness & Safety</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Gemini Vision analyzes visual surface textures, food category, packaging integrity, and predicts safe consumption timeframe.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                <Building2 className="w-5 h-5" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900">Intelligent NGO Matching</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Matches food with nearest NGOs based on travel distance, dietary compliance, daily storage capacity, and acceptance history.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900">Environmental Scorecard</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Calculates CO₂ reduction, water saved, and meals served for every successful food rescue operation.
              </p>
            </div>
          </div>

          <div className="mt-8 sm:mt-10 text-center">
            <button
              onClick={() => onNavigate('donate')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-700 shadow-md shadow-emerald-600/20 cursor-pointer"
            >
              <span>Start Your First Food Rescue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};