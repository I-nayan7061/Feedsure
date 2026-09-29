from typing import List, Dict, Any

SEED_TESTS: List[Dict[str, Any]] = [
    {
        "id": "F001",
        "sample_id": "F001",
        "batch_id": "BAT-MH-2026-001",
        "feed_type": "Cattle Feed Pellet",
        "created_at": "2026-09-28 10:30 AM",
        "farmer_name": "Ramesh Patil",
        "location": "Satara, Maharashtra",
        "quality_status": "Good",
        "quality_index": 88,
        "confidence_overall": 94,
        "nutrition": {
            "crude_protein_pct": 21.0,
            "crude_protein_label": "AI Predicted",
            "moisture_pct": 10.0,
            "moisture_label": "AI Predicted",
            "crude_fiber_pct": 14.0,
            "crude_fiber_label": "AI Predicted",
            "energy_tdn_pct": 70.0,
            "energy_label": "Prototype-supported estimate",
            "confidence_pct": 94
        },
        "safety": {
            "mould_screening": "Low",
            "mould_details": "Clean pellet texture, 0% fungal mycelium visible.",
            "foreign_matter": "Not Detected",
            "urea_adulteration": "Not Detected",
            "sand_silica": "Not Detected",
            "aflatoxin_screening_risk": "Low",
            "aflatoxin_ppb_estimate": 5.0,
            "laboratory_confirmation_recommended": False
        },
        "silage": None,
        "advisory": {
            "headline_en": "Optimal Feed Quality — Safe to Feed",
            "headline_mr": "उत्कृष्ट खाद्य दर्जा — जनावरांना देण्यास सुरक्षित",
            "headline_hi": "उत्कृष्ट चारा गुणवत्ता — खिलाने के लिए सुरक्षित",
            "action_en": "Nutritional profile meets BIS standards. Continue normal ration balancing.",
            "action_mr": "पोषण मूल्य मानकानुसार योग्य आहे. स्वच्छ पाण्यासोबत नियमित प्रमाण चालू ठेवा.",
            "action_hi": "पोषण मूल्य मानकों के अनुरूप है। स्वच्छ पानी के साथ नियमित मात्रा जारी रखें।",
            "daily_economic_impact_inr": 0.0,
            "storage_recommendation": "Store on pallets in a dry, rodent-free barn.",
            "retest_recommendation": "Routine test in 30 days."
        },
        "qr_code_data": "https://feedsure.ai/batch/BAT-MH-2026-001?sample=F001",
        "is_synced": True
    },
    {
        "id": "F002",
        "sample_id": "F002",
        "batch_id": "BAT-MH-2026-002",
        "feed_type": "Maize Silage",
        "created_at": "2026-09-28 01:15 PM",
        "farmer_name": "Suresh Deshmukh",
        "location": "Baramati, Pune",
        "quality_status": "Moderate",
        "quality_index": 71,
        "confidence_overall": 90,
        "nutrition": {
            "crude_protein_pct": 9.0,
            "crude_protein_label": "AI Predicted",
            "moisture_pct": 68.0,
            "moisture_label": "AI Predicted",
            "crude_fiber_pct": 24.0,
            "crude_fiber_label": "AI Predicted",
            "energy_tdn_pct": 64.0,
            "energy_label": "Prototype-supported estimate",
            "confidence_pct": 90
        },
        "safety": {
            "mould_screening": "Medium",
            "mould_details": "Superficial white mould patches observed on pit edges.",
            "foreign_matter": "Not Detected",
            "urea_adulteration": "Not Detected",
            "sand_silica": "Not Detected",
            "aflatoxin_screening_risk": "Medium",
            "aflatoxin_ppb_estimate": 12.0,
            "laboratory_confirmation_recommended": False
        },
        "silage": {
            "ph_value": 4.1,
            "ph_status": "Optimal Fermentation (3.8 - 4.2)",
            "flieg_score": 75,
            "fermentation_quality": "Good (Lactic Preserved)",
            "core_temperature_c": 27.5,
            "spoilage_risk": "Medium",
            "advisory_notes": "Healthy lactic fermentation. Scrape away exposed surface layer before feeding."
        },
        "advisory": {
            "headline_en": "Moderate Silage Quality — Remove Surface Mould",
            "headline_mr": "मध्यम सायलेज दर्जा — वरील बुरशीचा थर काढून टाका",
            "headline_hi": "मध्यम साइलेज गुणवत्ता — सतह की फफूंद हटाकर उपयोग करें",
            "action_en": "Remove and discard the top 2-inch mouldy layer. Core silage is lactic and safe.",
            "action_mr": "वरील २ इंच बुरशी आलेला थर बाजूला करा. आतील सायलेज चांगल्या दर्जाचे आहे.",
            "action_hi": "ऊपरी २ इंच फफूंद वाली परत हटा दें। अंदर का साइलेज सुरक्षित है।",
            "daily_economic_impact_inr": 65.0,
            "storage_recommendation": "Tightly re-tarp pit face immediately after feeding.",
            "retest_recommendation": "Monitor pit temperature daily for heat spikes."
        },
        "qr_code_data": "https://feedsure.ai/batch/BAT-MH-2026-002?sample=F002",
        "is_synced": True
    },
    {
        "id": "F003",
        "sample_id": "F003",
        "batch_id": "BAT-GJ-2026-009",
        "feed_type": "Mineral Mixture",
        "created_at": "2026-09-27 11:45 AM",
        "farmer_name": "Kishore Chavda",
        "location": "Anand, Gujarat",
        "quality_status": "Poor",
        "quality_index": 42,
        "confidence_overall": 87,
        "nutrition": {
            "crude_protein_pct": 0.0,
            "crude_protein_label": "Not Applicable",
            "moisture_pct": 3.0,
            "moisture_label": "AI Predicted",
            "crude_fiber_pct": 0.0,
            "crude_fiber_label": "Not Applicable",
            "energy_tdn_pct": 0.0,
            "energy_label": "Not Applicable",
            "confidence_pct": 87
        },
        "safety": {
            "mould_screening": "Low",
            "mould_details": "No fungal contamination.",
            "foreign_matter": "Excess Common Salt (NaCl) Filler Detected",
            "urea_adulteration": "Not Detected",
            "sand_silica": "Not Detected",
            "aflatoxin_screening_risk": "Low",
            "aflatoxin_ppb_estimate": 0.0,
            "laboratory_confirmation_recommended": True,
            "statutory_warning": "Dilution with unrefined rock salt exceeds BIS limits."
        },
        "silage": None,
        "advisory": {
            "headline_en": "Substandard Mineral Mixture — Excess Salt Adulteration",
            "headline_mr": "अयोग्य खनिज मिश्रण — अतिरिक्त मिठाची भेसळ",
            "headline_hi": "खराब खनिज मिश्रण — अत्यधिक नमक की मिलावट",
            "action_en": "Excess salt reduces mineral absorption and causes dehydration. Replace supplier batch.",
            "action_mr": "जादा मिठामुळे खनिजांचे शोषण कमी होते. तात्काळ हे मिश्रण बदलून घ्या.",
            "action_hi": "अतिरिक्त नमक से खनिजों का असर कम होता है। तुरंत इस बैच को बदलें।",
            "daily_economic_impact_inr": 120.0,
            "storage_recommendation": "Keep airtight; moisture will cause salt clumping.",
            "retest_recommendation": "Send sample to cooperative laboratory."
        },
        "qr_code_data": "https://feedsure.ai/batch/BAT-GJ-2026-009?sample=F003",
        "is_synced": True
    },
    {
        "id": "F004",
        "sample_id": "F004",
        "batch_id": "BAT-MH-2026-015",
        "feed_type": "Feed Mash",
        "created_at": "2026-09-27 04:20 PM",
        "farmer_name": "Anil Shinde",
        "location": "Kolhapur, Maharashtra",
        "quality_status": "Unsafe",
        "quality_index": 22,
        "confidence_overall": 95,
        "nutrition": {
            "crude_protein_pct": 18.0,
            "crude_protein_label": "AI Predicted",
            "moisture_pct": 12.0,
            "moisture_label": "AI Predicted",
            "crude_fiber_pct": 16.0,
            "crude_fiber_label": "AI Predicted",
            "energy_tdn_pct": 58.0,
            "energy_label": "Prototype-supported estimate",
            "confidence_pct": 95
        },
        "safety": {
            "mould_screening": "High",
            "mould_details": "Sedimentation test reveals abrasive silica sand grains.",
            "foreign_matter": "Sand / Silica Contamination Detected (>4.2% Acid Insoluble Ash)",
            "urea_adulteration": "Not Detected",
            "sand_silica": "High Contamination (>4%)",
            "aflatoxin_screening_risk": "Unsafe",
            "aflatoxin_ppb_estimate": 20.0,
            "laboratory_confirmation_recommended": True,
            "statutory_warning": "CRITICAL: Aflatoxin reaches statutory 20 ppb upper threshold. Sand damages rumen papillae."
        },
        "silage": None,
        "advisory": {
            "headline_en": "CRITICAL WARNING: Toxic Contamination & Sand Adulteration",
            "headline_mr": "गंभीर इशारा: विषारी बुरशी व वाळूची भेसळ",
            "headline_hi": "गंभीर चेतावनी: विषाक्त संदूषण और बालू की मिलावट",
            "action_en": "DO NOT FEED. High aflatoxin causes milk contamination (M1) and sand causes severe rumen impaction.",
            "action_mr": "खाद्य अजिबात देऊ नका. यामुळे दुधात विषारी अंश उतरतील व जनावरांचे पोट चोथा होईल.",
            "action_hi": "बिल्कुल न खिलाएं। इससे दूध में विषैला तत्व आएगा और गाय का पेट खराब होगा।",
            "daily_economic_impact_inr": 480.0,
            "storage_recommendation": "Quarantine bags to prevent cross-contamination.",
            "retest_recommendation": "Urgent veterinary lab confirmation required."
        },
        "qr_code_data": "https://feedsure.ai/batch/BAT-MH-2026-015?sample=F004",
        "is_synced": True
    },
    {
        "id": "F005",
        "sample_id": "F005",
        "batch_id": "BAT-KA-2026-004",
        "feed_type": "Maize Silage",
        "created_at": "2026-09-26 09:00 AM",
        "farmer_name": "Basavaraj Gowda",
        "location": "Belagavi, Karnataka",
        "quality_status": "Poor",
        "quality_index": 34,
        "confidence_overall": 92,
        "nutrition": {
            "crude_protein_pct": 8.0,
            "crude_protein_label": "AI Predicted",
            "moisture_pct": 72.0,
            "moisture_label": "AI Predicted",
            "crude_fiber_pct": 28.0,
            "crude_fiber_label": "AI Predicted",
            "energy_tdn_pct": 52.0,
            "energy_label": "Prototype-supported estimate",
            "confidence_pct": 92
        },
        "safety": {
            "mould_screening": "High",
            "mould_details": "Putrid odor, dark slimy texture, secondary clostridial breakdown.",
            "foreign_matter": "Not Detected",
            "urea_adulteration": "Not Detected",
            "sand_silica": "Not Detected",
            "aflatoxin_screening_risk": "Medium",
            "aflatoxin_ppb_estimate": 8.0,
            "laboratory_confirmation_recommended": True
        },
        "silage": {
            "ph_value": 5.8,
            "ph_status": "Alkaline / Aerobic Spoilage (pH 5.8 > 4.5)",
            "flieg_score": 28,
            "fermentation_quality": "Very Poor / Clostridial Spoilage",
            "core_temperature_c": 39.2,
            "spoilage_risk": "High",
            "advisory_notes": "High moisture (72%) and alkaline pH (5.8) caused butyric fermentation and protein breakdown."
        },
        "advisory": {
            "headline_en": "Silage Spoilage Detected — High Butyric Acid Risk",
            "headline_mr": "सायलेज नासले आहे — ब्युटायरीक ॲसिडचा धोका",
            "headline_hi": "साइलेज सड़न — ब्यूटिरिक एसिड का उच्च जोखिम",
            "action_en": "Do not feed to lactating cows. Causes ketosis, severe milk drop, and reproductive disorders.",
            "action_mr": "दुभत्या जनावरांना अजिबात देऊ नका. यामुळे जनावरे आजारी पडतील व दूध एकदम कमी होईल.",
            "action_hi": "दुधारू गायों को न दें। इससे कीटोसिस और दूध में भारी गिरावट आएगी।",
            "daily_economic_impact_inr": 360.0,
            "storage_recommendation": "Aeration has ruined the pit. Seal bunker immediately.",
            "retest_recommendation": "Test deeper pit cores (3 feet below face)."
        },
        "qr_code_data": "https://feedsure.ai/batch/BAT-KA-2026-004?sample=F005",
        "is_synced": True
    }
]

SEED_BATCHES: List[Dict[str, Any]] = [
    {
        "batch_id": "BAT-MH-2026-001",
        "manufacturer": "Sahyadri Agro Feeds Cooperative",
        "feed_type": "Cattle Feed Pellet (BIS Type II)",
        "mfg_date": "2026-09-20",
        "expiry_date": "2027-03-20",
        "lot_size_bags": 500,
        "certified_crude_protein": 22.0,
        "certified_moisture": 10.0,
        "status": "Verified Authentic",
        "qr_link": "/batch/BAT-MH-2026-001"
    },
    {
        "batch_id": "BAT-MH-2026-002",
        "manufacturer": "Baramati Dairy Farmers FPO",
        "feed_type": "Maize Silage Bunker #2",
        "mfg_date": "2026-08-15",
        "expiry_date": "2027-02-15",
        "lot_size_bags": 200,
        "certified_crude_protein": 9.5,
        "certified_moisture": 67.0,
        "status": "Verified Authentic",
        "qr_link": "/batch/BAT-MH-2026-002"
    },
    {
        "batch_id": "BAT-MH-2026-015",
        "manufacturer": "Local Unbranded Feed Merchant",
        "feed_type": "Cattle Feed Mash",
        "mfg_date": "2026-09-22",
        "expiry_date": "2026-12-22",
        "lot_size_bags": 100,
        "certified_crude_protein": 18.0,
        "certified_moisture": 12.0,
        "status": "FLAGGED RECALL: Contamination Detected",
        "qr_link": "/batch/BAT-MH-2026-015"
    }
]

SEED_STORAGE_UNITS: List[Dict[str, Any]] = [
    {
        "unit_id": "PIT-01",
        "name": "Silage Bunker Pit #1 (East Wing)",
        "type": "Trench Silo",
        "capacity_tonnes": 50,
        "current_fill_pct": 80,
        "core_temp_c": 26.8,
        "ambient_humidity_pct": 62,
        "moisture_pct": 67,
        "ph": 3.9,
        "risk_level": "Low",
        "status": "Optimal Fermentation",
        "last_monitored": "10 minutes ago"
    },
    {
        "unit_id": "PIT-02",
        "name": "Silage Bunker Pit #2 (Monsoon Pit)",
        "type": "Bunker Silo",
        "capacity_tonnes": 40,
        "current_fill_pct": 65,
        "core_temp_c": 34.2,
        "ambient_humidity_pct": 78,
        "moisture_pct": 71,
        "ph": 4.6,
        "risk_level": "Medium",
        "status": "Temperature Rising — Check Tarpaulin",
        "last_monitored": "25 minutes ago"
    },
    {
        "unit_id": "SHED-A",
        "name": "Dry Pellet Warehouse Shed A",
        "type": "Bagged Pallet Storage",
        "capacity_tonnes": 25,
        "current_fill_pct": 90,
        "core_temp_c": 24.5,
        "ambient_humidity_pct": 58,
        "moisture_pct": 10.2,
        "ph": None,
        "risk_level": "Low",
        "status": "Dry & Ventilated",
        "last_monitored": "1 hour ago"
    }
]
