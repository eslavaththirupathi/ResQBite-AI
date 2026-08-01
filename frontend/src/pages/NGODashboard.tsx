import React, { useState } from 'react';
import { Donation, NGO } from '../types';
import { StatusBadge } from '../components/StatusBadge';
import {
  Building2,
  MapPin,
  Phone,
  CheckCircle2,
  Truck,
  Clock,
  ShieldCheck,
  Check,
  X,
} from 'lucide-react';

interface NGODashboardProps {
  donations: Donation[];
  ngos: NGO[];
  onAcceptDonation: (donationId: string, ngoId: string) => void;
  onCompletePickup: (donationId: string) => void;
  onRegisterNGO: (ngoData: any) => void;
}

export const NGODashboard: React.FC<NGODashboardProps> = ({
  donations = [],
  ngos = [],
  onAcceptDonation,
  onCompletePickup,
  onRegisterNGO,
}) => {
  const [showRegisterModal, setShowRegisterModal] = useState<boolean>(false);

  // Form state for new NGO registration
  const [orgName, setOrgName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [ngoCity, setNgoCity] = useState('Mumbai');

  const pendingRequests = donations.filter((d) => d.status === 'WAITING_FOR_NGO');
  const activePickups = donations.filter(
    (d) => d.status === 'ACCEPTED' || d.status === 'PICKUP_IN_PROGRESS'
  );
  const completedHistory = donations.filter((d) => d.status === 'COMPLETED');

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orgName || !contactPerson || !phone) {
      alert('Organization name, contact person, and phone are required.');
      return;
    }
    onRegisterNGO({
      organization_name: orgName,
      contact_person: contactPerson,
      email,
      phone,
      address,
      city: ngoCity,
    });
    setShowRegisterModal(false);
    alert('NGO Partner registered successfully! Your account is now active to accept donations.');
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6 sm:py-8 space-y-6 sm:space-y-8">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 sm:pb-6 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            NGO Rescue Network
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Accept verified surplus food donations, schedule pickups, and serve community kitchens.
          </p>
        </div>

        <button
          onClick={() => setShowRegisterModal(true)}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs sm:text-sm hover:bg-slate-800 shadow-md transition cursor-pointer w-full sm:w-auto"
        >
          <Building2 className="w-4 h-4 text-emerald-400" />
          <span>Register New NGO</span>
        </button>
      </div>

      {/* Network Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        <div className="bg-amber-50/80 border border-amber-200 p-4 sm:p-5 rounded-2xl space-y-1.5 sm:space-y-2">
          <div className="flex items-center justify-between text-amber-800">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider">
              Pending Broadcasts
            </span>
            <Clock className="w-4 h-4 sm:w-5 sm:h-5 animate-pulse text-amber-600 shrink-0" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-amber-950">
            {pendingRequests.length} Requests
          </div>
          <p className="text-[11px] sm:text-xs text-amber-700">Awaiting NGO acceptance</p>
        </div>

        <div className="bg-purple-50/80 border border-purple-200 p-4 sm:p-5 rounded-2xl space-y-1.5 sm:space-y-2">
          <div className="flex items-center justify-between text-purple-800">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider">
              Active Pickups
            </span>
            <Truck className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 animate-bounce shrink-0" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-purple-950">
            {activePickups.length} Pickups
          </div>
          <p className="text-[11px] sm:text-xs text-purple-700">Scheduled for collection today</p>
        </div>

        <div className="bg-emerald-50/80 border border-emerald-200 p-4 sm:p-5 rounded-2xl space-y-1.5 sm:space-y-2">
          <div className="flex items-center justify-between text-emerald-800">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider">
              Completed Deliveries
            </span>
            <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 shrink-0" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-emerald-950">
            {completedHistory.length} Rescues
          </div>
          <p className="text-[11px] sm:text-xs text-emerald-700">Meals distributed to beneficiaries</p>
        </div>
      </div>

      {/* Pending Donation Requests Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
            <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600 shrink-0" />
            Live Donation Broadcasts ({pendingRequests.length})
          </h2>
        </div>

        {pendingRequests.length === 0 ? (
          <div className="bg-white rounded-2xl p-6 sm:p-8 text-center border border-slate-200 text-slate-500 space-y-2">
            <Check className="w-7 h-7 sm:w-8 sm:h-8 mx-auto text-emerald-500" />
            <p className="text-xs sm:text-sm font-bold text-slate-800">
              All available food donations have been accepted!
            </p>
            <p className="text-[11px] sm:text-xs text-slate-500">
              New broadcasts will appear here in real-time as donors post.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {pendingRequests.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs hover:shadow-md transition-shadow space-y-3 sm:space-y-4 relative"
              >
                <div className="flex items-start gap-3.5">
                  <img
                    src={item.image_url}
                    alt={item.food_name}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover border border-slate-200 shrink-0"
                  />
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] sm:text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 shrink-0">
                        {item.category}
                      </span>
                      <span className="text-[10px] sm:text-xs text-slate-400 font-mono truncate">
                        #{item.id}
                      </span>
                    </div>
                    <h3 className="font-bold text-slate-900 text-sm sm:text-base truncate">
                      {item.food_name}
                    </h3>
                    <p className="text-xs text-slate-600 font-medium">Quantity: {item.quantity}</p>
                  </div>
                </div>

                {/* AI Freshness Badge */}
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500 font-medium">AI Freshness Score:</span>
                    <span className="font-bold text-emerald-700 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />{' '}
                      {item.ai_analysis?.freshness_score || 90}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500 font-medium">Est. Remaining Shelf Life:</span>
                    <span className="font-bold text-slate-900">
                      {item.ai_analysis?.estimated_shelf_life_hours || 6} Hours
                    </span>
                  </div>
                </div>

                {/* Pickup Address */}
                <div className="text-xs text-slate-600 space-y-1">
                  <p className="font-semibold text-slate-900 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="truncate">
                      {item.pickup_address} ({item.city})
                    </span>
                  </p>
                  <p className="text-slate-500 pl-5 truncate">
                    Donor: {item.donor_name} ({item.donor_type})
                  </p>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 sm:gap-3 pt-1">
                  <button
                    onClick={() => onAcceptDonation(item.id, ngos[0]?.id || 'ngo-1')}
                    className="flex-1 py-2.5 px-3 sm:px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md flex items-center justify-center gap-1.5 cursor-pointer transition"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Accept Donation</span>
                  </button>
                  <a
                    href={`tel:${item.donor_phone}`}
                    className="py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs flex items-center gap-1 cursor-pointer"
                  >
                    <Phone className="w-3.5 h-3.5" /> Call
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Active Pickups & Deliveries Tracker */}
      {activePickups.length > 0 && (
        <div className="space-y-4 pt-4 border-t border-slate-200">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
            <Truck className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 shrink-0" />
            Active Pickups in Progress ({activePickups.length})
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {activePickups.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-4 sm:p-5 border border-purple-200 shadow-xs space-y-4"
              >
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <StatusBadge status={item.status} />
                    <h3 className="font-bold text-slate-900 text-sm sm:text-base mt-2">
                      {item.food_name}
                    </h3>
                    <p className="text-xs text-slate-500 truncate max-w-[200px] sm:max-w-none">
                      {item.pickup_address}
                    </p>
                  </div>
                  <span className="text-[10px] sm:text-xs font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full border border-purple-200 shrink-0">
                    {item.quantity}
                  </span>
                </div>

                <div className="flex items-center gap-3 pt-1">
                  <button
                    onClick={() => onCompletePickup(item.id)}
                    className="w-full py-2.5 px-4 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Complete Delivery & Serve Meals</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Registered NGO Partners Network */}
      <div className="space-y-4 pt-4 border-t border-slate-200">
        <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
          <Building2 className="w-4 h-4 sm:w-5 sm:h-5 text-slate-700 shrink-0" />
          Verified Partner NGOs ({ngos.length})
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ngos.map((ngo) => (
            <div
              key={ngo.id}
              className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-xs space-y-2 text-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-bold text-slate-900 truncate">{ngo.organization_name}</h4>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 shrink-0">
                  Rating: ★ {ngo.rating || '4.8'}
                </span>
              </div>
              <p className="text-slate-500 truncate">
                {ngo.address}, {ngo.city}
              </p>
              <div className="flex items-center justify-between text-[11px] text-slate-600 pt-1">
                <span>Capacity: {ngo.capacity_per_day_kg} kg/day</span>
                <span className="text-purple-700 font-semibold">
                  {ngo.response_time_mins || 15} min avg response
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Register NGO Modal */}
      {showRegisterModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-5 sm:p-8 space-y-5 sm:space-y-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-emerald-600 shrink-0" />
                Register NGO Partner
              </h3>
              <button
                onClick={() => setShowRegisterModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleRegisterSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Organization Name
                </label>
                <input
                  type="text"
                  required
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  placeholder="e.g. Hope Food Bank"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Contact Person</label>
                <input
                  type="text"
                  required
                  value={contactPerson}
                  onChange={(e) => setContactPerson(e.target.value)}
                  placeholder="e.g. Ramesh Kumar"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Phone Number</label>
                <input
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98000 12345"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">City Location</label>
                <select
                  value={ngoCity}
                  onChange={(e) => setNgoCity(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                >
                  <option value="Mumbai">Mumbai</option>
                  <option value="Bengaluru">Bengaluru</option>
                  <option value="Delhi">Delhi / NCR</option>
                  <option value="Hyderabad">Hyderabad</option>
                  <option value="Chennai">Chennai</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Kitchen Address</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Street / Landmark"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-md transition cursor-pointer mt-2"
              >
                Register & Start Accepting Food
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};