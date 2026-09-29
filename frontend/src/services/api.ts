import { TestRecord, BatchRecord, StorageUnit, AnalyticsSummary, FeedType, QualityStatus } from '../types';

// Dynamic API base resolution:
// 1. If VITE_API_URL is configured (e.g. Render Static Site pointing to Render Web Service)
// 2. Otherwise relative '/api' (works with Vite dev proxy & unified production serving)
const resolveApiBase = (): string => {
  let url = (import.meta.env.VITE_API_URL as string | undefined)?.trim();
  if (url) {
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = `https://${url}`;
    }
    return `${url.replace(/\/$/, '')}/api`;
  }
  return '/api';
};

export const API_BASE = resolveApiBase();

// Fallback seed tests if backend is unreachable
export const FALLBACK_SEED_TESTS: TestRecord[] = [
  {
    id: "F001",
    sample_id: "F001",
    batch_id: "BAT-MH-2026-001",
    feed_type: "Cattle Feed Pellet",
    created_at: "2026-09-28 10:30 AM",
    farmer_name: "Ramesh Patil",
    location: "Satara, Maharashtra",
    quality_status: "Good",
    quality_index: 88,
    confidence_overall: 94,
    nutrition: {
      crude_protein_pct: 21.0,
      crude_protein_label: "AI Predicted",
      moisture_pct: 10.0,
      moisture_label: "AI Predicted",
      crude_fiber_pct: 14.0,
      crude_fiber_label: "AI Predicted",
      energy_tdn_pct: 70.0,
      energy_label: "Prototype-supported estimate",
      confidence_pct: 94
    },
    safety: {
      mould_screening: "Low",
      mould_details: "Clean pellet texture, 0% fungal mycelium visible.",
      foreign_matter: "Not Detected",
      urea_adulteration: "Not Detected",
      sand_silica: "Not Detected",
      aflatoxin_screening_risk: "Low",
      aflatoxin_ppb_estimate: 5.0,
      laboratory_confirmation_recommended: false
    },
    advisory: {
      headline_en: "Optimal Feed Quality — Safe to Feed",
      headline_mr: "उत्कृष्ट खाद्य दर्जा — जनावरांना देण्यास सुरक्षित",
      headline_hi: "उत्कृष्ट चारा गुणवत्ता — खिलाने के लिए सुरक्षित",
      action_en: "Nutritional profile meets BIS standards. Continue normal ration balancing with clean water.",
      action_mr: "पोषण मूल्य मानकानुसार योग्य आहे. स्वच्छ पाण्यासोबत नियमित प्रमाण चालू ठेवा.",
      action_hi: "पोषण मूल्य मानकों के अनुरूप है। स्वच्छ पानी के साथ नियमित मात्रा जारी रखें।",
      daily_economic_impact_inr: 0.0,
      storage_recommendation: "Store on pallets in a dry, rodent-free barn.",
      retest_recommendation: "Routine test in 30 days."
    },
    qr_code_data: "/#passport?batch=BAT-MH-2026-001",
    fqi_breakdown: { sn_weighted_score: 31.5, ss_weighted_score: 31.5, sm_weighted_score: 13.5, sf_weighted_score: 11.5, composite_fqi: 88 },
    is_demo_data: true,
    is_synced: true
  },
  {
    id: "F002",
    sample_id: "F002",
    batch_id: "BAT-MH-2026-002",
    feed_type: "Maize Silage",
    created_at: "2026-09-28 01:15 PM",
    farmer_name: "Suresh Deshmukh",
    location: "Baramati, Pune",
    quality_status: "Moderate",
    quality_index: 71,
    confidence_overall: 90,
    nutrition: {
      crude_protein_pct: 9.0,
      crude_protein_label: "AI Predicted",
      moisture_pct: 68.0,
      moisture_label: "AI Predicted",
      crude_fiber_pct: 24.0,
      crude_fiber_label: "AI Predicted",
      energy_tdn_pct: 64.0,
      energy_label: "Prototype-supported estimate",
      confidence_pct: 90
    },
    safety: {
      mould_screening: "Medium",
      mould_details: "Superficial white mould patches observed on pit edges.",
      foreign_matter: "Not Detected",
      urea_adulteration: "Not Detected",
      sand_silica: "Not Detected",
      aflatoxin_screening_risk: "Medium",
      aflatoxin_ppb_estimate: 12.0,
      laboratory_confirmation_recommended: false
    },
    silage: {
      ph_value: 4.1,
      ph_status: "Optimal Fermentation (3.8 - 4.2)",
      flieg_score: 75,
      fermentation_quality: "Good (Lactic Preserved)",
      core_temperature_c: 27.5,
      spoilage_risk: "Medium",
      advisory_notes: "Healthy lactic fermentation. Scrape away exposed surface layer before feeding."
    },
    advisory: {
      headline_en: "Moderate Silage Quality — Remove Surface Mould",
      headline_mr: "मध्यम सायलेज दर्जा — वरील बुरशीचा थर काढून टाका",
      headline_hi: "मध्यम साइलेज गुणवत्ता — सतह की फफूंद हटाकर उपयोग करें",
      action_en: "Remove and discard the top 2-inch mouldy layer. Core silage is lactic and safe.",
      action_mr: "वरील २ इंच बुरशी आलेला थर बाजूला करा. आतील सायलेज चांगल्या दर्जाचे आहे.",
      action_hi: "ऊपरी २ इंच फफूंद वाली परत हटा दें। अंदर का साइलेज सुरक्षित है।",
      daily_economic_impact_inr: 65.0,
      storage_recommendation: "Tightly re-tarp pit face immediately after feeding.",
      retest_recommendation: "Monitor pit temperature daily for heat spikes."
    },
    qr_code_data: "/#passport?batch=BAT-MH-2026-002",
    fqi_breakdown: { sn_weighted_score: 25.0, ss_weighted_score: 26.0, sm_weighted_score: 10.0, sf_weighted_score: 10.0, composite_fqi: 71 },
    is_demo_data: true,
    is_synced: true
  },
  {
    id: "F003",
    sample_id: "F003",
    batch_id: "BAT-GJ-2026-009",
    feed_type: "Mineral Mixture",
    created_at: "2026-09-27 11:45 AM",
    farmer_name: "Kishore Chavda",
    location: "Anand, Gujarat",
    quality_status: "Poor",
    quality_index: 42,
    confidence_overall: 87,
    nutrition: {
      crude_protein_pct: 0.0,
      crude_protein_label: "Not Applicable",
      moisture_pct: 3.0,
      moisture_label: "Prototype Sensor Simulator",
      crude_fiber_pct: 0.0,
      crude_fiber_label: "Not Applicable",
      energy_tdn_pct: 0.0,
      energy_label: "Not Applicable",
      confidence_pct: 87
    },
    safety: {
      mould_screening: "Low",
      mould_details: "No fungal contamination.",
      foreign_matter: "Excess Common Salt (NaCl) Filler Detected",
      urea_adulteration: "Not Detected",
      sand_silica: "Not Detected",
      aflatoxin_screening_risk: "Low",
      aflatoxin_ppb_estimate: 0.0,
      laboratory_confirmation_recommended: true,
      statutory_warning: "Dilution with unrefined rock salt exceeds BIS limits."
    },
    advisory: {
      headline_en: "Substandard Mineral Mixture — Excess Salt Adulteration",
      headline_mr: "अयोग्य खनिज मिश्रण — अतिरिक्त मिठाची भेसळ",
      headline_hi: "खराब खनिज मिश्रण — अत्यधिक नमक की मिलावट",
      action_en: "Excess salt reduces mineral absorption and causes dehydration. Replace supplier batch.",
      action_mr: "जादा मिठामुळे खनिजांचे शोषण कमी होते. तात्काळ हे मिश्रण बदलून घ्या.",
      action_hi: "अतिरिक्त नमक से खनिजों का असर कम होता है। तुरंत इस बैच को बदलें।",
      daily_economic_impact_inr: 120.0,
      storage_recommendation: "Keep airtight; moisture will cause salt clumping.",
      retest_recommendation: "Send sample to cooperative laboratory."
    },
    qr_code_data: "/#passport?batch=BAT-GJ-2026-009",
    fqi_breakdown: { sn_weighted_score: 15.0, ss_weighted_score: 14.0, sm_weighted_score: 8.0, sf_weighted_score: 5.0, composite_fqi: 42 },
    is_demo_data: true,
    is_synced: true
  },
  {
    id: "F004",
    sample_id: "F004",
    batch_id: "BAT-MH-2026-015",
    feed_type: "Feed Mash",
    created_at: "2026-09-27 04:20 PM",
    farmer_name: "Anil Shinde",
    location: "Kolhapur, Maharashtra",
    quality_status: "Unsafe",
    quality_index: 22,
    confidence_overall: 95,
    nutrition: {
      crude_protein_pct: 18.0,
      crude_protein_label: "Prototype AI Prediction",
      moisture_pct: 12.0,
      moisture_label: "Prototype Sensor Simulator",
      crude_fiber_pct: 16.0,
      crude_fiber_label: "Prototype AI Prediction",
      energy_tdn_pct: 58.0,
      energy_label: "Prototype-supported estimate",
      confidence_pct: 95
    },
    safety: {
      mould_screening: "High",
      mould_details: "Sedimentation test reveals abrasive silica sand grains.",
      foreign_matter: "Sand / Silica Contamination Detected (>4.2% Acid Insoluble Ash)",
      urea_adulteration: "Not Detected",
      sand_silica: "High Contamination (>4%)",
      aflatoxin_screening_risk: "Unsafe",
      aflatoxin_ppb_estimate: 20.0,
      laboratory_confirmation_recommended: true,
      statutory_warning: "CRITICAL: Aflatoxin reaches statutory 20 ppb upper threshold. Sand damages rumen papillae."
    },
    advisory: {
      headline_en: "CRITICAL WARNING: Toxic Contamination & Sand Adulteration",
      headline_mr: "गंभीर इशारा: विषारी बुरशी व वाळूची भेसळ",
      headline_hi: "गंभीर चेतावनी: विषाक्त संदूषण और बालू की मिलावट",
      action_en: "DO NOT FEED. High aflatoxin causes milk contamination (M1) and sand causes severe rumen impaction.",
      action_mr: "खाद्य अजिबात देऊ नका. यामुळे दुधात विषारी अंश उतरतील व जनावरांचे पोट चोथा होईल.",
      action_hi: "बिल्कुल न खिलाएं। इससे दूध में विषैला तत्व आएगा और गाय का पेट खराब होगा।",
      daily_economic_impact_inr: 480.0,
      storage_recommendation: "Quarantine bags to prevent cross-contamination.",
      retest_recommendation: "Urgent veterinary lab confirmation required."
    },
    qr_code_data: "/#passport?batch=BAT-MH-2026-015",
    fqi_breakdown: { sn_weighted_score: 8.0, ss_weighted_score: 5.0, sm_weighted_score: 5.0, sf_weighted_score: 4.0, composite_fqi: 22 },
    is_demo_data: true,
    is_synced: true
  },
  {
    id: "F005",
    sample_id: "F005",
    batch_id: "BAT-KA-2026-004",
    feed_type: "Maize Silage",
    created_at: "2026-09-26 09:00 AM",
    farmer_name: "Basavaraj Gowda",
    location: "Belagavi, Karnataka",
    quality_status: "Poor",
    quality_index: 34,
    confidence_overall: 92,
    nutrition: {
      crude_protein_pct: 8.0,
      crude_protein_label: "Prototype AI Prediction",
      moisture_pct: 72.0,
      moisture_label: "Prototype Sensor Simulator",
      crude_fiber_pct: 28.0,
      crude_fiber_label: "Prototype AI Prediction",
      energy_tdn_pct: 52.0,
      energy_label: "Prototype-supported estimate",
      confidence_pct: 92
    },
    safety: {
      mould_screening: "High",
      mould_details: "Putrid odor, dark slimy texture, secondary clostridial breakdown.",
      foreign_matter: "Not Detected",
      urea_adulteration: "Not Detected",
      sand_silica: "Not Detected",
      aflatoxin_screening_risk: "Medium",
      aflatoxin_ppb_estimate: 8.0,
      laboratory_confirmation_recommended: true
    },
    silage: {
      ph_value: 5.8,
      ph_status: "Alkaline / Aerobic Spoilage (pH 5.8 > 4.5)",
      flieg_score: 28,
      fermentation_quality: "Very Poor / Clostridial Spoilage",
      core_temperature_c: 39.2,
      spoilage_risk: "High",
      advisory_notes: "High moisture (72%) and alkaline pH (5.8) caused butyric fermentation and protein breakdown."
    },
    advisory: {
      headline_en: "Silage Spoilage Detected — High Butyric Acid Risk",
      headline_mr: "सायलेज नासले आहे — ब्युटायरीक ॲसिडचा धोका",
      headline_hi: "साइलेज सड़न — ब्यूटिरिक एसिड का उच्च जोखिम",
      action_en: "Do not feed to lactating cows. Causes ketosis, severe milk drop, and reproductive disorders.",
      action_mr: "दुभत्या जनावरांना अजिबात देऊ नका. यामुळे जनावरे आजारी पडतील व दूध एकदम कमी होईल.",
      action_hi: "दुधारू गायों को न दें। इससे कीटोसिस और दूध में भारी गिरावट आएगी।",
      daily_economic_impact_inr: 360.0,
      storage_recommendation: "Aeration has ruined the pit. Seal bunker immediately.",
      retest_recommendation: "Test deeper pit cores (3 feet below face)."
    },
    qr_code_data: "/#passport?batch=BAT-KA-2026-004",
    fqi_breakdown: { sn_weighted_score: 11.0, ss_weighted_score: 12.0, sm_weighted_score: 5.0, sf_weighted_score: 6.0, composite_fqi: 34 },
    is_demo_data: true,
    is_synced: true
  }
];

export const api = {
  async getTests(filter?: { feed_type?: string; status?: string; search?: string }): Promise<TestRecord[]> {
    try {
      const params = new URLSearchParams();
      if (filter?.feed_type) params.append('feed_type', filter.feed_type);
      if (filter?.status) params.append('status', filter.status);
      if (filter?.search) params.append('search', filter.search);

      const res = await fetch(`${API_BASE}/tests?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        return data.tests;
      }
    } catch (e) {
      console.warn('Backend unavailable, using local mock data', e);
    }
    return FALLBACK_SEED_TESTS;
  },

  async getTestById(id: string): Promise<TestRecord | null> {
    try {
      const res = await fetch(`${API_BASE}/tests/${id}`);
      if (res.ok) {
        return await res.json();
      }
    } catch (e) {
      console.warn('Backend unavailable for test lookup', e);
    }
    return FALLBACK_SEED_TESTS.find(t => t.id === id || t.sample_id === id) || null;
  },

  async analyzeSample(payload: any): Promise<TestRecord> {
    try {
      const res = await fetch(`${API_BASE}/tests/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        return await res.json();
      }
    } catch (e) {
      console.warn('Backend unavailable, executing client-side edge evaluation', e);
    }
    // Client-side fallback evaluator
    return this.clientSideEvaluate(payload);
  },

  async getBatches(): Promise<BatchRecord[]> {
    try {
      const res = await fetch(`${API_BASE}/batches`);
      if (res.ok) {
        const data = await res.json();
        return data.batches;
      }
    } catch (e) {
      console.warn('Backend unavailable, using default batches', e);
    }
    return [
      {
        batch_id: "BAT-MH-2026-001",
        manufacturer: "Sahyadri Agro Feeds Cooperative",
        feed_type: "Cattle Feed Pellet (BIS Type II)",
        mfg_date: "2026-09-20",
        expiry_date: "2027-03-20",
        lot_size_bags: 500,
        certified_crude_protein: 22.0,
        certified_moisture: 10.0,
        status: "Verified Authentic",
        qr_link: "/batch/BAT-MH-2026-001"
      },
      {
        batch_id: "BAT-MH-2026-002",
        manufacturer: "Baramati Dairy Farmers FPO",
        feed_type: "Maize Silage Bunker #2",
        mfg_date: "2026-08-15",
        expiry_date: "2027-02-15",
        lot_size_bags: 200,
        certified_crude_protein: 9.5,
        certified_moisture: 67.0,
        status: "Verified Authentic",
        qr_link: "/batch/BAT-MH-2026-002"
      },
      {
        batch_id: "BAT-MH-2026-015",
        manufacturer: "Local Unbranded Feed Merchant",
        feed_type: "Cattle Feed Mash",
        mfg_date: "2026-09-22",
        expiry_date: "2026-12-22",
        lot_size_bags: 100,
        certified_crude_protein: 18.0,
        certified_moisture: 12.0,
        status: "FLAGGED RECALL: Contamination Detected",
        qr_link: "/batch/BAT-MH-2026-015"
      }
    ];
  },

  async getBatchById(batchId: string): Promise<BatchRecord | null> {
    try {
      const res = await fetch(`${API_BASE}/batches/${batchId}`);
      if (res.ok) {
        return await res.json();
      }
    } catch (e) {
      console.warn('Backend unavailable for batch lookup', e);
    }
    const batches = await this.getBatches();
    return batches.find(b => b.batch_id === batchId) || null;
  },

  async getStorageUnits(): Promise<StorageUnit[]> {
    try {
      const res = await fetch(`${API_BASE}/storage/units`);
      if (res.ok) {
        const data = await res.json();
        return data.units;
      }
    } catch (e) {
      console.warn('Backend unavailable for storage units', e);
    }
    return [
      {
        unit_id: "PIT-01",
        name: "Silage Bunker Pit #1 (East Wing)",
        type: "Trench Silo",
        capacity_tonnes: 50,
        current_fill_pct: 80,
        core_temp_c: 26.8,
        ambient_humidity_pct: 62,
        moisture_pct: 67,
        ph: 3.9,
        risk_level: "Low",
        status: "Optimal Fermentation",
        last_monitored: "10 minutes ago"
      },
      {
        unit_id: "PIT-02",
        name: "Silage Bunker Pit #2 (Monsoon Pit)",
        type: "Bunker Silo",
        capacity_tonnes: 40,
        current_fill_pct: 65,
        core_temp_c: 34.2,
        ambient_humidity_pct: 78,
        moisture_pct: 71,
        ph: 4.6,
        risk_level: "Medium",
        status: "Temperature Rising — Check Tarpaulin",
        last_monitored: "25 minutes ago"
      },
      {
        unit_id: "SHED-A",
        name: "Dry Pellet Warehouse Shed A",
        type: "Bagged Pallet Storage",
        capacity_tonnes: 25,
        current_fill_pct: 90,
        core_temp_c: 24.5,
        ambient_humidity_pct: 58,
        moisture_pct: 10.2,
        ph: undefined,
        risk_level: "Low",
        status: "Dry & Ventilated",
        last_monitored: "1 hour ago"
      }
    ];
  },

  async simulateStorageClimate(unitId: string, temp: number, hum: number, moist: number): Promise<any> {
    try {
      const res = await fetch(`${API_BASE}/storage/units/${unitId}/simulate?temp_c=${temp}&humidity_pct=${hum}&moisture_pct=${moist}`, {
        method: 'POST'
      });
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn('Backend simulation call failed', e);
    }
    return { message: "Simulated locally", unit_id: unitId, temp, hum, moist };
  },

  async getAnalyticsSummary(): Promise<AnalyticsSummary> {
    try {
      const res = await fetch(`${API_BASE}/analytics/summary`);
      if (res.ok) {
        return await res.json();
      }
    } catch (e) {
      console.warn('Backend analytics call failed', e);
    }
    return {
      total_tests: 1248,
      quality_distribution: {
        Good: 848,
        Moderate: 274,
        Poor: 86,
        Unsafe: 40
      },
      quality_percentages: {
        good_pct: 68.0,
        moderate_pct: 22.0,
        poor_or_unsafe_pct: 10.0
      },
      critical_alerts: {
        high_aflatoxin_cases: 12,
        adulteration_cases: 28
      },
      regional_clusters: [
        { district: "Satara", tests: 412, pass_rate_pct: 92.4, risk: "Low" },
        { district: "Pune (Baramati)", tests: 388, pass_rate_pct: 78.1, risk: "Medium (Silage Moisture)" },
        { district: "Kolhapur", tests: 215, pass_rate_pct: 64.2, risk: "High (Mash Sand Contam.)" },
        { district: "Belagavi", tests: 142, pass_rate_pct: 71.5, risk: "Medium (Clostridial Silage)" },
        { district: "Anand", tests: 91, pass_rate_pct: 88.0, risk: "Low" }
      ]
    };
  },

  clientSideEvaluate(payload: any): TestRecord {
    const isSilage = (payload.feed_type as string).includes('Silage');
    const moisture = payload.sensor_data?.moisture_pct ?? (isSilage ? 68 : 11);
    const ph = payload.sensor_data?.ph ?? (isSilage ? 4.1 : 0);
    const temp = payload.sensor_data?.temperature_c ?? 26;

    const id = `FS-${Date.now().toString().slice(-6)}`;
    const batchId = payload.batch_id || `BAT-MH-2026-${Math.floor(100 + Math.random() * 900)}`;

    // Component Sub-scores (0-100)
    let sn = 85.0; // Nutrition
    let ss = 90.0; // Safety
    let sm = 88.0; // Moisture stability
    let sf = 85.0; // Fermentation

    if (isSilage) {
      if (moisture > 72.0) sm = 35.0;
      else if (moisture > 68.0) sm = 70.0;
      else if (moisture < 60.0) sm = 55.0;
      else sm = 92.0;

      if (ph <= 4.2 && ph >= 3.8) sf = 94.0;
      else if (ph <= 4.6) sf = 72.0;
      else sf = 30.0;

      sn = (sm * 0.4) + (sf * 0.6);
      if (sf < 40 || sm < 40) ss = 45.0;
    } else {
      if (moisture <= 11.5) sm = 94.0;
      else if (moisture <= 13.0) sm = 75.0;
      else sm = 25.0;

      if (payload.visual_data?.spot_strip_color_hex) {
        ss = 15.0; // Adulterant detected
      } else if (sm < 50) {
        ss = 40.0; // Mould risk
      }
      sf = 80.0; // default baseline for dry feeds
    }

    const compositeFqi = Math.round(0.35 * sn + 0.35 * ss + 0.15 * sm + 0.15 * sf);
    
    let status: QualityStatus = 'Good';
    if (compositeFqi < 40 || ss < 30) status = 'Unsafe';
    else if (compositeFqi < 60) status = 'Poor';
    else if (compositeFqi < 75) status = 'Moderate';

    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const qrUrl = `${origin}/#passport?batch=${batchId}`;

    return {
      id,
      sample_id: id,
      batch_id: batchId,
      feed_type: payload.feed_type as FeedType,
      created_at: "Just now",
      farmer_name: payload.farmer_name || "Ramesh Patil",
      location: payload.location || "Satara, Maharashtra",
      quality_status: status,
      quality_index: compositeFqi,
      confidence_overall: 92,
      fqi_breakdown: {
        sn_weighted_score: Number((0.35 * sn).toFixed(1)),
        ss_weighted_score: Number((0.35 * ss).toFixed(1)),
        sm_weighted_score: Number((0.15 * sm).toFixed(1)),
        sf_weighted_score: Number((0.15 * sf).toFixed(1)),
        composite_fqi: compositeFqi
      },
      is_demo_data: true,
      nutrition: {
        crude_protein_pct: isSilage ? 8.9 : 20.8,
        crude_protein_label: "Prototype AI Prediction",
        moisture_pct: moisture,
        moisture_label: "Prototype Sensor Simulator",
        crude_fiber_pct: isSilage ? 25.0 : 13.5,
        crude_fiber_label: "Prototype AI Prediction",
        energy_tdn_pct: isSilage ? 62.0 : 69.5,
        energy_label: "Prototype-supported estimate",
        confidence_pct: 92
      },
      safety: {
        mould_screening: status === 'Good' ? 'Low' : status === 'Moderate' ? 'Medium' : 'High',
        mould_details: status === 'Good' ? "Visual check: 0% visible fungal mycelium" : "Elevated moisture creates mycotoxin risk",
        foreign_matter: ss < 30 ? "Urea Adulteration Screen Flagged" : "Not Detected",
        urea_adulteration: ss < 30 ? "Positive (Colorimetric Shift)" : "Not Detected",
        sand_silica: "Not Detected",
        aflatoxin_screening_risk: status === 'Unsafe' ? 'Unsafe' : status === 'Poor' ? 'High' : status === 'Moderate' ? 'Medium' : 'Low',
        aflatoxin_ppb_estimate: status === 'Unsafe' ? 22.0 : status === 'Moderate' ? 12.0 : 4.5,
        laboratory_confirmation_recommended: status === 'Poor' || status === 'Unsafe',
        statutory_warning: status === 'Unsafe' ? "CRITICAL: Feed safety screening flagged risk exceeding safe feeding standards." : undefined
      },
      silage: isSilage ? {
        ph_value: ph,
        ph_status: ph <= 4.2 ? "Optimal (Lactic)" : ph <= 4.8 ? "Marginal" : "High (Clostridial)",
        flieg_score: Math.max(20, Math.min(95, Math.round(220 + (2 * (100 - moisture) - 15) - 40 * ph))),
        fermentation_quality: ph <= 4.2 ? "Good (Lactic Preserved)" : "Secondary Aerobic Spoilage",
        core_temperature_c: temp,
        spoilage_risk: ph <= 4.2 ? 'Low' : 'High',
        advisory_notes: "Evaluated by FeedSure Flieg Silage Engine"
      } : undefined,
      advisory: {
        headline_en: status === 'Good' ? "Optimal Feed Quality — Safe to Feed" : "Adjustment Needed for Herd Safety",
        headline_mr: status === 'Good' ? "उत्कृष्ट खाद्य दर्जा — जनावरांना देण्यास सुरक्षित" : "दुधाचे प्रमाण टिकवण्यासाठी बदल आवश्यक",
        headline_hi: status === 'Good' ? "उत्कृष्ट चारा गुणवत्ता — खिलाने के लिए सुरक्षित" : "दूध उत्पादन बनाए रखने के लिए बदलाव करें",
        action_en: "Maintain clean feeding troughs. Store in ventilated area.",
        action_mr: "गव्हाणी स्वच्छ ठेवा. हवेशीर जागेत साठवणूक करा.",
        action_hi: "नाद साफ रखें। हवादार स्थान पर भंडारण करें।",
        daily_economic_impact_inr: status === 'Good' ? 0 : 95.0,
        storage_recommendation: "Ensure airtight covering for silage, dry pallets for pellets.",
        retest_recommendation: "Routine re-testing recommended in 15-30 days."
      },
      qr_code_data: qrUrl,
      is_synced: false
    };
  }
};
