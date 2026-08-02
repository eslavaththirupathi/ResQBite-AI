import React, { useState, useMemo } from 'react';
import { Donation, NGO, FoodCategory } from '../types';
import {
  Building2,
  MapPin,
  Phone,
  Package,
  CheckCircle2,
  Clock,
  Filter,
  Plus,
  Search,
  AlertTriangle,
  Utensils,
  ChevronRight,
  ShieldCheck,
  X
} from 'lucide-react';
import { StatusBadge } from '../components/StatusBadge';

interface NGODashboardProps {
  donations: Donation[];
  ngos: NGO[];
  onAcceptDonation: (donationId: string, ngoName: string) => void;
  onRegisterNGO: (ngoData: any) => void;
}

const CATEGORY_FILTERS: (FoodCategory | 'All')[] = [
  'All',
  'Rice & Grains',
  'Curry & Gravy',
  'Breads & Roti',
  'Bakery & Snacks',
  'Fruits & Vegetables',
  'Dairy & Beverages',
  'Desserts',
  'Mixed Meal',
  'Packaged Food'
];

export const NGODashboard: React.FC<NGODashboardProps> = ({
  donations,
  ngos,
  onAcceptDonation,
  onRegisterNGO
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<FoodCategory | 'All'>('All');
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [activeNgoName, setActiveNgoName] = useState(
    ngos[0]?.organization_name || 'Annamrita Foundation'
  );

  const [newNgo, setNewNgo] = useState({
    organization_name: '',
    registration_number: '',
    contact_person: '',
    phone: '',
    email: '',
    address: '',
    city: 'Hyderabad',
    capacity_per_day_kg: 250
  });

  // Extract unique cities
  const cities = useMemo(() => {
    return ['All', ...Array.from(new Set(donations.map((d) => d.city)))];
  }, [donations]);

  // Filter donations dynamically
  const filteredDonations = useMemo(() => {
    return donations.filter((item) => {
      const matchesCity = selectedCity === 'All' || item.city === selectedCity;
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch =
        item.food_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.donor_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.pickup_address.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCity && matchesCategory && matchesSearch;
    });
  }, [donations, selectedCity, selectedCategory, searchQuery]);

  // KPI Metrics
  const stats = useMemo(() => {
    const waiting = donations.filter((d) => d.status === 'WAITING_FOR_NGO');
    const claimed = donations.filter((d) => d.status !== 'WAITING_FOR_NGO');
    const totalWeight = waiting.reduce((acc, curr) => acc + (Number(curr.estimated_weight_kg) || 0), 0);
    return { waitingCount: waiting.length, claimedCount: claimed.length, totalWeight };
  }, [donations]);

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onRegisterNGO(newNgo);
    setShowRegisterModal(false);
    setNewNgo({
      organization_name: '',
      registration_number: '',
      contact_person: '',
      phone: '',
      email: '',
      address: '',
      city: 'Hyderabad',
      capacity_per_day_kg: 250
    });
  };

  return (
    <div className="space-y-8 py-6 max-w-7xl mx-auto px-4 sm:px-6">
      
      {/* 1. Top Header & Active NGO Selector */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
              <Building2 className="w-6 h-6" />
            </span>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                NGO Food Rescue Network
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Browse and claim fresh surplus meals from local catering & event partners.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div className="flex flex-col text-right hidden sm:block">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Operating As</span>
            <span className="text-xs font-bold text-slate-800">{activeNgoName}</span>
          </div>

          <select
            value={activeNgoName}
            onChange={(e) => setActiveNgoName(e.target.value)}
            className="px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-700 focus:ring-2 focus:ring-emerald-500 outline-hidden"
          >
            {ngos.map((ngo) => (
              <option key={ngo.id} value={ngo.organization_name}>
                {ngo.organization_name} ({ngo.city})
              </option>
            ))}
          </select>

          <button
            onClick={() => setShowRegisterModal(true)}
            className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Register Partner
          </button>
        </div>
      </div>

      {/* 2. Overview Metrics Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 sm:p-5 rounded-2xl flex items-center gap-4">
          <div className="p-3 bg-emerald-600 text-white rounded-xl shadow-xs">
            <Utensils className="w-5 h-5" />
          </div>
          <div>
            <p className="text-2xl font-black text-slate-900">{stats.waitingCount}</p>
            <p className="text-xs font-semibold text-slate-600">Available For Pickup</p>
          </div>
        </div>

        <div className="bg-amber-500/10 border border-amber-500/20 p-4 sm:p-5 rounded-2xl flex items-center gap-4">
          <div className="p-3 bg-amber-500 text-white rounded-xl shadow-xs">
            <Package className="w-5 h-5" />
          </div>
          <div>
            <p className="text-2xl font-black text-slate-900">{stats.totalWeight} kg</p>
            <p className="text-xs font-semibold text-slate-600">Ready Surplus Weight</p>
          </div>
        </div>

        <div className="bg-blue-500/10 border border-blue-500/20 p-4 sm:p-5 rounded-2xl flex items-center gap-4">
          <div className="p-3 bg-blue-600 text-white rounded-xl shadow-xs">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <p className="text-2xl font-black text-slate-900">{stats.claimedCount}</p>
            <p className="text-xs font-semibold text-slate-600">Batches Rescued</p>
          </div>
        </div>
      </div>

      {/* 3. Search and Multi-Filter Controls */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
        
        {/* Search Input & City Dropdown */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search dish name, donor, or area..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 text-xs text-slate-900 placeholder:text-slate-400"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 sm:w-auto">
            <span className="text-xs font-semibold text-slate-500 shrink-0 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" /> City:
            </span>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-700 focus:ring-2 focus:ring-emerald-500"
            >
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Pill Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pt-1 pb-1 scrollbar-none">
          <span className="text-xs font-semibold text-slate-400 shrink-0 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Category:
          </span>
          {CATEGORY_FILTERS.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 4. Live Broadcast Cards */}
      {filteredDonations.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
          <div className="w-12 h-12 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto">
            <Utensils className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-800">No Food Listings Found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Try adjusting your search keywords, city filter, or category selection.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredDonations.map((don) => {
            const isWaiting = don.status === 'WAITING_FOR_NGO';
            const isUrgent = don.freshness_condition?.includes('< 2 hrs');

            return (
              <div
                key={don.id}
                className={`bg-white rounded-2xl border transition-all shadow-xs hover:shadow-md p-6 space-y-4 relative ${
                  isUrgent && isWaiting ? 'border-amber-300 ring-1 ring-amber-200' : 'border-slate-200/90'
                }`}
              >
                {/* Card Top Meta */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[11px] font-bold uppercase tracking-wider">
                        {don.category}
                      </span>
                      {isUrgent && isWaiting && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 text-[10px] font-bold">
                          <AlertTriangle className="w-3 h-3 text-amber-600" /> Urgent Pickup
                        </span>
                      )}
                    </div>
                    <h3 className="font-bold text-slate-900 text-base sm:text-lg">{don.food_name}</h3>
                    <p className="text-xs text-slate-500">
                      Posted by <span className="font-semibold text-slate-700">{don.donor_name}</span> ({don.donor_type})
                    </p>
                  </div>

                  <StatusBadge status={don.status} />
                </div>

                {/* Key Spec Grid */}
                <div className="grid grid-cols-3 gap-2 text-xs bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                  <div>
                    <p className="text-slate-400 font-medium">Quantity</p>
                    <p className="font-bold text-slate-800 mt-0.5">{don.quantity}</p>
                    <p className="text-[10px] text-slate-500">~{don.estimated_weight_kg} kg</p>
                  </div>
                  <div>
                    <p className="text-slate-400 font-medium">Condition</p>
                    <p className="font-bold text-slate-800 mt-0.5">{don.freshness_condition}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 font-medium">Packaging</p>
                    <p className="font-bold text-slate-800 mt-0.5 truncate">{don.packaging_type}</p>
                  </div>
                </div>

                {/* Location & Contact Info */}
                <div className="space-y-1.5 text-xs text-slate-600 pt-1">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="font-medium text-slate-800 truncate">{don.pickup_address}, {don.city}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                    <a href={`tel:${don.donor_phone}`} className="hover:underline font-semibold text-slate-700">
                      {don.donor_phone}
                    </a>
                  </div>
                </div>

                {/* Claim CTA Button */}
                {isWaiting ? (
                  <button
                    onClick={() => onAcceptDonation(don.id, activeNgoName)}
                    className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/15 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
                  >
                    <CheckCircle2 className="w-4.5 h-4.5" /> Claim Food Batch for {activeNgoName}
                  </button>
                ) : (
                  <div className="text-xs text-slate-700 font-semibold bg-slate-100 border border-slate-200 px-3 py-2.5 rounded-xl flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" /> Rescued by:
                    </span>
                    <span className="font-bold text-slate-900">
                      {don.assigned_ngo?.organization_name || activeNgoName}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* 5. Partner Registration Modal */}
      {showRegisterModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-emerald-600" /> Onboard NGO Partner
              </h2>
              <button
                onClick={() => setShowRegisterModal(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleRegisterSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Organization Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Robin Hood Army"
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                  value={newNgo.organization_name}
                  onChange={(e) => setNewNgo({ ...newNgo, organization_name: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Registration # *</label>
                  <input
                    type="text"
                    required
                    placeholder="NGO-HYD-2026"
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                    value={newNgo.registration_number}
                    onChange={(e) => setNewNgo({ ...newNgo, registration_number: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">City *</label>
                  <input
                    type="text"
                    required
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                    value={newNgo.city}
                    onChange={(e) => setNewNgo({ ...newNgo, city: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Contact Person *</label>
                  <input
                    type="text"
                    required
                    placeholder="Name"
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                    value={newNgo.contact_person}
                    onChange={(e) => setNewNgo({ ...newNgo, contact_person: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765..."
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                    value={newNgo.phone}
                    onChange={(e) => setNewNgo({ ...newNgo, phone: e.target.value })}
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowRegisterModal(false)}
                  className="w-1/2 py-2.5 rounded-xl border border-slate-300 font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-xs cursor-pointer"
                >
                  Save & Activate
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};