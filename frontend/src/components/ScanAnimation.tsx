import React from 'react';
import { Sparkles, Cpu, ShieldCheck, Search, Loader2 } from 'lucide-react';

interface ScanAnimationProps {
  imagePreview?: string | null;
}

export const ScanAnimation: React.FC<ScanAnimationProps> = ({ imagePreview }) => {
  return (
    <div className="relative w-full rounded-2xl overflow-hidden border border-emerald-500/40 bg-slate-950 p-4 sm:p-6 text-white shadow-2xl flex flex-col items-center justify-center min-h-[320px] sm:min-h-[360px] select-none">
      {/* Background Image Preview */}
      {imagePreview && (
        <img
          src={imagePreview}
          alt="Scanning food item"
          className="absolute inset-0 w-full h-full object-cover opacity-35 blur-[0.5px] scale-105 transition-transform duration-700"
        />
      )}

      {/* Laser Scanning Overlay Animation */}
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/10 via-emerald-500/20 to-transparent pointer-events-none animate-pulse" />
      
      {/* Laser Scan Line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-green-300 to-emerald-500 shadow-[0_0_20px_#10b981] animate-bounce duration-1000" />

      {/* Center AI Card Modal */}
      <div className="relative z-10 flex flex-col items-center text-center space-y-4 max-w-sm w-full px-4 py-6 bg-slate-900/85 backdrop-blur-md rounded-2xl border border-slate-700/80 shadow-2xl">
        {/* Animated Icon Ring */}
        <div className="relative p-3.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shadow-inner">
          <Cpu className="w-7 h-7 sm:w-8 sm:h-8 animate-pulse" />
          <Sparkles className="w-4 h-4 absolute -top-1 -right-1 text-green-300 animate-ping" />
        </div>

        <div>
          <h3 className="text-sm sm:text-base font-bold text-white flex items-center justify-center gap-2">
            <Search className="w-4 h-4 text-emerald-400 animate-bounce" />
            Analyzing Food & Freshness...
          </h3>
          <p className="text-[11px] sm:text-xs text-slate-300 mt-1 leading-relaxed">
            Gemini Vision inspecting food quality, packaging seal, and estimated shelf life.
          </p>
        </div>

        {/* Dynamic Scanning Status Feed */}
        <div className="w-full space-y-2 text-xs text-slate-300 pt-1">
          <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700/50">
            <span className="flex items-center gap-2 text-[11px] font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              Edible Item Detection
            </span>
            <span className="text-emerald-400 font-bold text-[11px] flex items-center gap-1">
              <Loader2 className="w-3 h-3 animate-spin shrink-0" />
              Scanning
            </span>
          </div>

          <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700/50">
            <span className="flex items-center gap-2 text-[11px] font-medium">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              Freshness & Shelf Life
            </span>
            <span className="text-emerald-400 font-bold text-[11px] flex items-center gap-1">
              <Loader2 className="w-3 h-3 animate-spin shrink-0" />
              Evaluating
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};