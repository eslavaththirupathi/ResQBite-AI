import React from 'react';
import { Sparkles, Cpu, ShieldCheck, Search } from 'lucide-react';

interface ScanAnimationProps {
  imagePreview?: string | null;
}

export const ScanAnimation: React.FC<ScanAnimationProps> = ({ imagePreview }) => {
  return (
    <div className="relative w-full rounded-2xl overflow-hidden border border-emerald-500/30 bg-slate-950 p-6 text-white shadow-xl flex flex-col items-center justify-center min-h-[320px]">
      {imagePreview && (
        <img
          src={imagePreview}
          alt="Scanning target"
          className="absolute inset-0 w-full h-full object-cover opacity-40 blur-[1px]"
        />
      )}

      {/* Laser scan line overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-500/20 to-transparent animate-pulse" />
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-green-300 to-emerald-500 shadow-[0_0_15px_#10b981] animate-[bounce_2s_infinite]" />

      <div className="relative z-10 flex flex-col items-center text-center space-y-4 max-w-sm px-4 py-6 bg-slate-900/80 backdrop-blur-md rounded-2xl border border-slate-700/80">
        <div className="relative p-4 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 animate-spin-slow">
          <Cpu className="w-8 h-8 animate-pulse" />
          <Sparkles className="w-4 h-4 absolute top-1 right-1 text-green-300 animate-ping" />
        </div>

        <div>
          <h3 className="text-base font-semibold text-white flex items-center justify-center gap-2">
            <Search className="w-4 h-4 text-emerald-400 animate-bounce" />
            Analyzing Food & Freshness...
          </h3>
          <p className="text-xs text-slate-300 mt-1">
            Gemini 3.6 Vision inspecting food quality, packaging seal, and estimated shelf life.
          </p>
        </div>

        {/* Dynamic scanning steps */}
        <div className="w-full space-y-2 text-xs text-slate-300">
          <div className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700/50">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              Edible Item Detection
            </span>
            <span className="text-emerald-400 font-medium">Scanning...</span>
          </div>
          <div className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700/50">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              Freshness & Shelf Life Score
            </span>
            <span className="text-emerald-400 font-medium">Calculating...</span>
          </div>
        </div>
      </div>
    </div>
  );
};
