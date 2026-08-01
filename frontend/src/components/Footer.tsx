import React from 'react';
import { HeartHandshake, Sparkles, ShieldCheck, Heart } from 'lucide-react';

interface FooterProps {
  onNavigate: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pt-10 sm:pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 pb-8 sm:pb-10 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="space-y-3 sm:space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white shrink-0">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <span className="font-bold text-lg text-white">ResQBite AI</span>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                <Sparkles className="w-2.5 h-2.5 inline mr-0.5" /> AI
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              India's smartest AI-powered food rescue ecosystem. Inspecting food freshness with Gemini AI & connecting surplus caterers with nearby NGOs to eliminate hunger.
            </p>
          </div>

          {/* Quick Actions */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Quick Actions</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => onNavigate('donate')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer text-left"
                >
                  Donate Surplus Food
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('ngo-dashboard')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer text-left"
                >
                  Join as Registered NGO
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('donor-dashboard')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer text-left"
                >
                  Track Active Pickups
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('admin')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer text-left"
                >
                  Admin System Oversight
                </button>
              </li>
            </ul>
          </div>

          {/* AI Specs */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">AI & Safety Specs</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                Gemini Vision Freshness Model
              </li>
              <li>Shelf Life & Packaging Inspection</li>
              <li>Smart Proximity NGO Router</li>
              <li>UN SDG Goal 2 (Zero Hunger) Compliant</li>
            </ul>
          </div>

          {/* Impact Target */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Impact Target</h4>
            <p className="text-xs text-slate-400 leading-relaxed mb-3">
              Zero edible food wasted. Over 4,800+ meals saved across Mumbai, Delhi, Bengaluru, Hyderabad & Chennai.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-xs text-emerald-400 font-medium">
              <span>96.4% AI Accuracy Rate</span>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3 text-center sm:text-left">
          <p>© {new Date().getFullYear()} ResQBite AI. Built for Zero Hunger & Food Waste Reduction.</p>
          <div className="flex items-center gap-1">
            <span>Powered by</span>
            <span className="font-semibold text-slate-300">Team Next-Era</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 ml-1" />
          </div>
        </div>

      </div>
    </footer>
  );
};