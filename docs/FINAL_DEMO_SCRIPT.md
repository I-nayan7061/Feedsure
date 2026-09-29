# FeedSure AI — SIH 2026 Final Demonstration Script
**Problem Statement ID: 26111**  
**Target Duration:** 6 Minutes (Strict Hackathon Presentation Timing)  

---

### Act 1: The Problem (00:00 – 00:30)
- **Speaker Screen:** Landing Dashboard (Marathi/Hindi active).
- **Spoken Points:**
  > *"Respected Judges, India is the world's largest milk producer, yet our dairy farmers face a silent economic crisis: sub-standard, mouldy silage and adulterated cattle feed. Feed quality directly dictates milk yield and reproductive health. Sending samples to traditional wet-chemistry labs takes 10 to 14 days and costs upwards of ₹1,500 per test — completely inaccessible for rural smallholder farmers. FeedSure AI bridges this gap with an affordable, digital, rapid triage solution."*

---

### Act 2: Solution Architecture (00:30 – 01:00)
- **Speaker Screen:** Farmer Dashboard (`#home`).
- **Spoken Points:**
  > *"FeedSure AI integrates multi-modal field triage: visual macro-screening for moulds, colorimetric spot-strip detection for urea, and physical sensor simulation for silage moisture, core temperature, and pH. All of this runs offline-first with immediate vernacular advisories in Marathi, Hindi, and English."*

---

### Act 3: Rapid Testing Wizard Walkthrough (01:00 – 02:00)
- **Action:** Click `"Start Rapid Test"` (`#test`). Select **Maize Silage**.
- **Spoken Points:**
  > *"Let's test a sample of Maize Silage. The farmer selects the feed type. In Step 2, the phone camera is used not for molecular measurement — which RGB cameras cannot do — but for macro-texture inspection and reading enzymatic spot-strips. We switch between presets to simulate clean lactic silage versus mould-infested pit edges."*

---

### Act 4: Sensor & Spot Test Simulation (02:00 – 02:45)
- **Action:** Advance to Step 3 (`Sensor Readings`). Demonstrate preset toggle: `"Optimal"` vs `"Heating & Rot"`.
- **Spoken Points:**
  > *"In Step 3, our Prototype Sensor Simulator models inputs from an ESP32 spear probe. Notice how changing the silage pH from 4.0 to 5.8 and moisture to 73% simulates aerobic heating and clostridial breakdown. The software is hardware-ready for physical Bluetooth probes using standard BLE Environmental Sensing profiles."*

---

### Act 5: Inference & FQI Scoring (02:45 – 03:30)
- **Action:** Click `"Run Evaluation"`. Review Step 5 Results.
- **Spoken Points:**
  > *"In under 2 seconds, the edge engine processes the inputs. The FeedSure Quality Index (FQI) is computed deterministically: $0.35 \cdot S_N + 0.35 \cdot S_S + 0.15 \cdot S_M + 0.15 \cdot S_F$. Notice the explicit contribution breakdown: Nutrition $+35$, Safety $+35$, Moisture $+15$, Fermentation $+15$. For silage, it calculates Flieg's scientific fermentation index ($220 + 2\text{DM}\% - 15 - 40\text{pH}$)."*

---

### Act 6: Actionable Advisory & Audio Playback (03:30 – 04:15)
- **Action:** Click `"Play Audio"` in Marathi or Hindi.
- **Spoken Points:**
  > *"A score is useless if a farmer cannot act on it. FeedSure AI delivers clear, plain-language recommendations and computes the estimated daily milk loss in Rupees. For illiterate farmers, clicking the audio button plays the advisory in their native language. Notice our scientific guardrail: when high aflatoxin or adulteration is suspected, the system explicitly advises certified laboratory confirmation."*

---

### Act 7: Offline Resilience (04:15 – 05:00)
- **Action:** Toggle Offline mode in Header or Admin console. Save test. Show hard refresh.
- **Spoken Points:**
  > *"Dairy barns frequently have zero mobile signal. Our system stores all tests locally in IndexedDB. When we refresh the browser or disconnect the network, test records remain completely intact. When connectivity returns, the queue automatically syncs with the central server with duplicate prevention."*

---

### Act 8: Digital Feed Passport & QR Traceability (05:00 – 05:45)
- **Action:** Click `"View Digital Passport"` (`#passport`). Search valid batch (`BAT-MH-2026-001`), then search an unregistered batch.
- **Spoken Points:**
  > *"Every test generates an auditable QR Digital Feed Passport. Farmers or cooperatives can scan the batch QR to review manufacturer certified values, lot expiry, and field test variances. If a fraudulent or uncertified batch is scanned, the system alerts the user that the lot is unregistered in the central database."*

---

### Act 9: Cooperative & Authority Surveillance (05:45 – 06:30)
- **Action:** Navigate to `#analytics` or `#storage`.
- **Spoken Points:**
  > *"At the cooperative and ministry level, aggregate dashboards highlight regional risk clusters, bunker temperature spoilage curves, and supplier recall alerts. This turns individual farmer tests into a real-time biosecurity surveillance network."*

---

### Act 10: Technical Integrity & Hardware Roadmap (06:30 – 07:00)
- **Action:** Open `#admin` console. Show Model Registry and ESP32 specification.
- **Spoken Points:**
  > *"In summary, FeedSure AI is scientifically grounded: we do not claim camera magic or unverified 99% accuracies. We have delivered a complete, working, offline-first digital infrastructure ready for physical ESP32 probe integration and empirical NIR calibration. Thank you, and we welcome your questions."*
