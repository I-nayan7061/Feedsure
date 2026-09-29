from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field
from datetime import datetime
from enum import Enum

class QualityStatus(str, Enum):
    GOOD = "Good"
    MODERATE = "Moderate"
    POOR = "Poor"
    UNSAFE = "Unsafe"

class RiskLevel(str, Enum):
    LOW = "Low"
    MEDIUM = "Medium"
    HIGH = "High"
    UNSAFE = "Unsafe"

class FeedType(str, Enum):
    CATTLE_FEED_PELLET = "Cattle Feed Pellet"
    FEED_MASH = "Feed Mash"
    MAIZE_SILAGE = "Maize Silage"
    JOWAR_SILAGE = "Jowar/Sorghum Silage"
    MINERAL_MIXTURE = "Mineral Mixture"
    DRY_FODDER = "Dry Fodder"

class UserRole(str, Enum):
    FARMER = "Farmer"
    SUPPLIER = "Supplier"
    VETERINARIAN = "Veterinarian"
    COOPERATIVE = "Cooperative"
    AUTHORITY = "Authority"
    TECHNICIAN = "Technician"
    ADMIN = "Admin"

class SensorInput(BaseModel):
    moisture_pct: Optional[float] = Field(None, description="Physical sensor moisture percentage")
    ph: Optional[float] = Field(None, description="Direct pH reading from probe")
    temperature_c: Optional[float] = Field(None, description="Pit core temperature in Celsius")
    ambient_humidity_pct: Optional[float] = Field(None, description="Storage ambient relative humidity")
    storage_duration_days: Optional[int] = Field(None, description="Days stored in current pit/bag")

class VisualInput(BaseModel):
    image_base64: Optional[str] = None
    image_name: Optional[str] = None
    spot_strip_color_hex: Optional[str] = Field(None, description="Hex color read from chemical test strip")

class SpectralPoint(BaseModel):
    wavelength_nm: float
    absorbance: float

class TestAnalysisRequest(BaseModel):
    sample_id: Optional[str] = None
    batch_id: Optional[str] = None
    feed_type: FeedType
    farmer_name: Optional[str] = "Ramesh Patil"
    location: Optional[str] = "Satara, Maharashtra"
    sensor_data: Optional[SensorInput] = None
    visual_data: Optional[VisualInput] = None
    spectral_data: Optional[List[SpectralPoint]] = None
    notes: Optional[str] = None

class NutritionalPrediction(BaseModel):
    crude_protein_pct: float
    crude_protein_label: str = "Prototype AI Prediction"
    moisture_pct: float
    moisture_label: str = "Sensor Measured / Simulated"
    crude_fiber_pct: float
    crude_fiber_label: str = "Prototype AI Prediction"
    energy_tdn_pct: float
    energy_label: str = "Prototype-supported estimate"
    confidence_pct: int = 91

class SafetyScreening(BaseModel):
    mould_screening: RiskLevel
    mould_details: str
    foreign_matter: str = "Not Detected"
    urea_adulteration: str = "Not Detected"
    sand_silica: str = "Not Detected"
    aflatoxin_screening_risk: RiskLevel
    aflatoxin_ppb_estimate: Optional[float] = None
    laboratory_confirmation_recommended: bool = False
    statutory_warning: Optional[str] = None

class SilageEvaluation(BaseModel):
    ph_value: float
    ph_status: str
    flieg_score: int
    fermentation_quality: str
    core_temperature_c: float
    spoilage_risk: RiskLevel
    advisory_notes: str

class FarmerAdvisory(BaseModel):
    headline_en: str
    headline_mr: str
    headline_hi: str
    action_en: str
    action_mr: str
    action_hi: str
    daily_economic_impact_inr: float
    storage_recommendation: str
    retest_recommendation: str

class TestResultResponse(BaseModel):
    id: str
    sample_id: str
    batch_id: Optional[str] = None
    feed_type: FeedType
    created_at: str
    farmer_name: str
    location: str
    quality_status: QualityStatus
    quality_index: int = Field(..., description="FeedSure Quality Index 0-100")
    confidence_overall: int
    nutrition: NutritionalPrediction
    safety: SafetyScreening
    silage: Optional[SilageEvaluation] = None
    advisory: FarmerAdvisory
    qr_code_data: str
    is_synced: bool = True
    fqi_breakdown: Optional[Dict[str, float]] = None
    is_demo_data: bool = True
