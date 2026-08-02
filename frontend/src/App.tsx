import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Donation, NGO, PlatformStats } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Donate } from './pages/Donate';
import { NGODashboard } from './pages/NGODashboard';
import { DonorDashboard } from './pages/DonorDashboard';
import { AdminDashboard } from './pages/AdminDashboard';

const API_BASE = '/api/v1';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [donations, setDonations] = useState<Donation[]>([]);
  const [ngos, setNgos] = useState<NGO[]>([]);
  const [stats, setStats] = useState<PlatformStats>({
    total_donations: 1,
    pending_donations: 1,
    completed_donations: 0,
    total_meals_saved: 30,
    total_food_saved_kg: 12,
    total_co2_saved_kg: 18,
    total_water_saved_liters: 13800,
    active_ngos: 2,
    active_donors: 1,
  });

  // Fetch initial data on mount
  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      const [donRes, ngoRes, statRes] = await Promise.all([
        axios.get(`${API_BASE}/donations`),
        axios.get(`${API_BASE}/ngo`),
        axios.get(`${API_BASE}/analytics`),
      ]);

      if (donRes.data?.success) setDonations(donRes.data.data);
      if (ngoRes.data?.success) setNgos(ngoRes.data.data);
      if (statRes.data?.success) setStats(statRes.data.data);
    } catch (err) {
      console.warn('API connection offline or proxy pending; using local state fallback.');
    }
  };

  // Direct food donation handler (no AI scan layer)
  const handleDonationCreated = async (formData: any) => {
    try {
      const res = await axios.post(`${API_BASE}/donations`, formData);
      if (res.data?.success) {
        setDonations((prev) => [res.data.data, ...prev]);
        fetchInitialData();
      }
    } catch (err) {
      // Offline fallback
      const newDonation: Donation = {
        id: `don-${Date.now()}`,
        ...formData,
        status: 'WAITING_FOR_NGO',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      setDonations((prev) => [newDonation, ...prev]);
    }
  };

  // NGO Claim Donation handler
  const handleAcceptDonation = async (donationId: string, ngoName: string) => {
    try {
      await axios.put(`${API_BASE}/donations/${donationId}/status`, {
        status: 'ACCEPTED',
        ngo_name: ngoName,
      });
      fetchInitialData();
    } catch (err) {
      setDonations((prev) =>
        prev.map((d) =>
          d.id === donationId
            ? { ...d, status: 'ACCEPTED', assigned_ngo: { organization_name: ngoName } }
            : d
        )
      );
    }
  };

  // Update Status handler (for Donor/Admin view)
  const handleUpdateStatus = async (donationId: string, newStatus: any) => {
    try {
      await axios.put(`${API_BASE}/donations/${donationId}/status`, {
        status: newStatus,
      });
      fetchInitialData();
    } catch (err) {
      setDonations((prev) =>
        prev.map((d) => (d.id === donationId ? { ...d, status: newStatus } : d))
      );
    }
  };

  // Register New Partner NGO handler
  const handleRegisterNGO = async (ngoData: any) => {
    try {
      const res = await axios.post(`${API_BASE}/ngo`, ngoData);
      if (res.data?.success) {
        setNgos((prev) => [res.data.data, ...prev]);
      }
    } catch (err) {
      const newNgo: NGO = {
        id: `ngo-${Date.now()}`,
        ...ngoData,
        rating: 5.0,
        status: 'Approved',
        verified: true,
      };
      setNgos((prev) => [newNgo, ...prev]);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenDonate={() => setActiveTab('donate')}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        {activeTab === 'home' && (
          <Home
            stats={stats}
            onNavigateToDonate={() => setActiveTab('donate')}
            onNavigateToNGO={() => setActiveTab('ngo-portal')}
          />
        )}

        {activeTab === 'donate' && (
          <Donate
            onDonationCreated={handleDonationCreated}
            onNavigateToNGO={() => setActiveTab('ngo-portal')}
          />
        )}

        {(activeTab === 'ngo-portal' || activeTab === 'ngo-dashboard') && (
          <NGODashboard
            donations={donations}
            ngos={ngos}
            onAcceptDonation={handleAcceptDonation}
            onRegisterNGO={handleRegisterNGO}
          />
        )}

        {activeTab === 'donor-dashboard' && (
          <DonorDashboard
            donations={donations}
            onUpdateStatus={handleUpdateStatus}
            onNavigateToDonate={() => setActiveTab('donate')}
          />
        )}

        {activeTab === 'admin' && (
          <AdminDashboard stats={stats} donations={donations} ngos={ngos} />
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;