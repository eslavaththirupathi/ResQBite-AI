import React, { useState } from 'react';
import {
  Upload,
  Sparkles,
  Building2,
  MapPin,
  Phone,
  User,
  AlertTriangle,
  RefreshCw,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { AIAnalysisResult, Donation } from '../types';
import { FreshnessGauge } from '../components/FreshnessGauge';
import { ScanAnimation } from '../components/ScanAnimation';

// Dynamic Backend URL for Local Dev & Render Production
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

interface DonateProps {
  onDonationCreated: (donation: Donation) => void;
  onNavigate: (tab: string) => void;
}

// Preset food images for quick demo testing
const SAMPLE_TEST_IMAGES = [
  {
    name: 'Catering Biryani & Gravy',
    url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800&auto=format&fit=crop',
    category: 'Rice',
  },
  {
    name: 'Fresh Bakery Breads',
    url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop',
    category: 'Bakery',
  },
  {
    name: 'North Indian Thali Buffet',
    url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=800&auto=format&fit=crop',
    category: 'Mixed Meal',
  },
  {
    name: 'Fresh Fruit Crates',
    url: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?q=80&w=800&auto=format&fit=crop',
    category: 'Fruits',
  },
  {
    name: 'Non-Food Item Test',
    url: 'https://images.unsplash.com/photo-1584992236310-6edddc08acff?q=80&w=800&auto=format&fit=crop',
    category: 'Non-Food',
  },
];

export const Donate: React.FC<DonateProps> = ({ onDonationCreated, onNavigate }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(SAMPLE_TEST_IMAGES[0].url);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [aiResult, setAiResult] = useState<AIAnalysisResult | null>(null);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [confirmedDonation, setConfirmedDonation] = useState<Donation | null>(null);

  // Form Fields
  const [donorName, setDonorName] = useState('Royal Spice Caterers');
  const [donorPhone, setDonorPhone] = useState('+91 98201 99887');
  const [donorType, setDonorType] = useState<
    'Restaurant' | 'Hotel' | 'Caterer' | 'Bakery' | 'Supermarket' | 'Household'
  >('Caterer');
  const [pickupAddress, setPickupAddress] = useState('Sector 15, Vashi, Navi Mumbai');
  const [city, setCity] = useState('Mumbai');
  const [quantityOverride, setQuantityOverride] = useState('');
  const [estimatedWeight, setEstimatedWeight] = useState<number>(12);
  const [notes, setNotes] = useState(
    'Cooked fresh 2 hours ago for corporate event. Kept in sealed hot containers.'
  );

  // Handle image file upload
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        alert('File size exceeds maximum 10 MB limit.');
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        setSelectedImage(reader.result as string);
        setAiResult(null);
        setAnalysisError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  // Convert image URL to Base64 via Canvas (CORS safe)
  const imageUrlToBase64 = async (url: string): Promise<string> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'Anonymous';
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0);
          resolve(canvas.toDataURL('image/jpeg'));
        } else {
          reject(new Error('Canvas context error'));
        }
      };
      img.onerror = () => reject(new Error('Image load failed'));
      img.src = url;
    });
  };

  // Analyze Food Image via Express Backend
  const analyzeFoodImage = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    setAnalysisError(null);
    setAiResult(null);

    try {
      let base64Data = selectedImage;

      if (selectedImage.startsWith('http')) {
        try {
          base64Data = await imageUrlToBase64(selectedImage);
        } catch {
          const res = await fetch(selectedImage);
          const blob = await res.blob();
          base64Data = await new Promise<string>((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result as string);
            reader.readAsDataURL(blob);
          });
        }
      }

      const apiRes = await fetch(`${API_BASE_URL}/api/v1/analyze/upload`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: base64Data }),
      });

      if (!apiRes.ok) {
        throw new Error(`Server returned HTTP ${apiRes.status}`);
      }

      const data = await apiRes.json();

      if (data.success && data.data) {
        setAiResult(data.data);
        if (data.data.estimated_quantity) {
          setQuantityOverride(data.data.estimated_quantity);
        }
      } else {
        throw new Error(data.error?.message || 'AI Image analysis failed');
      }
    } catch (err: any) {
      console.error('Analysis error:', err);
      setAnalysisError(err.message || 'Failed to inspect food image. Ensure backend is active.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Submit Donation Form
  const handleConfirmDonation = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedImage) {
      alert('Please select or upload a food image first.');
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/api/v1/donations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          donor_name: donorName,
          donor_phone: donorPhone,
          donor_type: donorType,
          food_name: aiResult?.food_name || 'Surplus Edible Food',
          category: aiResult?.category || 'Mixed Meal',
          quantity: quantityOverride || aiResult?.estimated_quantity || '10 servings',
          estimated_weight_kg: estimatedWeight,
          pickup_address: pickupAddress,
          city: city,
          notes: notes,
          image_url: selectedImage,
          ai_analysis: aiResult,
        }),
      });

      const data = await response.json();

      if (data.success && data.data) {
        setConfirmedDonation(data.data);
        onDonationCreated(data.data);
      } else {
        alert(data.error?.message || 'Failed to submit donation.');
      }
    } catch (err: any) {
      alert('Network error submitting donation. Please check backend connection.');
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 py-6 sm:py-8 space-y-6 sm:space-y-10">
      {/* Top Banner */}
      <div className="text-center space-y-2 sm:space-y-3 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] sm:text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
          DONATE FOOD IN 60 SECONDS
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Food Rescue & AI Inspection
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Upload a clear photo of your surplus food. Gemini AI inspects freshness, estimates
          remaining shelf life, and broadcasts to nearby NGOs instantly.
        </p>
      </div>

      {/* Main Card Container */}
      <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 border border-slate-200/90 shadow-xl space-y-6 sm:space-y-8">
        {/* Step 1: Image Selection */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
              <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-emerald-600 text-white text-[11px] sm:text-xs font-bold flex items-center justify-center shrink-0">
                1
              </span>
              Upload Food Image
            </h3>
            <span className="text-[10px] sm:text-xs text-slate-500 font-medium hidden sm:inline">
              JPG, PNG, WEBP (Max 10MB)
            </span>
          </div>

          {/* Quick Test Samples */}
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-700">Quick Test Samples:</p>
            <div className="flex sm:grid sm:grid-cols-5 gap-2 sm:gap-3 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
              {SAMPLE_TEST_IMAGES.map((sample, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setSelectedImage(sample.url);
                    setAiResult(null);
                    setAnalysisError(null);
                  }}
                  className={`group relative rounded-xl overflow-hidden border-2 text-left transition-all shrink-0 w-28 sm:w-auto ${
                    selectedImage === sample.url
                      ? 'border-emerald-600 ring-2 ring-emerald-500/20'
                      : 'border-slate-200 opacity-75 hover:opacity-100'
                  }`}
                >
                  <img src={sample.url} alt={sample.name} className="w-full h-14 sm:h-16 object-cover" />
                  <div className="p-1 bg-slate-900/80 backdrop-blur-xs text-[9px] sm:text-[10px] text-white font-medium truncate">
                    {sample.name}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Upload Area */}
          <div className="relative border-2 border-dashed border-slate-300 rounded-2xl p-4 sm:p-6 text-center hover:border-emerald-500 transition-colors bg-slate-50/60">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            {selectedImage ? (
              <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
                <div className="w-full sm:w-48 aspect-video rounded-xl overflow-hidden border border-slate-200 shadow-xs relative">
                  <img
                    src={selectedImage}
                    alt="Selected food"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-center sm:text-left space-y-1">
                  <p className="text-xs sm:text-sm font-bold text-slate-900">Image Selected</p>
                  <p className="text-[11px] sm:text-xs text-slate-500">Ready for Gemini AI inspection.</p>
                  <span className="inline-block text-xs font-semibold text-emerald-600 hover:underline cursor-pointer">
                    Click or tap to replace file
                  </span>
                </div>
              </div>
            ) : (
              <div className="space-y-2 sm:space-y-3 py-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <Upload className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-bold text-slate-900">Upload Food Photo</p>
                  <p className="text-[10px] sm:text-xs text-slate-500 mt-0.5">Drag & drop or tap to browse</p>
                </div>
              </div>
            )}
          </div>

          {/* AI Analysis Trigger */}
          {selectedImage && !aiResult && !isAnalyzing && (
            <button
              onClick={analyzeFoodImage}
              className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-[0.99]"
            >
              <Sparkles className="w-4 h-4 text-green-200 animate-pulse" />
              <span>Analyze Food with Gemini AI</span>
            </button>
          )}
        </div>

        {/* Scan Animation */}
        {isAnalyzing && <ScanAnimation imagePreview={selectedImage} />}

        {/* Error State */}
        {analysisError && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">AI Inspection Warning</p>
              <p className="mt-0.5">{analysisError}</p>
              <button
                onClick={analyzeFoodImage}
                className="mt-2 text-xs font-bold text-red-800 underline hover:text-red-900 cursor-pointer"
              >
                Retry Analysis
              </button>
            </div>
          </div>
        )}

        {/* AI Results */}
        {aiResult && (
          <div className="space-y-5 pt-4 border-t border-slate-200">
            <div className="flex items-center justify-between">
              <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-emerald-600 text-white text-[11px] sm:text-xs font-bold flex items-center justify-center shrink-0">
                  2
                </span>
                Gemini AI Inspection Report
              </h3>
              <button
                onClick={analyzeFoodImage}
                className="text-xs text-slate-500 hover:text-slate-800 font-semibold flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Re-scan
              </button>
            </div>

            <FreshnessGauge
              score={aiResult.freshness_score}
              shelfLifeHours={aiResult.estimated_shelf_life_hours}
              packagingQuality={aiResult.packaging_quality}
              confidence={aiResult.confidence}
              isFood={aiResult.is_food}
            />

            {aiResult.is_food ? (
              <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 text-sm">{aiResult.food_name}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-600 text-white font-bold text-[10px] sm:text-[11px]">
                    Category: {aiResult.category}
                  </span>
                </div>
                <p className="text-slate-700 leading-relaxed font-normal">{aiResult.reason}</p>
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-800 space-y-1">
                <p className="font-bold flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
                  Non-Food / Unsafe Item Detected
                </p>
                <p>{aiResult.reason}</p>
              </div>
            )}
          </div>
        )}

        {/* Step 3: Dispatch Form */}
        {aiResult && aiResult.is_food && (
          <form onSubmit={handleConfirmDonation} className="space-y-5 pt-4 border-t border-slate-200">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
              <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-emerald-600 text-white text-[11px] sm:text-xs font-bold flex items-center justify-center shrink-0">
                3
              </span>
              Confirm Donation & Pickup Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Donor Name / Business</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Phone Number</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={donorPhone}
                    onChange={(e) => setDonorPhone(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Donor Type</label>
                <select
                  value={donorType}
                  onChange={(e: any) => setDonorType(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                >
                  <option value="Restaurant">Restaurant</option>
                  <option value="Hotel">Hotel / Banquet</option>
                  <option value="Caterer">Caterer / Wedding</option>
                  <option value="Bakery">Bakery / Cafe</option>
                  <option value="Supermarket">Supermarket</option>
                  <option value="Household">Individual / Household</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">City Location</label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                >
                  <option value="Mumbai">Mumbai</option>
                  <option value="Bengaluru">Bengaluru</option>
                  <option value="Delhi">Delhi / NCR</option>
                  <option value="Hyderabad">Hyderabad</option>
                  <option value="Chennai">Chennai</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-700 mb-1">Pickup Address</label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={pickupAddress}
                    onChange={(e) => setPickupAddress(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                    placeholder="Enter complete building & street address"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Estimated Weight (kg)</label>
                <input
                  type="number"
                  min="1"
                  value={estimatedWeight}
                  onChange={(e) => setEstimatedWeight(Number(e.target.value))}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Quantity Details</label>
                <input
                  type="text"
                  value={quantityOverride}
                  onChange={(e) => setQuantityOverride(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                  placeholder="e.g. 25 portions / 3 containers"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-700 mb-1">Special Handling Notes</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                  placeholder="e.g., Kept warm in stainless steel containers"
                />
              </div>
            </div>

            {/* NGO Recommendation Box */}
            <div className="bg-slate-50 p-3.5 sm:p-4 rounded-2xl border border-slate-200 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-emerald-600" />
                  Recommended Nearby NGOs (Auto-Matched)
                </span>
                <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                  3 Available
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                <div className="p-2.5 bg-white rounded-xl border border-slate-200">
                  <p className="font-bold text-slate-900">Annamrita Foundation</p>
                  <p className="text-slate-500 text-[10px]">1.2 km • 15 min response</p>
                </div>
                <div className="p-2.5 bg-white rounded-xl border border-slate-200">
                  <p className="font-bold text-slate-900">Robin Hood Army</p>
                  <p className="text-slate-500 text-[10px]">2.8 km • 20 min response</p>
                </div>
                <div className="p-2.5 bg-white rounded-xl border border-slate-200">
                  <p className="font-bold text-slate-900">Feeding India</p>
                  <p className="text-slate-500 text-[10px]">4.1 km • 10 min response</p>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 sm:py-4 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm sm:text-base shadow-lg shadow-emerald-600/25 flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-[0.99]"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>Confirm & Dispatch Donation Request</span>
            </button>
          </form>
        )}
      </div>

      {/* Broadcast Success Modal */}
      {confirmedDonation && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
            <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-inner">
              <CheckCircle2 className="w-7 h-7 sm:w-8 sm:h-8" />
            </div>

            <div className="text-center space-y-2">
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">Donation Request Created!</h3>
              <p className="text-xs text-slate-600">
                Your surplus food donation{' '}
                <span className="font-bold text-slate-900">#{confirmedDonation.id}</span> has been
                verified & broadcasted to nearby partner NGOs.
              </p>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">Food Item:</span>
                <span className="font-bold text-slate-900">{confirmedDonation.food_name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Meals Impact:</span>
                <span className="font-bold text-emerald-700">
                  {confirmedDonation.impact?.meals_saved || 20} Meals
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Pickup Address:</span>
                <span className="font-semibold text-slate-800 truncate max-w-[200px]">
                  {confirmedDonation.pickup_address}
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => onNavigate('donor-dashboard')}
                className="w-full py-3 px-4 rounded-xl bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-700 shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Track in Donor Hub</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  setConfirmedDonation(null);
                  setAiResult(null);
                  setSelectedImage(SAMPLE_TEST_IMAGES[0].url);
                }}
                className="w-full py-3 px-4 rounded-xl bg-slate-100 text-slate-700 font-semibold text-sm hover:bg-slate-200 cursor-pointer"
              >
                Donate More
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};