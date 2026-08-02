import React, { useState } from 'react';
import { FoodCategory, FreshnessCondition } from '../types';
import { Utensils, MapPin, Phone, User, Package, CheckCircle2, ArrowRight } from 'lucide-react';

interface DonateProps {
  onDonationCreated: (donationData: any) => void;
  onNavigateToNGO: () => void;
}

const CATEGORIES: FoodCategory[] = [
  'Rice & Grains',
  'Curry & Gravy',
  'Breads & Roti',
  'Bakery & Snacks',
  'Fruits & Vegetables',
  'Dairy & Beverages',
  'Desserts',
  'Mixed Meal',
  'Packaged Food',
];

const CONDITIONS: FreshnessCondition[] = [
  'Freshly Prepared (< 2 hrs)',
  'Good Condition (2-5 hrs)',
  'Consume Promptly (< 2 hrs left)',
];

export const Donate: React.FC<DonateProps> = ({ onDonationCreated, onNavigateToNGO }) => {
  const [formData, setFormData] = useState({
    donor_name: '',
    donor_phone: '',
    donor_type: 'Restaurant',
    food_name: '',
    category: 'Mixed Meal' as FoodCategory,
    quantity: '',
    estimated_weight_kg: 10,
    freshness_condition: 'Freshly Prepared (< 2 hrs)' as FreshnessCondition,
    packaging_type: 'Insulated Foil Boxes',
    pickup_address: '',
    city: 'Hyderabad',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onDonationCreated(formData);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-6">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Food Listing Published!</h2>
        <p className="text-slate-600 text-sm sm:text-base max-w-md mx-auto">
          Your food donation has been posted to the local NGO network. Nearby partners have been notified for pickup.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
          <button
            onClick={onNavigateToNGO}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
          >
            View NGO Network Feed <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => setSubmitted(false)}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold transition-all cursor-pointer"
          >
            Donate Another Batch
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
      <div className="mb-8 text-center sm:text-left">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Donate Surplus Food</h1>
        <p className="text-slate-600 text-sm mt-1">
          Categorize and list your extra food to connect directly with verified local NGOs.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        {/* Donor Information */}
        <div>
          <h2 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
            <User className="w-5 h-5 text-emerald-600" /> Donor Details
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Organization / Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Green Leaf Caterers"
                value={formData.donor_name}
                onChange={(e) => setFormData({ ...formData, donor_name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number *</label>
              <input
                type="tel"
                required
                placeholder="+91 98765 43210"
                value={formData.donor_phone}
                onChange={(e) => setFormData({ ...formData, donor_phone: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 text-sm"
              />
            </div>
          </div>
        </div>

        <hr className="border-slate-100" />

        {/* Food Details & Category */}
        <div>
          <h2 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Utensils className="w-5 h-5 text-emerald-600" /> Food Category & Details
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Food Dish Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Veg Biryani & Salan"
                value={formData.food_name}
                onChange={(e) => setFormData({ ...formData, food_name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Food Category *</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value as FoodCategory })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 text-sm bg-white"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Servings / Quantity *</label>
              <input
                type="text"
                required
                placeholder="e.g. 30 Servings"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Estimated Weight (kg) *</label>
              <input
                type="number"
                min="1"
                max="500"
                required
                value={formData.estimated_weight_kg}
                onChange={(e) => setFormData({ ...formData, estimated_weight_kg: Number(e.target.value) })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Freshness Status *</label>
              <select
                value={formData.freshness_condition}
                onChange={(e) => setFormData({ ...formData, freshness_condition: e.target.value as FreshnessCondition })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 text-sm bg-white"
              >
                {CONDITIONS.map((cond) => (
                  <option key={cond} value={cond}>
                    {cond}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Packaging Type *</label>
              <input
                type="text"
                placeholder="e.g. Sealed Containers / Foil Containers"
                value={formData.packaging_type}
                onChange={(e) => setFormData({ ...formData, packaging_type: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 text-sm"
              />
            </div>
          </div>
        </div>

        <hr className="border-slate-100" />

        {/* Pickup Location */}
        <div>
          <h2 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-emerald-600" /> Pickup Location
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">Address *</label>
              <input
                type="text"
                required
                placeholder="Street name, landmark, venue"
                value={formData.pickup_address}
                onChange={(e) => setFormData({ ...formData, pickup_address: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">City *</label>
              <input
                type="text"
                required
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 text-sm"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white font-bold text-base shadow-md shadow-emerald-500/20 transition-all hover:shadow-lg active:scale-98 cursor-pointer"
        >
          Publish Food Listing
        </button>
      </form>
    </div>
  );
};