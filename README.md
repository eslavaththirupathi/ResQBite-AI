# 🍲 ResQBite AI — Smart AI-Powered Surplus Food Rescue Ecosystem

[![React](https://img.shields.io/badge/React-19.0.0-blue.svg)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.0.0-646CFF.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-v4.0-06B6D4.svg)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-green.svg)](https://nodejs.org/)
[![Gemini AI](https://img.shields.io/badge/Google_Gemini-2.0_Flash-4285F4.svg)](https://ai.google.dev/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

> **Empowering Zero Hunger & Food Waste Reduction through Multimodal Computer Vision.**
> ResQBite AI leverages Google Gemini 2.0 Vision to inspect surplus food quality in real-time, evaluate packaging integrity, calculate estimated shelf life, and seamlessly route edible surplus from caterers/donors to nearby verified NGOs.

---

## 📌 Executive Summary

Food insecurity and food waste represent a dual challenge globally. **ResQBite AI** bridges the gap between surplus food generators (events, restaurants, caterers) and relief organizations (NGOs, community kitchens) by introducing automated, real-time AI visual quality inspection.

By analyzing food images uploaded by donors, our system instantly verifies whether an item is edible food vs. non-food, assigns a quantitative **Freshness Score (0–100)**, predicts remaining safe consumption hours, and routes dispatch requests to local NGOs ordered by proximity and capacity.

---

## ✨ Key Features

### 📸 1. Multimodal AI Freshness Inspection
* **Real-time Gemini 2.0 Flash Integration:** Conducts visual quality assessment on raw food images.
* **Non-Food Rejection Guard:** Automatically detects non-food items (appliances, objects, tools) and prevents invalid dispatch listings.
* **Key Metrics Extracted:**
  * Dish Identification & Classification (e.g., Rice, Curry, Bakery, Mixed Meals).
  * Freshness & Hygiene Score ($0 - 100$).
  * Estimated Safe Shelf Life (in Hours).
  * Container & Packaging Integrity Evaluation (Excellent, Good, Fair, Poor).
  * AI Certainty / Confidence Percentage.

### 🚛 2. Smart NGO Routing & Dispatch Hub
* **Broadcast Feed:** Real-time stream of verified surplus donations available for claim.
* **Single-Click Claim System:** Enables NGOs to accept and initiate pickup in seconds.
* **Live Status Lifecycle Tracker:** Tracks listings through states: `PENDING_AI` $\rightarrow$ `WAITING_FOR_NGO` $\rightarrow$ `ACCEPTED` $\rightarrow$ `PICKUP_IN_PROGRESS` $\rightarrow$ `COMPLETED`.

### 📊 3. UN SDG Impact & System Oversight Analytics
* **Environmental Impact Metrics:** Calculates saved food weight (kg), estimated meals delivered, $CO_2$ emissions averted, and virtual water conserved.
* **Transparent Audit Trail:** Immutable system logs documenting donor actions, AI verifications, and NGO claim timestamps.

---

## 🛠️ Tech Stack & Architecture

### Frontend
* **Core:** React 19, TypeScript, Vite 6
* **Styling:** Tailwind CSS v4, Lucide React (Icons), Framer Motion (Animations)
* **API Client:** Axios

### Backend
* **Runtime:** Node.js (ES Modules)
* **Framework:** Express.js
* **AI Model Engine:** `@google/genai` (Google Gen AI SDK targeting `gemini-2.0-flash`)
* **Utilities:** CORS, Dotenv

---

## 📁 Repository Structure

```text
RESQBITE-AI/
├── frontend/                     # React 19 + Vite Single Page Application
│   ├── src/
│   │   ├── components/           # Modular UI Components (Navbar, Footer, FreshnessGauge, etc.)
│   │   ├── pages/                # Main Views (Home, Donate, DonorHub, NGOHub, Admin)
│   │   ├── services/             # API Client & Gemini Service Layer
│   │   ├── types/                # TypeScript Interfaces & Enums
│   │   ├── App.tsx               # Root State Manager & Router
│   │   └── main.tsx              # Application Entry Point
│   ├── package.json
│   ├── tsconfig.json             # TypeScript Configuration with `@/*` Aliases
│   └── vite.config.ts            # Vite Setup + API Proxy Configurations
│
└── backend/                      # Node.js Express REST API
    ├── server.js                 # Primary Express App & Gemini Integration
    ├── .env                      # Environment Variables (Port & Gemini API Key)
    └── package.json
