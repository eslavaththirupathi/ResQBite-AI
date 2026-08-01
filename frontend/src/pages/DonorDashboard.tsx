import React, { useState } from 'react';
import { Donation } from '../types';
import { StatusBadge } from '../components/StatusBadge';
import {
  Utensils,
  Clock,
  CheckCircle2,
  Award,
  MapPin,
  Search,
  Filter,
  PlusCircle,
  X,
} from 'lucide-react';

interface DonorDashboardProps {
  donations: Donation[];
  onUpdateStatus: (donationId: string, status: string) => void;
  onNavigate: (tab: string) => void;
}

export const DonorDashboard: React.FC<DonorDashboardProps> = ({
  donations = [],
  onUpdateStatus,
  onNavigate,
}) => {
  const [selectedDonation, setSelectedDonation] = useState<Donation | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const completedCount = donations.filter((d) => d.status === 'COMPLETED').length;
  const pendingCount = donations.filter(
    (d) => d.status !== 'COMPLETED' && d.status !== 'CANCELLED'
  ).length;
  const totalMeals = donations.reduce((acc, curr) => acc + (curr?.impact?.meals_saved || 0), 0);
  const totalKg = donations.reduce((acc, curr) => acc + (curr?.impact?.food_saved_kg || 0), 0);

  const filteredDonations = donations.filter((d) => {
    const matchesCategory = filterCategory === 'ALL' || d.category === filterCategory;
    const matchesSearch =
      (d?.food_name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (d?.pickup_address || '').toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6 sm:py-8 space-y-6 sm:space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 sm:pb-6 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Donor Hub & History
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Track your surplus food donations, NGO pickup status, and logged environmental impact.
          </p>
        </div>

        <button
          onClick={() => onNavigate('donate')}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs sm:text-sm shadow-md hover:bg-emerald-700 transition cursor-pointer self-start sm:self-auto w-full sm:w-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>New Food Donation</span>
        </button>
      </div>

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold">Meals Saved</span>
            <div className="p-1.5 sm:p-2 rounded-xl bg-emerald-100 text-emerald-700 shrink-0">
              <Utensils className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-bold text-slate-900">{totalMeals} Meals</div>
          <div className="text-[10px] sm:text-[11px] text-emerald-600 font-medium">
            ~{totalKg} kg surplus rescued
          </div>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold">Pending Pickups</span>
            <div className="p-1.5 sm:p-2 rounded-xl bg-amber-100 text-amber-700 shrink-0">
              <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-bold text-slate-900">{pendingCount} Active</div>
          <div className="text-[10px] sm:text-[11px] text-amber-600 font-medium">
            Broadcasted to NGOs
          </div>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold">Completed</span>
            <div className="p-1.5 sm:p-2 rounded-xl bg-blue-100 text-blue-700 shrink-0">
              <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-bold text-slate-900">{completedCount} Done</div>
          <div className="text-[10px] sm:text-[11px] text-blue-600 font-medium">
            Delivered to kitchens
          </div>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold">Impact Score</span>
            <div className="p-1.5 sm:p-2 rounded-xl bg-purple-100 text-purple-700 shrink-0">
              <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-bold text-slate-900">96 / 100</div>
          <div className="text-[10px] sm:text-[11px] text-purple-600 font-medium">
            Zero-Hunger Champion
          </div>
        </div>
      </div>

      {/* Search & Filter Control */}
      <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200/90 shadow-xs flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search food or pickup location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
          />
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-2 w-full sm:w-auto">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="text-xs font-semibold text-slate-700 shrink-0">Category:</span>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-medium focus:outline-hidden"
            >
              <option value="ALL">All Categories</option>
              <option value="Rice">Rice & Biryani</option>
              <option value="Bakery">Bakery & Breads</option>
              <option value="Mixed Meal">Buffet / Mixed Meals</option>
              <option value="Fruits">Fruits & Produce</option>
            </select>
          </div>
        </div>
      </div>

      {/* Donations List */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
        <div className="px-4 sm:px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-xs sm:text-sm">
            Donation Records ({filteredDonations.length})
          </h3>
        </div>

        {filteredDonations.length === 0 ? (
          <div className="p-8 sm:p-12 text-center text-slate-500 space-y-3">
            <Utensils className="w-8 h-8 sm:w-10 sm:h-10 mx-auto text-slate-300" />
            <p className="text-xs sm:text-sm font-semibold">No donation records match your filter.</p>
            {(searchQuery || filterCategory !== 'ALL') && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setFilterCategory('ALL');
                }}
                className="text-xs font-bold text-emerald-600 hover:underline cursor-pointer"
              >
                Reset Filters
              </button>
            )}
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredDonations.map((item) => (
              <div
                key={item.id}
                className="p-4 sm:p-6 hover:bg-slate-50/80 transition-colors flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3.5 sm:gap-4 w-full sm:w-auto">
                  <img
                    src={item.image_url}
                    alt={item.food_name}
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl object-cover border border-slate-200 shrink-0"
                  />
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="font-bold text-slate-900 text-xs sm:text-sm truncate">
                        {item.food_name}
                      </h4>
                      <StatusBadge status={item.status} />
                    </div>

                    <p className="text-[11px] sm:text-xs text-slate-500 flex items-center gap-1.5 flex-wrap">
                      <span className="font-medium text-slate-700">{item.quantity}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1 truncate max-w-[180px] sm:max-w-none">
                        <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                        {item.pickup_address}
                      </span>
                    </p>

                    <div className="flex items-center gap-2 sm:gap-3 text-[10px] sm:text-[11px] text-slate-500 pt-1 flex-wrap">
                      <span className="text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                        {item.impact?.meals_saved || 20} Meals Saved
                      </span>
                      <span>Freshness: {item.ai_analysis?.freshness_score || 90}%</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto justify-end pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                  <button
                    onClick={() => setSelectedDonation(item)}
                    className="flex-1 sm:flex-initial px-3 sm:px-4 py-2 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition cursor-pointer text-center"
                  >
                    View Timeline
                  </button>

                  {item.status !== 'COMPLETED' && (
                    <button
                      onClick={() => onUpdateStatus(item.id, 'COMPLETED')}
                      className="flex-1 sm:flex-initial px-3 py-2 rounded-xl text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition cursor-pointer text-center"
                    >
                      Complete Pickup
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Status Timeline Modal */}
      {selectedDonation && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-5 sm:p-8 space-y-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3 sm:pb-4 border-b border-slate-100">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900">
                  {selectedDonation.food_name}
                </h3>
                <p className="text-[11px] sm:text-xs text-slate-500">
                  Donation ID: #{selectedDonation.id}
                </p>
              </div>
              <button
                onClick={() => setSelectedDonation(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Timeline Steps */}
            <div className="space-y-5 relative pl-4 border-l-2 border-slate-200 text-xs">
              <div className="relative pl-4">
                <div className="absolute -left-[21px] top-0 w-3.5 h-3.5 rounded-full bg-emerald-600 ring-4 ring-emerald-100" />
                <p className="font-bold text-slate-900">1. Donation Created & AI Verified</p>
                <p className="text-slate-500 mt-0.5">
                  Gemini AI verified freshness at{' '}
                  {selectedDonation.ai_analysis?.freshness_score || 90}% score.
                </p>
              </div>

              <div className="relative pl-4">
                <div
                  className={`absolute -left-[21px] top-0 w-3.5 h-3.5 rounded-full ${
                    selectedDonation.assigned_ngo
                      ? 'bg-emerald-600 ring-4 ring-emerald-100'
                      : 'bg-amber-500 ring-4 ring-amber-100'
                  }`}
                />
                <p className="font-bold text-slate-900">2. NGO Assignment</p>
                <p className="text-slate-500 mt-0.5">
                  {selectedDonation.assigned_ngo
                    ? `Accepted by ${selectedDonation.assigned_ngo.organization_name}`
                    : 'Broadcasted to nearby registered NGOs in radius.'}
                </p>
              </div>

              <div className="relative pl-4">
                <div
                  className={`absolute -left-[21px] top-0 w-3.5 h-3.5 rounded-full ${
                    selectedDonation.status === 'COMPLETED'
                      ? 'bg-emerald-600 ring-4 ring-emerald-100'
                      : 'bg-slate-300'
                  }`}
                />
                <p className="font-bold text-slate-900">3. Pickup & Community Delivery</p>
                <p className="text-slate-500 mt-0.5">
                  {selectedDonation.status === 'COMPLETED'
                    ? 'Food collected safely & served to community.'
                    : 'Pickup window active.'}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setSelectedDonation(null)}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 cursor-pointer"
              >
                Close Timeline
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};