# FeedSure AI 🌾🐄

> **Smart AI-Enabled Rapid Feed and Silage Quality Testing System for Dairy Farmers**  
> *Smart India Hackathon (SIH) — Problem Statement ID: 26111*  
> *Ministry of Fisheries, Animal Husbandry & Dairying (DAHD)*

---

## 📌 Overview

**FeedSure AI** is an intelligent, offline-first quality assurance and advisory platform designed for dairy farmers, field technicians, cooperatives, and veterinary professionals. It enables rapid (< 2 minutes) multi-modal assessment of cattle feed and silage, detecting adulterants (urea, sand, excess salt), fungal mycotoxins (Aflatoxin B1 risk), and assessing fermentation viability via Flieg's Silage Index.

---

## 🚀 Key Features

- **🔬 Rapid Quality & Fermentation Assessment:**
  - Evaluates dry matter, crude protein, fiber, moisture, and pH.
  - Implements scientific **Flieg's Silage Fermentation Index (1952)**:
    $$\text{Flieg} = 220 + (2 \times \text{DM}\% - 15) - 40 \times pH$$
- **🧪 Adulteration & Contaminant Screening:**
  - Fast colorimetric spot-strip scanning for urea (enzymatic urease detection), insoluble silica/sand, and salt spikes.
- **🍄 Fungal & Mould Risk Indication:**
  - Real-time environmental and visual risk scoring for Aflatoxin B1 with statutory advisory alerts when safety limits ($\ge 20\,\text{ppb}$) are breached.
- **🌐 Trilingual Vernacular Audio Advisory:**
  - Complete localisation in **Hindi (हिन्दी)**, **Marathi (मराठी)**, and **English**, paired with Web Speech API audio playback for rural accessibility.
- **📊 Economic Milk Yield Loss Calculator:**
  - Translates sub-optimal nutritional density into projected daily financial losses (₹/day) and health warnings (ketosis, acidosis, mastitis).
- **📶 Offline-First PWA Architecture:**
  - IndexedDB local storage with background sync queue for remote barns and low-connectivity regions.
- **📱 Traceable Digital Feed Passport:**
  - Cryptographically verifiable QR-coded batch passports connecting manufacturers, cooperatives, and end-user farmers.
- **👥 7 Stakeholder Personas:**
  - Tailored interfaces for Farmer, Veterinarian, Cooperative, DAHD Authority, Feed Manufacturer, QA Technician, and Admin.

---

## 🏗️ Architecture & Tech Stack

### Frontend
- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS 4
- **State & Storage:** React Context + IndexedDB (`idb`)
- **Visualizations:** Recharts
- **Icons & QR:** Lucide React, `qrcode.react`

### Backend
- **Framework:** FastAPI + Uvicorn
- **AI & Data Science:** Scikit-Learn, NumPy, Pandas
- **Validation:** Pydantic v2
- **Standards:** BIS 2052:2009 compound cattle feed specifications

---

## 📂 Project Structure

```text
FeedSure/
├── backend/
│   ├── app/
│   │   ├── advisory/          # Advisory generation and recommendation rules
│   │   ├── ai/                # Machine learning models, Flieg index, & inference engine
│   │   ├── batches/           # Batch ledger & verification logic
│   │   ├── data/              # Seed datasets and BIS benchmarks
│   │   ├── models/            # Pydantic schemas and data contracts
│   │   ├── qr/                # Digital passport QR generators
│   │   ├── storage/           # Local persistence adapters
│   │   └── main.py            # FastAPI entry point & API routes
│   └── requirements.txt       # Python dependencies
├── docs/
│   ├── dataset-audit.md       # Dataset integrity and calibration report
│   └── SIH_READINESS.md       # SIH PS 26111 compliance & readiness matrix
├── frontend/
│   ├── public/                # Static assets, SVG icons, and favicons
│   ├── src/
│   │   ├── components/        # Reusable UI components & layouts
│   │   ├── context/           # App context & state management
│   │   ├── i18n/              # Trilingual translations (en, hi, mr)
│   │   ├── pages/             # Stakeholder views and testing wizards
│   │   ├── services/          # Storage, sync, and API communication
│   │   ├── types/             # TypeScript definitions
│   │   ├── App.tsx            # Main application router
│   │   └── main.tsx           # Client entrypoint
│   ├── package.json           # Frontend dependencies and scripts
│   ├── tailwind.config.js     # Tailwind CSS setup
│   └── vite.config.ts         # Vite bundler configuration
└── README.md                  # Project documentation
```

---

## ⚡ Getting Started

### Prerequisites
- **Node.js** (v18 or later) & `npm`
- **Python** (3.10+)

### 1. Backend Setup
```bash
# Navigate to backend directory
cd backend

# Create and activate virtual environment
python -m venv .venv
# On Windows:
.venv\Scripts\activate
# On Linux/macOS:
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start FastAPI server
uvicorn app.main:app --reload --port 8000
```
API documentation will be accessible at: `http://localhost:8000/docs`

### 2. Frontend Setup
```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start Vite development server
npm run dev
```
Open your browser at `http://localhost:5173`.

---

## 🚀 Deploying on Render

This repository is pre-configured for seamless deployment on [Render](https://render.com). You can deploy using either of two methods:

### Method 1: 1-Click Render Blueprint (Recommended — 100% Free)
Render supports Infrastructure-as-Code via the included [`render.yaml`](render.yaml) file:
1. Push your repository to GitHub.
2. Log in to [Render Dashboard](https://dashboard.render.com).
3. Click **New +** > **Blueprint**.
4. Connect your `Feedsure` GitHub repository.
5. Render will automatically detect `render.yaml` and provision:
   - **`feedsure-backend`**: FastAPI Python Web Service (Free plan, auto health check at `/api/health`).
   - **`feedsure-frontend`**: React + Vite Static Site (Free CDN hosting with SPA rewrite rules & automatic API linking).
6. Click **Apply** to launch both services!

---

### Method 2: Single-Service All-in-One Deployment (Docker)
If you prefer running both Frontend & Backend under a single domain and single Render Web Service:
1. In Render Dashboard, click **New +** > **Web Service**.
2. Connect your `Feedsure` repository.
3. Select **Docker** as the runtime.
4. Render will automatically build the multi-stage [`Dockerfile`](Dockerfile) (compiling Vite React UI and serving it directly via FastAPI with SPA client routing).
5. Choose the **Free** instance plan and click **Create Web Service**.

---

### Method 3: Manual Deployment (Step-by-Step)

#### 1. Backend Service:
- **Type:** Web Service
- **Root Directory:** `backend`
- **Runtime:** `Python 3`
- **Build Command:** `pip install -r requirements.txt`
- **Start Command:** `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
- **Health Check Path:** `/api/health`

#### 2. Frontend Static Site:
- **Type:** Static Site
- **Root Directory:** `frontend`
- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`
- **Environment Variables:**
  - `VITE_API_URL`: URL of your backend service (e.g. `https://feedsure-backend.onrender.com`)
- **Rewrite Rules (Redirects/Rewrites tab):**
  - Source: `/*`  
  - Destination: `/index.html`  
  - Action: `Rewrite`

---

## 📜 Compliance & Evaluation Matrix

For detailed alignment with **Smart India Hackathon (SIH) Problem Statement 26111**, refer to:
- [SIH Readiness Matrix & Compliance Report](docs/SIH_READINESS.md)
- [Dataset Calibration & Audit Document](docs/dataset-audit.md)

---

## 👥 Contributors & License

Developed for **Smart India Hackathon (SIH)**.  
Licensed under the [MIT License](LICENSE).
