import React from 'react';
import { HeartHandshake, Building2, Utensils, ShieldCheck, Heart } from 'lucide-react';

interface FooterProps {
  onNavigate?: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-950 text-slate-400 text-xs border-t border-slate-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Column */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-white font-bold text-base">
              <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <span>ResQBite</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              India's direct surplus food rescue network. Connecting surplus caterers, event hosts, and restaurants directly with verified local NGOs to eliminate hunger.
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="font-bold text-white mb-3 text-sm">Quick Actions</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onNavigate?.('donate')} className="hover:text-emerald-400 transition-colors cursor-pointer">
                  Donate Surplus Food
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate?.('ngo-portal')} className="hover:text-emerald-400 transition-colors cursor-pointer">
                  Join as Partner NGO
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate?.('donor-dashboard')} className="hover:text-emerald-400 transition-colors cursor-pointer">
                  Track Active Listings
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate?.('admin')} className="hover:text-emerald-400 transition-colors cursor-pointer">
                  Impact Dashboard
                </button>
              </li>
            </ul>
          </div>

          {/* Platform Standards */}
          <div>
            <h4 className="font-bold text-white mb-3 text-sm">Safety & Operations</h4>
            <ul className="space-y-2 text-slate-400">
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> Direct Category Verification
              </li>
              <li>Packaging & Hygiene Guidance</li>
              <li>Smart Local NGO Dispatch</li>
              <li>UN SDG Goal 2 (Zero Hunger) Aligned</li>
            </ul>
          </div>

          {/* Impact Goals */}
          <div>
            <h4 className="font-bold text-white mb-3 text-sm">Impact Target</h4>
            <p className="text-slate-400 leading-relaxed mb-3">
              Zero edible food wasted across Hyderabad, Mumbai, Delhi, Bengaluru, and Chennai.
            </p>
            <div className="inline-block px-3 py-1.5 rounded-lg bg-emerald-950/60 border border-emerald-800/50 text-emerald-400 font-semibold text-[11px]">
              Direct Food Rescue Network
            </div>
          </div>

        </div>

        <hr className="border-slate-800 my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[11px]">
          <p>© {new Date().getFullYear()} ResQBite. Built for Zero Hunger & Food Waste Reduction.</p>
          <p className="flex items-center gap-1">
            Powered by <span className="font-bold text-slate-300">Team Next-Era</span> <Heart className="w-3 h-3 text-red-500 fill-red-500" />
          </p>
        </div>
      </div>
    </footer>
  );
};