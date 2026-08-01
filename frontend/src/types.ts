export type FoodCategory =
  | 'Rice'
  | 'Curry'
  | 'Bread'
  | 'Bakery'
  | 'Fruits'
  | 'Vegetables'
  | 'Dairy'
  | 'Snacks'
  | 'Beverages'
  | 'Desserts'
  | 'Fast Food'
  | 'Mixed Meal'
  | 'Packaged Food'
  | 'Unknown';

export type PackagingQuality = 'Excellent' | 'Good' | 'Fair' | 'Poor' | 'Unknown';

export interface AIAnalysisResult {
  food_name: string;
  category: FoodCategory | string;
  estimated_quantity: string;
  freshness_score: number; // 0-100
  estimated_shelf_life_hours: number;
  packaging_quality: PackagingQuality;
  confidence: number; // 0-100
  is_food: boolean;
  reason: string;
}

export type DonationStatus =
  | 'PENDING_AI'
  | 'AI_COMPLETED'
  | 'WAITING_FOR_NGO'
  | 'ACCEPTED'
  | 'PICKUP_IN_PROGRESS'
  | 'DELIVERED'
  | 'COMPLETED'
  | 'CANCELLED'
  | 'EXPIRED';

export interface NGO {
  id: string;
  organization_name: string;
  registration_number?: string;
  contact_person: string;
  email?: string;
  phone: string;
  address: string;
  city: string;
  state?: string;
  latitude?: number;
  longitude?: number;
  accepted_food_types?: string[];
  capacity_per_day_kg: number;
  rating?: number | string;
  status?: 'Approved' | 'Pending' | 'Suspended';
  response_time_mins?: number;
  active_pickups_today?: number;
  verified?: boolean;
  distance_km?: number;
}

export interface ImpactMetrics {
  meals_saved: number;
  food_saved_kg: number;
  co2_saved_kg?: number;
  water_saved_liters?: number;
  impact_score?: number;
}

export interface Donation {
  id: string;
  donor_name: string;
  donor_phone: string;
  donor_type: 'Restaurant' | 'Hotel' | 'Caterer' | 'Bakery' | 'Supermarket' | 'Household';
  food_name: string;
  category: string;
  quantity: string;
  estimated_weight_kg: number;
  pickup_address: string;
  city: string;
  latitude?: number;
  longitude?: number;
  notes?: string;
  image_url: string;
  status: DonationStatus;
  ai_analysis?: AIAnalysisResult;
  assigned_ngo?: NGO;
  recommended_ngos?: NGO[];
  created_at?: string;
  updated_at?: string;
  pickup_window?: string;
  impact?: ImpactMetrics;
}

export interface PlatformStats {
  total_donations?: number;
  completed_donations?: number;
  pending_donations?: number;
  total_meals_saved?: number;
  total_food_saved_kg?: number;
  total_co2_saved_kg?: number;
  co2_saved_kg?: number;
  total_water_saved_liters?: number;
  water_saved_liters?: number;
  active_ngos?: number;
  active_donors?: number;
  ai_accuracy_rate?: number;
}

export interface AuditLog {
  id: string;
  action: string;
  actor: string;
  role: 'Donor' | 'NGO' | 'Admin' | 'AI System';
  details: string;
  timestamp: string;
}