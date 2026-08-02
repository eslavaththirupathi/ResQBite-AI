import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Persistent In-Memory Data Store
let ngos = [
  {
    id: 'ngo-1',
    organization_name: 'Annamrita Foundation',
    registration_number: 'NGO-MUM-2024-88',
    contact_person: 'Rajesh Sharma',
    phone: '+91 98200 12345',
    email: 'contact@annamrita.org',
    address: 'Andheri West',
    city: 'Mumbai',
    capacity_per_day_kg: 500,
    rating: 4.9,
    status: 'Approved',
    verified: true,
  },
  {
    id: 'ngo-2',
    organization_name: 'Feeding India Trust',
    registration_number: 'NGO-HYD-2025-12',
    contact_person: 'Priya Reddy',
    phone: '+91 98490 67890',
    email: 'info@feedingindia.org',
    address: 'Madhapur',
    city: 'Hyderabad',
    capacity_per_day_kg: 350,
    rating: 4.8,
    status: 'Approved',
    verified: true,
  }
];

let donations = [
  {
    id: 'don-101',
    donor_name: 'Royal Palace Catering',
    donor_phone: '+91 98765 43210',
    donor_type: 'Caterer',
    food_name: 'Paneer Butter Masala & Steamed Rice',
    category: 'Mixed Meal',
    quantity: '25 Servings',
    estimated_weight_kg: 12,
    freshness_condition: 'Freshly Prepared (< 2 hrs)',
    packaging_type: 'Insulated Metal Containers',
    pickup_address: 'Banjara Hills Road No 12',
    city: 'Hyderabad',
    image_url: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop&q=80',
    status: 'WAITING_FOR_NGO',
    created_at: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    updated_at: new Date().toISOString()
  }
];

let stats = {
  total_donations: 1,
  pending_donations: 1,
  completed_donations: 0,
  total_meals_saved: 30,
  total_food_saved_kg: 12,
  total_co2_saved_kg: 18,
  total_water_saved_liters: 13800,
  active_ngos: 2,
  active_donors: 1
};

// --- REST API ENDPOINTS ---

app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'ResQBite Direct Food Rescue Backend',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/v1/analytics', (req, res) => {
  res.json({ success: true, data: stats });
});

app.get('/api/v1/donations', (req, res) => {
  res.json({ success: true, data: donations });
});

// Create Donation Direct Listing
app.post('/api/v1/donations', (req, res) => {
  const weight = Number(req.body.estimated_weight_kg) || 5;

  const newDonation = {
    id: `don-${Date.now()}`,
    ...req.body,
    status: 'WAITING_FOR_NGO',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };

  donations.unshift(newDonation);

  // Update Stats
  stats.total_donations += 1;
  stats.pending_donations += 1;
  stats.total_food_saved_kg += weight;
  stats.total_meals_saved += Math.round(weight * 2.5);
  stats.total_co2_saved_kg += Math.round(weight * 1.5);
  stats.total_water_saved_liters += Math.round(weight * 1150);

  res.json({ success: true, data: newDonation });
});

// Update Donation Status
app.put('/api/v1/donations/:id/status', (req, res) => {
  const { id } = req.params;
  const { status, ngo_name } = req.body;

  let updatedDonation = null;

  donations = donations.map((d) => {
    if (d.id === id) {
      updatedDonation = {
        ...d,
        status,
        assigned_ngo: ngo_name ? { organization_name: ngo_name } : d.assigned_ngo,
        updated_at: new Date().toISOString()
      };
      return updatedDonation;
    }
    return d;
  });

  if (status === 'COMPLETED' || status === 'DELIVERED') {
    stats.pending_donations = Math.max(0, stats.pending_donations - 1);
    stats.completed_donations += 1;
  }

  res.json({ success: true, message: `Status updated to ${status}`, data: updatedDonation });
});

app.get('/api/v1/ngo', (req, res) => {
  res.json({ success: true, data: ngos });
});

app.post('/api/v1/ngo', (req, res) => {
  const newNgo = {
    id: `ngo-${Date.now()}`,
    ...req.body,
    rating: 5.0,
    verified: true,
    status: 'Approved'
  };

  ngos.unshift(newNgo);
  stats.active_ngos += 1;

  res.json({ success: true, data: newNgo });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 ResQBite Backend running on port ${PORT}`));