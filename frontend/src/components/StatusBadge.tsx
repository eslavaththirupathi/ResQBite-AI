import React from 'react';
import { DonationStatus } from '../types';
import { Clock, CheckCircle2, Truck, AlertCircle, PackageCheck, XCircle } from 'lucide-react';

interface StatusBadgeProps {
  status: DonationStatus;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className = '' }) => {
  switch (status) {
    case 'WAITING_FOR_NGO':
      return (
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200 ${className}`}>
          <Clock className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
          Waiting for NGO
        </span>
      );
    case 'ACCEPTED':
      return (
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200 ${className}`}>
          <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
          Accepted by NGO
        </span>
      );
    case 'PICKUP_IN_PROGRESS':
      return (
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-purple-50 text-purple-700 border border-purple-200 ${className}`}>
          <Truck className="w-3.5 h-3.5 text-purple-600 animate-bounce" />
          Pickup in Progress
        </span>
      );
    case 'DELIVERED':
    case 'COMPLETED':
      return (
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 ${className}`}>
          <PackageCheck className="w-3.5 h-3.5 text-emerald-600" />
          Completed
        </span>
      );
    case 'CANCELLED':
    case 'EXPIRED':
      return (
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-red-50 text-red-700 border border-red-200 ${className}`}>
          <XCircle className="w-3.5 h-3.5 text-red-600" />
          Expired / Cancelled
        </span>
      );
    default:
      return (
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-gray-50 text-gray-600 border border-gray-200 ${className}`}>
          <AlertCircle className="w-3.5 h-3.5" />
          {status}
        </span>
      );
  }
};
