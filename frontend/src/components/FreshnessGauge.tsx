import React from 'react';
import { ShieldCheck, ShieldAlert, Clock, Sparkles } from 'lucide-react';

interface FreshnessGaugeProps {
  score: number;
  shelfLifeHours?: number;
  packagingQuality?: string;
  confidence?: number;
  isFood?: boolean;
}

export const FreshnessGauge: React.FC<FreshnessGaugeProps> = ({
  score = 90,
  shelfLifeHours,
  packagingQuality = 'Good',
  confidence = 90,
  isFood = true,
}) => {
  let colorClass = 'text-emerald-700 bg-emerald-50 border-emerald-200';
  let badgeLabel = 'Optimal Freshness';
  let strokeColor = '#10b981';

  if (!isFood) {
    colorClass = 'text-red-700 bg-red-50 border-red-200';
    badgeLabel = 'Non-Food Item';
    strokeColor = '#ef4444';
  } else if (score >= 85) {
    colorClass = 'text-emerald-700 bg-emerald-50 border-emerald-200';
    badgeLabel = 'Optimal Freshness';
    strokeColor = '#10b981';
  } else if (score >= 65) {
    colorClass = 'text-amber-700 bg-amber-50 border-amber-200';
    badgeLabel = 'Consume Soon';
    strokeColor = '#f59e0b';
  } else {
    colorClass = 'text-red-700 bg-red-50 border-red-200';
    badgeLabel = 'Low Freshness / Risk';
    strokeColor = '#dc2626';
  }

  // Calculate SVG stroke offset for circumference 2 * PI * r = 2 * 3.14159 * 45 = ~283
  const strokeDashoffset = 283 - (283 * Math.min(100, Math.max(0, score))) / 100;

  return (
    <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-xs space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-emerald-100/60 text-emerald-700 shrink-0">
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div>
            <h4 className="text-xs sm:text-sm font-semibold text-slate-900">
              AI Freshness Inspection
            </h4>
            <p className="text-[10px] sm:text-xs text-slate-500">Gemini Vision Analysis</p>
          </div>
        </div>

        <span
          className={`inline-flex items-center gap-1 text-[11px] sm:text-xs px-2.5 py-1 rounded-full font-medium border shrink-0 ${colorClass}`}
        >
          {isFood ? (
            <ShieldCheck className="w-3.5 h-3.5" />
          ) : (
            <ShieldAlert className="w-3.5 h-3.5" />
          )}
          {badgeLabel}
        </span>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-center">
        {/* Score Ring */}
        <div className="md:col-span-5 flex flex-col items-center justify-center p-2">
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="45"
                className="text-slate-100"
                strokeWidth="8"
                stroke="currentColor"
                fill="transparent"
              />
              <circle
                cx="50"
                cy="50"
                r="45"
                stroke={strokeColor}
                strokeWidth="8"
                strokeDasharray="283"
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
                className="transition-all duration-1000 ease-out"
              />
            </svg>
            <div className="absolute text-center">
              <span className="text-xl sm:text-2xl font-bold text-slate-900">{score}</span>
              <span className="text-[10px] sm:text-xs text-slate-500 block font-medium">
                /100 Score
              </span>
            </div>
          </div>
        </div>

        {/* Details List */}
        <div className="md:col-span-7 space-y-2 sm:space-y-2.5 text-xs">
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100">
            <div className="flex items-center gap-2 text-slate-600 font-medium">
              <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 shrink-0" />
              <span>Est. Shelf Life:</span>
            </div>
            <span className="font-semibold text-slate-900">
              {shelfLifeHours ? `${shelfLifeHours} Hours` : 'Immediate'}
            </span>
          </div>

          <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100">
            <div className="flex items-center gap-2 text-slate-600 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600 shrink-0" />
              <span>Packaging Safety:</span>
            </div>
            <span className="font-semibold text-slate-900">{packagingQuality}</span>
          </div>

          <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100">
            <div className="flex items-center gap-2 text-slate-600 font-medium">
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-600 shrink-0" />
              <span>AI Certainty:</span>
            </div>
            <span className="font-semibold text-slate-900">{confidence}% Confidence</span>
          </div>
        </div>
      </div>
    </div>
  );
};