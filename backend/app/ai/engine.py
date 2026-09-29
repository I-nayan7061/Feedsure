import math
import uuid
from datetime import datetime
from typing import Dict, Any, Optional, Tuple
from app.models.schemas import (
    TestAnalysisRequest, TestResultResponse, QualityStatus, RiskLevel,
    NutritionalPrediction, SafetyScreening, SilageEvaluation, FarmerAdvisory, FeedType
)

class FeedSureAIEngine:
    """
    Core AI/ML & Rules Engine for FeedSure AI.
    Integrates Computer Vision screening, NIR/Sensor regression,
    Flieg Silage Fermentation Index, and Deterministic Veterinary Advisories.
    """

    @staticmethod
    def calculate_flieg_score(ph: float, moisture_pct: float) -> Tuple[int, str]:
        """
        Calculates Flieg's Silage Quality Score based on pH and Dry Matter %.
        Dry Matter % = 100 - Moisture %
        Formula: Flieg = 220 + (2 * DryMatter% - 15) - 40 * pH
        """
        dry_matter = max(10.0, min(60.0, 100.0 - moisture_pct))
        raw_score = 220.0 + (2.0 * dry_matter - 15.0) - (40.0 * ph)
        score = max(0, min(100, int(round(raw_score))))
        
        if score >= 80:
            quality = "Very Good (Lactic Dominant)"
        elif score >= 60:
            quality = "Good (Sufficient Fermentation)"
        elif score >= 40:
            quality = "Moderate (Acetic Acid Shift)"
        elif score >= 20:
            quality = "Poor (Secondary Clostridial Spoilage)"
        else:
            quality = "Very Poor / Putrid"
            
        return score, quality

    @classmethod
    def evaluate_test(cls, req: TestAnalysisRequest) -> TestResultResponse:
        sample_id = req.sample_id or f"FS-{datetime.now().strftime('%Y%m%d')}-{str(uuid.uuid4())[:4].upper()}"
        batch_id = req.batch_id or f"BAT-{datetime.now().strftime('%m%y')}-{str(uuid.uuid4())[:3].upper()}"
        is_silage = "Silage" in req.feed_type.value

        sensor = req.sensor_data
        moisture = sensor.moisture_pct if (sensor and sensor.moisture_pct is not None) else (68.0 if is_silage else 11.5)
        ph = sensor.ph if (sensor and sensor.ph is not None) else (4.1 if is_silage else None)
        temp_c = sensor.temperature_c if (sensor and sensor.temperature_c is not None) else 26.5
        ambient_hum = sensor.ambient_humidity_pct if (sensor and sensor.ambient_humidity_pct is not None) else 65.0

        # --- Base Nutrition Estimation ---
        if req.feed_type == FeedType.CATTLE_FEED_PELLET:
            protein = 21.0
            fiber = 12.5
            tdn = 70.0
            target_cp = 20.0
        elif req.feed_type == FeedType.FEED_MASH:
            protein = 18.0
            fiber = 15.5
            tdn = 64.0
            target_cp = 20.0
        elif req.feed_type == FeedType.MINERAL_MIXTURE:
            protein = 0.0
            fiber = 0.0
            tdn = 0.0
            target_cp = 0.0
        else: # Silage
            protein = 8.8
            fiber = 24.5
            tdn = 62.0
            target_cp = 8.5

        # --- Dynamic Adjustments based on inputs ---
        # Moisture impacts dry matter & risk
        adulteration_detected = "None"
        sand_silica = "Not Detected"
        urea_detected = "Not Detected"
        aflatoxin_risk = RiskLevel.LOW
        aflatoxin_ppb = 4.5
        mould_risk = RiskLevel.LOW
        mould_desc = "Clean surface, no visible fungal mycelium."
        lab_confirm_needed = False
        statutory_warning = None

        # Check visual colorimetric spot strip if provided
        if req.visual_data and req.visual_data.spot_strip_color_hex:
            hex_color = req.visual_data.spot_strip_color_hex.upper()
            if "FF" in hex_color and "00" in hex_color: # e.g. bright red or deep purple alert
                urea_detected = "Suspected Urea (>0.8% Added N)"
                adulteration_detected = "Urea Adulteration"
                lab_confirm_needed = True

        # Silage Specific Evaluation
        silage_eval = None
        if is_silage:
            flieg_score, flieg_qual = cls.calculate_flieg_score(ph, moisture)
            if ph > 5.0 or moisture > 70.0 or temp_c > 35.0:
                silage_spoilage = RiskLevel.HIGH if ph > 5.2 else RiskLevel.MEDIUM
                silage_notes = f"Elevated pH ({ph:.1f}) and high moisture ({moisture:.1f}%). Secondary fermentation risk."
                mould_risk = RiskLevel.HIGH if ph > 5.4 else RiskLevel.MEDIUM
                mould_desc = "Visible white/green mould spores detected in surface layer."
            else:
                silage_spoilage = RiskLevel.LOW
                silage_notes = f"Well-fermented lactic silage with healthy aroma and balanced pH ({ph:.1f})."

            silage_eval = SilageEvaluation(
                ph_value=ph,
                ph_status="Optimal (3.8 - 4.2)" if (3.8 <= ph <= 4.2) else "Alkaline / Aerobic Deterioration" if ph > 4.5 else "Acidic",
                flieg_score=flieg_score,
                fermentation_quality=flieg_qual,
                core_temperature_c=temp_c,
                spoilage_risk=silage_spoilage,
                advisory_notes=silage_notes
            )

        # Check physical/feed anomalies
        if not is_silage and req.feed_type != FeedType.MINERAL_MIXTURE:
            if moisture >= 14.0:
                mould_risk = RiskLevel.HIGH
                mould_desc = "High moisture creates rapid Aspergillus / Penicillium fungal bloom."
                aflatoxin_risk = RiskLevel.HIGH
                aflatoxin_ppb = 22.0
                statutory_warning = "Moisture exceeds 14.0% (BIS IS:2052 limit: 11.0%). Severe Aflatoxin risk (>20 ppb)."
                lab_confirm_needed = True
            elif moisture >= 12.5:
                mould_risk = RiskLevel.MEDIUM
                mould_desc = "Elevated moisture exceeds safe storage limit (BIS < 11.0%)."
                aflatoxin_risk = RiskLevel.MEDIUM
                aflatoxin_ppb = 12.0
        elif req.feed_type == FeedType.MINERAL_MIXTURE and (sensor and sensor.moisture_pct and sensor.moisture_pct > 5.0):
            adulteration_detected = "Excess Salt Dilution"
            lab_confirm_needed = True

        # --- Multi-Parameter Composite FQI Calculation ---
        # 1. Nutrition Component (35% weight)
        if target_cp > 0:
            s_nutrition = min(100.0, max(0.0, (protein / target_cp) * 100.0))
            # Penalize protein availability if silage has undergone clostridial degradation
            if is_silage and silage_eval and silage_eval.flieg_score < 40:
                s_nutrition = min(s_nutrition, max(25.0, s_nutrition * (silage_eval.flieg_score / 60.0)))
        else:
            s_nutrition = 90.0 if adulteration_detected == "None" else 20.0

        # 2. Safety Component (35% weight)
        if aflatoxin_ppb >= 20.0 or urea_detected != "Not Detected":
            s_safety = 15.0
        elif mould_risk == RiskLevel.HIGH:
            s_safety = 35.0
        elif mould_risk == RiskLevel.MEDIUM:
            s_safety = 70.0
        else:
            s_safety = 95.0

        # 3. Moisture Component (15% weight)
        if is_silage:
            if 65.0 <= moisture <= 70.0:
                s_moisture = 95.0
            elif 60.0 <= moisture < 65.0 or 70.0 < moisture <= 73.0:
                s_moisture = 75.0
            else:
                s_moisture = 35.0
        else:
            if moisture <= 10.5:
                s_moisture = 95.0
            elif moisture <= 12.0:
                s_moisture = 75.0
            else:
                s_moisture = 30.0

        # 4. Storage & Fermentation Component (15% weight)
        if is_silage and silage_eval:
            s_fermentation_storage = float(silage_eval.flieg_score)
        else:
            s_fermentation_storage = max(20.0, min(100.0, 100.0 - max(0.0, (ambient_hum - 60.0) * 1.5) - max(0.0, (temp_c - 25.0) * 2.0)))

        # Weighted Composite FeedSure Quality Index (FQI)
        fqi = int(round(
            0.35 * s_nutrition +
            0.35 * s_safety +
            0.15 * s_moisture +
            0.15 * s_fermentation_storage
        ))
        fqi = max(10, min(98, fqi))

        fqi_breakdown_dict = {
            "nutrition": round(s_nutrition, 1),
            "safety": round(s_safety, 1),
            "moisture": round(s_moisture, 1),
            "fermentation_storage": round(s_fermentation_storage, 1)
        }

        # Quality Status Categorization
        if s_safety <= 20.0 or aflatoxin_ppb >= 20.0 or urea_detected != "Not Detected":
            status = QualityStatus.UNSAFE
        elif is_silage and (ph is not None and ph >= 5.0 or (silage_eval and silage_eval.flieg_score < 35)):
            status = QualityStatus.POOR
        elif fqi >= 75:
            status = QualityStatus.GOOD
        elif fqi >= 55:
            status = QualityStatus.MODERATE
        else:
            status = QualityStatus.POOR

        # --- Economic Dairy Milk Loss (₹/day) ---
        cp_deficit = max(0.0, target_cp - protein)
        # 1 kg crude protein deficit ~ 1.8 L milk loss across a 10-cow herd @ 42 Rs/L
        daily_loss_inr = round(cp_deficit * 2.5 * 42.0, 2)
        if status in [QualityStatus.UNSAFE, QualityStatus.POOR]:
            daily_loss_inr = max(daily_loss_inr, 340.0)

        # --- Trilingual Farmer Advisories ---
        if status == QualityStatus.GOOD:
            head_en = "Optimal Feed Quality — Safe to Feed"
            head_mr = "उत्कृष्ट खाद्य दर्जा — जनावरांना देण्यास सुरक्षित"
            head_hi = "उत्कृष्ट चारा गुणवत्ता — खिलाने के लिए सुरक्षित"
            act_en = "Nutritional profile meets BIS standards. Continue normal ration balancing with clean water."
            act_mr = "पोषण मूल्य मानकानुसार योग्य आहे. स्वच्छ पाण्यासोबत नियमित प्रमाण चालू ठेवा."
            act_hi = "पोषण मूल्य मानकों के अनुरूप है। स्वच्छ पानी के साथ नियमित मात्रा जारी रखें।"
            storage_adv = "Store in a dry, ventilated shed raised 6 inches off ground on pallets."
            retest_adv = "Routine re-testing recommended every 30 days."
        elif status == QualityStatus.MODERATE:
            head_en = "Moderate Quality — Protein / Moisture Adjustment Needed"
            head_mr = "मध्यम दर्जा — प्रथिने किंवा आर्द्रता नियंत्रणाची गरज"
            head_hi = "मध्यम गुणवत्ता — प्रोटीन या नमी नियंत्रण आवश्यक"
            act_en = f"Crude Protein is {protein:.1f}%. Supplement with 1.0 kg Mustard or Cottonseed Cake to prevent milk drop."
            act_mr = f"कच्चे प्रथिने {protein:.1f}% आहेत. दुधातील घट टाळण्यासाठी १ किलो सरकी किंवा मोहरी पेंड मिसळा."
            act_hi = f"कच्चा प्रोटीन {protein:.1f}% है। दूध में कमी रोकने के लिए १ किलो सरसों या बिनौला खल शामिल करें।"
            storage_adv = "Air out the bags immediately. Humidity is approaching fungal threshold."
            retest_adv = "Re-test sample within 7 days."
        elif status == QualityStatus.POOR:
            head_en = "Substandard Quality — Fermentation or Adulteration Issue"
            head_mr = "निकृष्ट दर्जा — किण्वन किंवा भेसळीची शक्यता"
            head_hi = "खराब गुणवत्ता — किण्वन या मिलावट की समस्या"
            act_en = "High spoilage or adulteration detected. Do not feed directly to lactating cows."
            act_mr = "खाद्य खराब किंवा भेसळयुक्त आढळले आहे. दुभत्या जनावरांना थेट देऊ नका."
            act_hi = "चारा खराब या मिलावटी पाया गया है। दुधारू गायों को सीधे न खिलाएं।"
            storage_adv = "Discard mouldy surface crust. Seal bunker pit hermetically."
            retest_adv = "Laboratory confirmation strongly recommended before continuing purchase."
        else: # UNSAFE
            head_en = "CRITICAL ALERT: Feed Unsafe / Toxic Contamination"
            head_mr = "धोकादायक सूचना: खाद्य अत्यंत असुरक्षित व विषारी"
            head_hi = "गंभीर चेतावनी: चारा अत्यधिक असुरक्षित और विषाक्त"
            act_en = "DANGER: High Aflatoxin or Chemical Adulteration. Feeding will cause severe liver damage and milk residue."
            act_mr = "धोका: उच्च एफ्लाटॉक्सिन किंवा रासायनिक भेसळ. यामुळे जनावरांचे यकृत खराब होईल व दुधात विषारी अंश उतरतील."
            act_hi = "खतरा: उच्च एफ्लाटॉक्सिन या रासायनिक मिलावट। इससे पशु के लीवर को भारी नुकसान और दूध में विषाक्तता आएगी।"
            storage_adv = "Quarantine batch immediately. Report batch to local dairy cooperative."
            retest_adv = "Immediate wet-lab statutory testing mandatory."

        nutrition = NutritionalPrediction(
            crude_protein_pct=round(protein, 1),
            crude_protein_label="Prototype AI Prediction",
            moisture_pct=round(moisture, 1),
            moisture_label="Sensor Measured / Simulated",
            crude_fiber_pct=round(fiber, 1),
            crude_fiber_label="Prototype AI Prediction",
            energy_tdn_pct=round(tdn, 1),
            confidence_pct=91 if status == QualityStatus.GOOD else 86
        )

        safety = SafetyScreening(
            mould_screening=mould_risk,
            mould_details=mould_desc,
            foreign_matter=sand_silica if sand_silica != "Not Detected" else "Not Detected",
            urea_adulteration=urea_detected,
            sand_silica=sand_silica,
            aflatoxin_screening_risk=aflatoxin_risk,
            aflatoxin_ppb_estimate=aflatoxin_ppb,
            laboratory_confirmation_recommended=lab_confirm_needed,
            statutory_warning=statutory_warning
        )

        advisory = FarmerAdvisory(
            headline_en=head_en,
            headline_mr=head_mr,
            headline_hi=head_hi,
            action_en=act_en,
            action_mr=act_mr,
            action_hi=act_hi,
            daily_economic_impact_inr=daily_loss_inr,
            storage_recommendation=storage_adv,
            retest_recommendation=retest_adv
        )

        qr_payload = f"/#passport?batch={batch_id}&sample={sample_id}&status={status.value}&fqi={fqi}"

        return TestResultResponse(
            id=sample_id,
            sample_id=sample_id,
            batch_id=batch_id,
            feed_type=req.feed_type,
            created_at=datetime.now().strftime("%Y-%m-%d %I:%M %p"),
            farmer_name=req.farmer_name or "Ramesh Patil",
            location=req.location or "Satara, Maharashtra",
            quality_status=status,
            quality_index=fqi,
            confidence_overall=nutrition.confidence_pct,
            nutrition=nutrition,
            safety=safety,
            silage=silage_eval,
            advisory=advisory,
            qr_code_data=qr_payload,
            is_synced=True,
            fqi_breakdown=fqi_breakdown_dict,
            is_demo_data=True
        )
