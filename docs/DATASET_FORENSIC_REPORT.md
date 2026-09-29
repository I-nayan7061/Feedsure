# FeedSure AI — Dataset & Machine Learning Forensic Audit Report
**Smart India Hackathon 2026 — Problem Statement ID: 26111**  
**Problem Statement:** Smart AI-Enabled Rapid Feed and Silage Quality Testing System for Dairy Farmers  
**Date of Audit:** September 2026  

---

## 1. Executive Summary: Dataset Availability

> [!IMPORTANT]
> **Dataset unavailable in current workspace.**  
> No raw empirical spectroscopy scans (`.csv`, `.parquet`, `.npy`), image dataset directories, or wet-chemistry laboratory assay records exist in this repository.  
> The software prototype operates strictly on **expert-calibrated rule baselines** and **seeded demonstration records**.

FeedSure AI does not fabricate training data or present synthetic dummy records as if they were an official field dataset collected from dairy farms.

---

## 2. Forensic Inventory of Data Structures in Workspace

### Dataset Structure 1: Backend Seed Tests
- **Filename / Location:** [`backend/app/data/seed_data.py`](file:///c:/Users/solan/OneDrive/Desktop/New%20folder%20(2)/backend/app/data/seed_data.py) (`SEED_TESTS`)
- **Classification:** **DEMO / SEEDED DATA**
- **Provenance:** Handcrafted representative test scenarios for hackathon demonstration.
- **Number of Records:** 5 records (`F001` through `F005`).
- **Features per Record (14 fields):**
  - `sample_id` (string)
  - `batch_id` (string)
  - `feed_type` (categorical: Pellet, Silage, Mash, Mineral Mixture)
  - `created_at` (string timestamp)
  - `farmer_name` (string)
  - `location` (string)
  - `quality_status` (categorical: Good, Moderate, Poor, Unsafe)
  - `quality_index` (integer: 0–100)
  - `confidence_overall` (integer: demo consistency score)
  - `nutrition` (object: CP %, Moisture %, Fiber %, TDN %)
  - `safety` (object: mould risk, foreign matter, urea detection, aflatoxin ppb estimate)
  - `silage` (optional object: pH, Flieg score, core temp)
  - `advisory` (trilingual text)
  - `qr_code_data` (string URL)
- **Target Variables:** None (Not used for statistical model training).
- **Train / Test Split:** None (No ML training conducted).
- **Duplicates / Missing Values:** None.

### Dataset Structure 2: Backend Batch Registry
- **Filename / Location:** [`backend/app/data/seed_data.py`](file:///c:/Users/solan/OneDrive/Desktop/New%20folder%20(2)/backend/app/data/seed_data.py) (`SEED_BATCHES`)
- **Classification:** **DEMO / SEEDED DATA**
- **Provenance:** Representative cooperative feed milling lots.
- **Number of Records:** 3 batch records (`BAT-MH-2026-001`, `BAT-MH-2026-002`, `BAT-MH-2026-015`).
- **Features:** Manufacturer name, feed type, mfg date, expiry date, lot size (bags), certified CP %, certified moisture %, verification status.

### Dataset Structure 3: Silage Storage Units
- **Filename / Location:** [`backend/app/data/seed_data.py`](file:///c:/Users/solan/OneDrive/Desktop/New%20folder%20(2)/backend/app/data/seed_data.py) (`SEED_STORAGE_UNITS`)
- **Classification:** **SIMULATED TELEMETRY BASELINE**
- **Number of Records:** 3 storage bunker units (`PIT-01`, `PIT-02`, `SILO-01`).
- **Features:** Unit ID, bunker type, capacity, fill %, core temperature (°C), ambient humidity (%), moisture (%), pH, risk level.

---

## 3. Machine Learning Authenticity Audit

Search across the workspace for machine learning libraries and model artifacts:
- **scikit-learn imports:** Listed in `backend/requirements.txt`, but **no training scripts** or `joblib.dump()` calls exist in code.
- **PyTorch / TensorFlow / Keras:** None installed or imported.
- **ONNX Runtime:** No ONNX library installed or loaded in runtime.
- **Binary Model Weight Files (`.onnx`, `.pt`, `.pth`, `.joblib`, `.pkl`, `.h5`):** **0 files found.**

### Model Questionnaire: Claimed ML Architectures

| Claimed Model | Training Code Present? | Dataset Present? | Input Features | Weights File? | Reproducible Today? |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **PLSR / Ridge Regression (NIR CP & Moisture)** | No | No | NIR absorption wavelengths (900–1700 nm) | None | **No — Labeled "Proposed Architecture / Pending Dataset"** |
| **YOLOv8-nano / ResNet (Mould & Texture Vision)** | No | No | RGB Camera frames | None | **No — Labeled "Visual Screening Heuristic"** |
| **Flieg Silage Quality Index** | N/A (Standard Math Equation) | N/A (Analytical Standard) | Silage Core pH + Moisture % | N/A (Deterministic Formula) | **Yes — 100% Deterministic Mathematical Parity** |
| **FeedSure Quality Index (FQI)** | N/A (Composite Multi-Attribute Utility) | N/A (Expert Weights) | $S_N, S_S, S_M, S_F$ subscores | N/A (Formula: $0.35 S_N + 0.35 S_S + 0.15 S_M + 0.15 S_F$) | **Yes — 100% Deterministic Mathematical Parity** |

---

## 4. Benchmark Authenticity Verdict

| Benchmark Claim | Documented Claim Status | Forensic Evidence | SIH Presentation Protocol |
| :--- | :--- | :--- | :--- |
| **NIR CP: MAE 0.48%, $R^2$ 0.941** | **Unvalidated Literature Target** | No spectrometer dataset exists in workspace. | **Do NOT claim as achieved.** State: *"Literature target based on AOAC NIR performance; empirical calibration pending 500-sample scan collection."* |
| **Urea Classifier: Acc 96.2%, F1 0.962** | **Unvalidated Target** | No annotated test-strip dataset exists in workspace. | **Do NOT claim as achieved.** State: *"Prototype colorimetric thresholding based on urease-to-magenta spectral delta; full confusion matrix pending field validation."* |
| **Flieg Index Parity: 100%** | **Mathematically Verified** | Direct implementation of Flieg (1952) formula. | **Valid to claim.** State: *"Deterministic standard equation verified across full pH (3.5–6.0) and Dry Matter (15–50%) range."* |
| **FQI Formula Consistency: 100%** | **Mathematically Verified** | Direct implementation of 4-component weighted formula. | **Valid to claim.** State: *"FeedSure AI prototype composite quality index implemented deterministically."* |
