import React, { useState } from 'react';
import { Donation, DonationStatus } from '../types';
import {
  LayoutDashboard,
  PlusCircle,
  Clock,
  Package,
  MapPin,
  CheckCircle2,
  Building2,
  Phone,
  Utensils,
  Leaf,
  Droplets,
  Calendar
} from 'lucide-react';
import { StatusBadge } from '../components/StatusBadge';

interface DonorDashboardProps {
  donations: Donation[];
  onUpdateStatus: (donationId: string, status: DonationStatus) => void;
  onNavigateToDonate: () => void;
}

export const DonorDashboard: React.FC<DonorDashboardProps> = ({
  donations,
  onUpdateStatus,
  onNavigateToDonate
}) => {
  const [filterStatus, setFilterStatus] = useState<string>('All');

  // Filter donor listings
  const filteredDonations = filterStatus === 'All'
    ? donations
    : donations.filter((d) => d.status === filterStatus);

  // Compute donor personal impact metrics
  const totalWeight = donations.reduce((acc, curr) => acc + (Number(curr.estimated_weight_kg) || 0), 0);
  const mealsSaved = Math.round(totalWeight * 2.5);
  const co2Saved = Math.round(totalWeight * 1.5);

  return (
    <div className="space-y-8 py-6 max-w-7xl mx-auto px-4 sm:px-6">
      
      {/* 1. Header & Action Bar */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
            <LayoutDashboard className="w-6 h-6 text-emerald-600" /> Donor Management Hub
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Track your active food listings, monitor NGO claim status, and manage dispatch lifecycle.
          </p>
        </div>

        <button
          onClick={onNavigateToDonate}
          className="w-full sm:w-auto px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer shrink-0"
        >
          <PlusCircle className="w-4 h-4" /> Create New Listing
        </button>
      </div>

      {/* 2. Personal Impact Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <p className="text-2xl font-black text-slate-900">{totalWeight} kg</p>
            <p className="text-xs font-semibold text-slate-500">Total Food Donated</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
            <Utensils className="w-6 h-6" />
          </div>
          <div>
            <p className="text-2xl font-black text-slate-900">{mealsSaved}</p>
            <p className="text-xs font-semibold text-slate-500">Meals Provided</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
            <Leaf className="w-6 h-6" />
          </div>
          <div>
            <p className="text-2xl font-black text-slate-900">{co2Saved} kg</p>
            <p className="text-xs font-semibold text-slate-500">CO₂ Avoided</p>
          </div>
        </div>
      </div>

      {/* 3. Filter Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {['All', 'WAITING_FOR_NGO', 'ACCEPTED', 'PICKUP_IN_PROGRESS', 'COMPLETED'].map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 cursor-pointer ${
              filterStatus === status
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {status === 'All' ? 'All Listings' : status.replace(/_/g, ' ')}
          </button>
        ))}
      </div>

      {/* 4. Listings Feed */}
      {filteredDonations.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-4">
          <div className="w-12 h-12 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto">
            <Utensils className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-800">No Food Listings Found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            You don't have any food listings matching this status filter.
          </p>
          <button
            onClick={onNavigateToDonate}
            className="px-4 py-2 bg-emerald-600 text-white text-xs font-bold rounded-xl"
          >
            List Surplus Food
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredDonations.map((don) => (
            <div
              key={don.id}
              className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
            >
              {/* Left Column: Food Specs */}
              <div className="space-y-3 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[11px] font-bold uppercase tracking-wider">
                    {don.category}
                  </span>
                  <StatusBadge status={don.status} />
                  <span className="text-xs text-slate-400 flex items-center gap-1 ml-auto md:ml-0">
                    <Calendar className="w-3.5 h-3.5" /> {new Date(don.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">{don.food_name}</h3>
                  <p className="text-xs text-slate-500">
                    {don.quantity} (~{don.estimated_weight_kg} kg) • Packaging: <span className="font-semibold text-slate-700">{don.packaging_type}</span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" /> {don.pickup_address}, {don.city}
                  </span>
                  {don.assigned_ngo && (
                    <span className="flex items-center gap-1 font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                      <Building2 className="w-3.5 h-3.5 text-emerald-600" /> Claimed by {don.assigned_ngo.organization_name}
                    </span>
                  )}
                </div>
              </div>

              {/* Right Column: Status Controls */}
              <div className="w-full md:w-auto border-t md:border-t-0 pt-3 md:pt-0 border-slate-100 flex flex-col sm:flex-row items-center gap-2 shrink-0">
                {don.status === 'WAITING_FOR_NGO' && (
                  <span className="text-xs font-semibold text-amber-600 bg-amber-50 border border-amber-200 px-3 py-2 rounded-xl text-center w-full sm:w-auto">
                    Broadcasting to NGOs...
                  </span>
                )}

                {don.status === 'ACCEPTED' && (
                  <button
                    onClick={() => onUpdateStatus(don.id, 'PICKUP_IN_PROGRESS')}
                    className="w-full sm:w-auto px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
                  >
                    Mark Handed to Driver
                  </button>
                )}

                {don.status === 'PICKUP_IN_PROGRESS' && (
                  <button
                    onClick={() => onUpdateStatus(don.id, 'COMPLETED')}
                    className="w-full sm:w-auto px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
                  >
                    Confirm Delivery Completed
                  </button>
                )}

                {don.status === 'COMPLETED' && (
                  <div className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-2 rounded-xl flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Rescued & Handed Over
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};