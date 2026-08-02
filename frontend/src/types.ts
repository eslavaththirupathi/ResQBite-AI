export type DonationStatus =
  | 'WAITING_FOR_NGO'
  | 'ACCEPTED'
  | 'PICKUP_IN_PROGRESS'
  | 'DELIVERED'
  | 'COMPLETED'
  | 'CANCELLED'
  | 'EXPIRED';

export type FoodCategory =
  | 'Rice & Grains'
  | 'Curry & Gravy'
  | 'Breads & Roti'
  | 'Bakery & Snacks'
  | 'Fruits & Vegetables'
  | 'Dairy & Beverages'
  | 'Desserts'
  | 'Mixed Meal'
  | 'Packaged Food';

export type FreshnessCondition =
  | 'Freshly Prepared (< 2 hrs)'
  | 'Good Condition (2-5 hrs)'
  | 'Consume Promptly (< 2 hrs left)';

export interface Donation {
  id: string;
  donor_name: string;
  donor_phone: string;
  donor_type: 'Restaurant' | 'Caterer' | 'Event Host' | 'Individual' | 'Corporate Office';
  food_name: string;
  category: FoodCategory;
  quantity: string;
  estimated_weight_kg: number;
  freshness_condition: FreshnessCondition;
  packaging_type: string;
  pickup_address: string;
  city: string;
  notes?: string;
  image_url?: string;
  status: DonationStatus;
  assigned_ngo?: {
    organization_name: string;
    phone?: string;
  };
  created_at: string;
  updated_at: string;
}

export interface NGO {
  id: string;
  organization_name: string;
  registration_number: string;
  contact_person: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  capacity_per_day_kg: number;
  rating: number;
  status: 'Approved' | 'Pending';
  verified: boolean;
}

export interface PlatformStats {
  total_donations: number;
  pending_donations: number;
  completed_donations: number;
  total_meals_saved: number;
  total_food_saved_kg: number;
  total_co2_saved_kg: number;
  total_water_saved_liters: number;
  active_ngos: number;
  active_donors: number;
}