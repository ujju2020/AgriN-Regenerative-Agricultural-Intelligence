# 🌱 AgriN — Regenerative Agricultural Intelligence Platform
> **Track 4 — AgriN & Regenerative Agricultural Intelligence**  
> **BRICS Theme: Cooperation** | *Scalable Digital Public Good (DPG)*

![BRICS AgriN Global Connectivity](/public/assets/banner.jpg)

---

## 📌 Problem & Challenge Statement

### **The Problem**
Small and marginal farmers across emerging economies lack access to data-driven agricultural guidance. Relying on traditional methods instead of satellite data, soil health analytics, and climate forecasting leads to crop failure and threatens food security. The absence of shared digital infrastructure also blocks cross-border collaboration on climate-resilient farming.

### **The Challenge**
Build an interoperable digital agriculture network — inspired by the BRICS AgriN initiative — that delivers real-time, localised agro-advisories using AI. It should offer regenerative crop recommendations based on satellite data, soil health, and weather forecasting, plus a diagnostic tool for crop diseases, and be designed as a scalable digital public good enabling BRICS nations to share agricultural data models and strengthen cooperation on sustainable food production.

---

## 🚀 Solution Overview

**AgriN-Intelligence** is an open-source, interoperable web application designed as a Digital Public Good (DPG). It empowers smallholder farmers and agricultural extension officers across BRICS partner nations with data-backed insights to transition toward climate-resilient, regenerative agriculture.

---

## 🔑 Core Features & Modules

### 1. 🛰️ Satellite GIS & Micro-Climate Telemetry (`GisOverview.jsx`)
- **Interactive Leaflet Map**: Visualizes agricultural micro-climate clusters across BRICS member states (India, Brazil, Russia, China, South Africa, Egypt, Ethiopia, Iran, UAE).
- **Satellite Layer Filters**: Toggle between **NDVI Vegetation Index**, **Soil Moisture Index**, and **Climate Radar** overlays.
- **Localized AI Agro-Advisories**: Real-time daily recommendations in 6 languages (**English, Hindi, Mandarin, Portuguese, Russian, Spanish**) for irrigation, bio-fertilizer application, and pest alerts.

### 2. 🌱 Regenerative Crop Rotation & Soil Carbon Simulator (`CropPlanner.jsx`)
- **Soil Carbon Trajectory**: Compounding Soil Organic Carbon (SOM) accumulation projected over 3-10 year rotation cycles using Chart.js.
- **Biological Nitrogen Fixation**: Calculates synthetic N-fertilizer displacement rates using cover crops (*Crimson Clover, Hairy Vetch, Chickpea, Sorghum*).
- **Bio-Inoculant Coating Boost**: Simulates +25% carbon & nitrogen enhancement using Rhizobium & Mycorrhizal inoculants.

### 3. 📸 AI Plant Disease Computer Vision Diagnostic Center (`DiseaseDiagnostic.jsx`)
- **Neural Pathology Classifier**: Upload leaf photos or select interactive sample dataset images (*Potato Early Blight, Wheat Leaf Rust, Healthy Foliage*).
- **Diagnostic Confidence Score**: Displays neural network detection confidence (e.g. 96.4%) and pathology severity staging.
- **Regenerative Bio-Remedies**: Prioritizes eco-friendly, non-chemical treatments (Bio-fungicides, Neem drench, Trichoderma harzianum) to preserve soil microbiome.

### 4. 🌐 BRICS Digital Public Good (DPG) & Open Data Exchange (`BricsDataHub.jsx`)
- **Interoperable Node Selector**: Query standardized agro-meteorological APIs across BRICS regional research nodes.
- **Live API Sandbox**: Execute API requests to generate JSON-LD payloads conforming to international agricultural data protocols.
- **Shared Datasets Catalog**: Access open Sentinel-2 spectral cubes, PyTorch model weights, and 500k pathology benchmark images under DPG licenses.

---

## 🛠️ Technology Stack

- **Frontend Framework**: React 18, Vite
- **Styling & Theme**: Tailwind CSS (Custom Glassmorphism & Climate/Agri Theme)
- **GIS & Mapping**: Leaflet, React-Leaflet
- **Data Analytics & Charts**: Chart.js, React-Chartjs-2
- **Icons & UI Utilities**: Lucide React
- **Standards Compliance**: BRICS Open AgriN Data Protocol (JSON-LD)

---

## ⚡ Getting Started & Installation

### Prerequisites
- Node.js (`v18.x` or higher)
- NPM (`v9.x` or higher)

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/ujju2020/AgriN-Regenerative-Agricultural-Intelligence.git
cd AgriN-Regenerative-Agricultural-Intelligence
npm install
```

### 2. Start the Frontend Development Server
```bash
npm run dev
```
*Frontend runs on `http://localhost:3000`.*

### 3. Cloud Deployment (Zero-Cost Firebase Hosting)

The platform is pre-configured for instant zero-cost hosting on **Firebase Hosting** (Google Cloud) or any static SPA host (Vercel / Netlify / GitHub Pages):

```bash
# 1. Build production static bundle
npm run build

# 2. Deploy live to Firebase Hosting
firebase deploy
# or using shortcut script
npm run deploy
```

* **Live Demo**: [https://agrin-brics.web.app](https://agrin-brics.web.app)
* **Configuration**: Pre-configured in [`firebase.json`](file:///c:/Users/Administration/Desktop/VibeCoding/AgriN-Regenerative-Agricultural-Intelligence/firebase.json) (SPA rewrite rules & static `dist` target).

---

## 📂 Repository Structure

```
AgriN-Regenerative-Agricultural-Intelligence/
├── public/
│   └── assets/                  # Hero banner & crop pathology leaf images
├── src/
│   ├── components/
│   │   ├── GisOverview.jsx      # GIS Satellite Map & Real-time AI Advisories
│   │   ├── CropPlanner.jsx      # Regenerative Crop & Carbon Sequestration Calculator
│   │   ├── DiseaseDiagnostic.jsx# AI Plant Disease Vision Classifier
│   │   └── BricsDataHub.jsx     # BRICS DPG Open Data & API Sandbox
│   ├── data/
│   │   └── mockAgriData.js      # BRICS country profiles, telemetry & disease DB
│   ├── App.jsx                  # Main Application with Header & Navigation
│   ├── index.css                # Custom CSS, Glassmorphic styling & Tailwind imports
│   └── main.jsx                 # React Entrypoint
├── index.html                   # HTML template with Google Fonts & Leaflet CSS
├── firebase.json                # Firebase hosting setup & SPA rewrite rules
├── .firebaserc                  # Firebase project mapping
├── package.json                 # Project dependencies & build/deploy scripts
├── tailwind.config.js           # Theme extensions for Agri & BRICS colors
├── vite.config.js               # Vite build configuration
└── README.md                    # Comprehensive project documentation
```

---

## 📑 BRICS Interoperability Standard Payload Example (`GeoJSON-LD`)

```json
{
  "@context": "https://brics-agri.org/schemas/v1/crop-telemetry.jsonld",
  "type": "FeatureCollection",
  "bricsAgriNodeId": "in-icar-delhi",
  "sovereigntyOwner": "India",
  "federatedModelVersion": "v3.1.0-AgriN-Aggregated",
  "timestamp": "2026-08-23T00:00:00.000Z",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [77.2090, 28.6139]
      },
      "properties": {
        "regionName": "Indo-Gangetic Wheat-Rice Belt",
        "soilOrganicMatter": "1.42%",
        "ndviIndex": 0.74,
        "recommendedCoverCrop": "Crimson Clover",
        "syntheticNDisplacementKgHa": 45.2,
        "privacyEncryptedGradients": true
      }
    }
  ]
}
```

---

## 📜 License & Copyright

**Copyright (c) 2026 Ujjwal Kumar Bhowmick**  
**Developer**: Ujjwal Kumar Bhowmick  
**Email**: [ujjwalkumarbhowmick30@gmail.com](mailto:ujjwalkumarbhowmick30@gmail.com)  

Distributed under the **MIT License** & **Open BRICS AgriN Digital Public Good (DPG) License**. Dedicated to accelerating cross-border cooperation on sustainable food production and climate-resilient agriculture.