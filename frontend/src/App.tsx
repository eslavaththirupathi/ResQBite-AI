import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Donate } from './pages/Donate';
import { DonorDashboard } from './pages/DonorDashboard';
import { NGODashboard } from './pages/NGODashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { Donation, NGO, PlatformStats, AuditLog } from './types';

// Dynamic API Base URL configured for Render deployment / Local Express
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [donations, setDonations] = useState<Donation[]>([]);
  const [ngos, setNgos] = useState<NGO[]>([]);
  const [stats, setStats] = useState<PlatformStats>({
    total_donations: 124,
    pending_donations: 8,
    completed_donations: 116,
    total_meals_saved: 4820,
    total_food_saved_kg: 1928,
  });
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch live operational data from Express backend on mount
  useEffect(() => {
    const fetchServerData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [donRes, ngoRes, statsRes] = await Promise.all([
          fetch(`${API_BASE_URL}/api/v1/donations`),
          fetch(`${API_BASE_URL}/api/v1/ngo`),
          fetch(`${API_BASE_URL}/api/v1/analytics`),
        ]);

        if (donRes.ok) {
          const donData = await donRes.json();
          if (donData.success && Array.isArray(donData.data)) {
            setDonations(donData.data);
          }
        }

        if (ngoRes.ok) {
          const ngoData = await ngoRes.json();
          if (ngoData.success && Array.isArray(ngoData.data)) {
            setNgos(ngoData.data);
          }
        }

        if (statsRes.ok) {
          const statsData = await statsRes.json();
          if (statsData.success && statsData.data) {
            setStats(statsData.data);
          }
        }
      } catch (err: any) {
        console.error('Failed to communicate with live Express backend:', err);
        setError('Connected using local fallback. Ensure backend on Render is active.');
      } finally {
        setLoading(false);
      }
    };

    fetchServerData();
  }, []);

  // Handle new donation creation via API
  const handleDonationCreated = async (newDonation: Donation) => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/v1/donations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newDonation),
      });

      const responseData = await res.json();
      const savedDonation = responseData.success ? responseData.data : newDonation;

      setDonations((prev) => [savedDonation, ...prev]);
      setStats((prev) => ({
        ...prev,
        total_donations: (prev.total_donations || 0) + 1,
        pending_donations: (prev.pending_donations || 0) + 1,
        total_meals_saved: (prev.total_meals_saved || 0) + (savedDonation.impact?.meals_saved || 20),
        total_food_saved_kg: (prev.total_food_saved_kg || 0) + (savedDonation.estimated_weight_kg || 10),
      }));

      setAuditLogs((prev) => [
        {
          id: `log-${Date.now()}`,
          action: 'Donation Created',
          actor: savedDonation.donor_name || 'Anonymous Donor',
          role: 'Donor',
          details: `Donation #${savedDonation.id} created (${savedDonation.food_name}).`,
          timestamp: new Date().toISOString(),
        },
        ...prev,
      ]);
    } catch (e) {
      console.error('Error broadcasting donation to server:', e);
      setDonations((prev) => [newDonation, ...prev]);
    }
  };

  // Handle NGO donation status updates via API
  const handleUpdateStatus = async (donationId: string, newStatus: string, ngoId?: string) => {
    try {
      await fetch(`${API_BASE_URL}/api/v1/donations/${donationId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus, ngo_id: ngoId }),
      });

      setDonations((prev) =>
        prev.map((d) => {
          if (d.id === donationId) {
            const assignedNGO = ngoId ? ngos.find((n) => n.id === ngoId) : d.assigned_ngo;
            return {
              ...d,
              status: newStatus as any,
              assigned_ngo: assignedNGO || d.assigned_ngo,
              updated_at: new Date().toISOString(),
            };
          }
          return d;
        })
      );

      if (newStatus === 'COMPLETED') {
        setStats((prev) => ({
          ...prev,
          pending_donations: Math.max(0, (prev.pending_donations || 1) - 1),
          completed_donations: (prev.completed_donations || 0) + 1,
        }));
      }
    } catch (e) {
      console.error('Failed to update donation status on backend:', e);
    }
  };

  // Handle NGO Registration via API
  const handleRegisterNGO = async (ngoData: any) => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/v1/ngo`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(ngoData),
      });

      const data = await res.json();
      if (data.success && data.data) {
        setNgos((prev) => [data.data, ...prev]);
      } else {
        const fallbackNgo = { ...ngoData, id: `ngo-${Date.now()}`, rating: '4.9' };
        setNgos((prev) => [fallbackNgo, ...prev]);
      }
    } catch (e) {
      console.error('Failed to register NGO on server:', e);
      const fallbackNgo = { ...ngoData, id: `ngo-${Date.now()}`, rating: '4.9' };
      setNgos((prev) => [fallbackNgo, ...prev]);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900 selection:bg-emerald-500 selection:text-white">
      {/* Top Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenDonate={() => setActiveTab('donate')}
      />

      {/* Warning Bar (shows briefly if backend is waking up from free tier sleep) */}
      {error && (
        <div className="bg-amber-500 text-white text-[11px] font-semibold py-1.5 px-4 text-center shadow-inner">
          ⚡ {error}
        </div>
      )}

      {/* Main View Router */}
      <main className="flex-1">
        {loading ? (
          <div className="flex flex-col items-center justify-center h-64 text-slate-500">
            <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mb-3"></div>
            <p className="text-xs sm:text-sm font-medium">Connecting to ResQBite Backend...</p>
          </div>
        ) : (
          <>
            {activeTab === 'home' && <Home stats={stats} onNavigate={setActiveTab} />}

            {activeTab === 'donate' && (
              <Donate onDonationCreated={handleDonationCreated} onNavigate={setActiveTab} />
            )}

            {activeTab === 'donor-dashboard' && (
              <DonorDashboard
                donations={donations}
                onUpdateStatus={(id, st) => handleUpdateStatus(id, st)}
                onNavigate={setActiveTab}
              />
            )}

            {/* Supports both 'ngo-portal' and 'ngo-dashboard' keys */}
            {(activeTab === 'ngo-portal' || activeTab === 'ngo-dashboard') && (
              <NGODashboard
                donations={donations}
                ngos={ngos}
                onAcceptDonation={(donId, ngoId) => handleUpdateStatus(donId, 'ACCEPTED', ngoId)}
                onCompletePickup={(donId) => handleUpdateStatus(donId, 'COMPLETED')}
                onRegisterNGO={handleRegisterNGO}
              />
            )}

            {activeTab === 'admin' && (
              <AdminDashboard
                stats={stats}
                auditLogs={auditLogs}
                ngos={ngos}
                donations={donations}
              />
            )}
          </>
        )}
      </main>

      {/* Global Footer */}
      <Footer onNavigate={setActiveTab} />
    </div>
  );
}