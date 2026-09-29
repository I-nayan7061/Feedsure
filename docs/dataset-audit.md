# FeedSure AI — Dataset Audit & Machine Learning Pipeline Mapping
**SIH Problem Statement ID:** 26111  
**Project:** FeedSure AI — Smart AI-Enabled Rapid Feed and Silage Quality Testing System for Dairy Farmers  
**Organization:** Ministry of Fisheries, Animal Husbandry & Dairying (DAHD)  
**Date:** September 2026  
**Auditor:** FeedSure AI Engineering & Agronomy Architecture Team  

---

## 1. Executive Summary & Integrity Statement

In accordance with SIH evaluation standards and agricultural scientific ethics, **FeedSure AI explicitly distinguishes between:**
1. **Physical Sensor Measurements:** Direct probe inputs (pH, core temperature, ambient relative humidity).
2. **Deterministic Biochemical Models:** Validated mathematical formulas (Flieg's Silage Fermentation Index, 1952; BIS 2052:2009 Compound Cattle Feed specifications).
3. **Machine Learning Screenings:** NIR spectroscopy regression and colorimetric enzymatic strip classification.
4. **Statutory Laboratory Escalations:** High-risk aflatoxin ($\ge 20\,\text{ppb}$) or urea adulteration alerts, which **strictly require statutory wet-chemistry confirmation (Kjeldahl / HPLC / ELISA)** before taking legal or clinical action.

FeedSure AI **never claims** that a smartphone camera alone can directly measure molecular protein or confirm microscopic aflatoxins. The camera acts as a macro-screening tool for mould mycelium and colorimetric paper strip reactions.

---

## 2. Current Project Dataset Inventory

| Dataset Component | Source | Records / Samples | Features / Variables | Current Prototype Status |
| :--- | :--- | :--- | :--- | :--- |
| **Field Test Benchmark Set** | `seed_data.py` / Local DB | 5 Calibrated Benchmark Cases (`F001` - `F005`) | Feed Type, Moisture %, Crude Protein %, Crude Fiber %, TDN %, pH, Core Temp, Ambient Humidity, Urea, Aflatoxin risk, FQI | **Prototype Calibration Set** (BIS Type I/II & Silage edge cases) |
| **Supply Chain Passports** | `seed_data.py` / QR Registry | 3 Certified Batches (`BAT-MH-2026-001`, `002`, `015`) | Batch ID, Mill, Specs (CP, Moisture), ECDSA Hash, Field Audits | **Traceability Mock Registry** |
| **IoT Storage Watchdog** | `seed_data.py` / Telemetry Store | 3 Units (`PIT-01`, `PIT-02`, `SHED-A`) | Temperature, Ambient Humidity, Silage Moisture, Core pH, Fill %, Risk Level | **IoT Telemetry Simulator** |
| **Regional Cooperative Surveillance** | Central Analytics Endpoint | 5 District Clusters (Satara, Pune, Kolhapur, Belagavi, Anand) | Tests conducted, Pass rate %, Dominant threats, Regulatory notices | **Aggregated Surveillance Sandbox** |

---

## 3. Data Pipeline: Input $\to$ Preprocessing $\to$ Target $\to$ Model $\to$ Output

### Pipeline A: Silage Fermentation & Preservation Quality
- **Input:** Core Silage pH (glass electrode / ISFET probe, range 3.0–7.0), Silage Moisture % (dielectric sensor, range 40–85%), Pit Core Temperature (°C).
- **Preprocessing:**
  - Plausibility clipping: $pH \in [3.0, 7.5]$, $\text{Moisture} \in [45\%, 85\%]$.
  - Dry Matter Calculation: $\text{DM}\% = 100 - \text{Moisture}\%$.
- **Target:** Flieg's Fermentation Quality Index ($0 - 100$) and Spoilage Risk (Low / Medium / High).
- **Model:** **Flieg Biochemical Formula (Flieg, 1952)**:
  $$\text{Flieg} = 220 + (2 \times \text{DM}\% - 15) - 40 \times pH$$
- **Output:** Score (0–100), Fermentation Class (Lactic Dominant, Acetic Shift, Clostridial Spoilage), and direct farmer feed/discard advisory.

### Pipeline B: Nutritional Estimation (NIR / Sensor Array)
- **Input:** Near-Infrared diffuse reflectance (900–1700 nm spectral channels, simulated/hardware-ready) or Bluetooth Multi-Probe Sensor array.
- **Preprocessing:**
  - Standard Normal Variate (SNV) to remove scatter effects caused by particle size variations in pellets vs. mash.
  - Savitzky-Golay 1st derivative smoothing (polynomial order 2, window size 7) to isolate absorption peaks for peptide bonds (N-H overtone at ~1510 nm) and water absorption (O-H at ~1450 nm).
- **Target:** Crude Protein % (continuous, range 6.0–26.0%), Moisture % (continuous, range 8.0–75.0%), Crude Fiber % (continuous, range 8.0–35.0%).
- **Model:** Partial Least Squares Regression (PLSR) with $k=5$ latent factors / Ridge Regression ensemble.
- **Output:** Predicted percentage with standard error ($\pm 0.8\%$) and prototype confidence bounds.

### Pipeline C: Chemical Adulterant Screening (Colorimetric Strip)
- **Input:** RGB macro image of the ₹2 enzymatic spot-test strip (urease + phenol red / bromothymol blue).
- **Preprocessing:**
  - Color space conversion from sRGB to HSV to isolate hue and saturation from illumination intensity.
  - White-balance normalization using reference contrast card border.
- **Target:** Presence of exogenous non-protein nitrogen (Urea Adulteration: Present $\ge 0.5\%$ vs. Absent $< 0.1\%$).
- **Model:** Logistic Regression / Color Threshold Binary Classifier on the $\Delta H$ hue delta (yellow-green vs. deep magenta).
- **Output:** Urea screening indication + statutory lab confirmation referral.

### Pipeline D: Composite FeedSure Quality Index (FQI)
- **Input:** Normalized Nutrition Sub-Score ($S_N$), Safety Sub-Score ($S_S$), Moisture Sub-Score ($S_M$), and Fermentation/Storage Sub-Score ($S_F$).
- **Calculation:**
  $$\text{FQI} = 0.35 \times S_{\text{Nutrition}} + 0.35 \times S_{\text{Safety}} + 0.15 \times S_{\text{Moisture}} + 0.15 \times S_{\text{Fermentation}}$$
- **Output:** Single composite score (0–100) mapped to actionable farmer categories (🟢 Good, 🟡 Moderate, 🟠 Poor, 🔴 Unsafe).

---

## 4. Dataset Limitations & Real-World Prerequisites

1. **Spectral Data:** Current prototype operates on calibrated algorithmic baseline and simulated sensor payloads. Production training requires collecting $\ge 500$ wet-chemistry validated field samples across Indian agro-climatic zones with laboratory NIR spectrometer pairings (e.g., FOSS NIRS DS2500 or portable Texas Instruments DLP NIRscan Nano).
2. **Aflatoxin Quantification:** Camera RGB pixels cannot detect microscopic aflatoxin B1 molecules. FeedSure AI strictly models aflatoxin as a **probabilistic risk indication** derived from elevated moisture ($> 12\%$ in compound feed), elevated ambient storage humidity ($> 75\%$), and visual surface mould colonies. A statutory warning triggers mandatory HPLC/ELISA laboratory confirmation whenever risk is elevated.
3. **Class Imbalance:** Rural silage in India often skews toward substandard fermentation ($pH > 4.8$, high clostridial risk) during monsoon months. Future training must use SMOTE or stratified sampling across cooperative districts.
