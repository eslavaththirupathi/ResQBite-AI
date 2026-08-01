import React from 'react';
import { DonationStatus } from '../types';
import {
  Clock,
  CheckCircle2,
  Truck,
  AlertCircle,
  PackageCheck,
  XCircle,
  Sparkles,
  Loader2,
} from 'lucide-react';

interface StatusBadgeProps {
  status: DonationStatus;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className = '' }) => {
  switch (status) {
    case 'PENDING_AI':
      return (
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200 ${className}`}
        >
          <Loader2 className="w-3.5 h-3.5 text-purple-600 animate-spin shrink-0" />
          AI Inspecting...
        </span>
      );

    case 'AI_COMPLETED':
      return (
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200 ${className}`}
        >
          <Sparkles className="w-3.5 h-3.5 text-teal-600 shrink-0" />
          AI Verified
        </span>
      );

    case 'WAITING_FOR_NGO':
      return (
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200 ${className}`}
        >
          <Clock className="w-3.5 h-3.5 text-amber-600 animate-pulse shrink-0" />
          Waiting for NGO
        </span>
      );

    case 'ACCEPTED':
      return (
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 ${className}`}
        >
          <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
          Accepted by NGO
        </span>
      );

    case 'PICKUP_IN_PROGRESS':
      return (
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200 ${className}`}
        >
          <Truck className="w-3.5 h-3.5 text-purple-600 animate-bounce shrink-0" />
          Pickup in Progress
        </span>
      );

    case 'DELIVERED':
    case 'COMPLETED':
      return (
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 ${className}`}
        >
          <PackageCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
          Completed
        </span>
      );

    case 'CANCELLED':
    case 'EXPIRED':
      return (
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold bg-red-50 text-red-700 border border-red-200 ${className}`}
        >
          <XCircle className="w-3.5 h-3.5 text-red-600 shrink-0" />
          Expired / Cancelled
        </span>
      );

    default:
      return (
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200 ${className}`}
        >
          <AlertCircle className="w-3.5 h-3.5 text-slate-500 shrink-0" />
          {status}
        </span>
      );
  }
};