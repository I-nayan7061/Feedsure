export type QualityStatus = 'Good' | 'Moderate' | 'Poor' | 'Unsafe';
export type RiskLevel = 'Low' | 'Medium' | 'High' | 'Unsafe';

export type FeedType = 
  | 'Cattle Feed Pellet'
  | 'Feed Mash'
  | 'Maize Silage'
  | 'Jowar/Sorghum Silage'
  | 'Mineral Mixture'
  | 'Dry Fodder';

export type UserRole = 
  | 'Farmer'
  | 'Supplier'
  | 'Veterinarian'
  | 'Cooperative'
  | 'Authority'
  | 'Technician'
  | 'Admin';

export type LanguageCode = 'en' | 'mr' | 'hi';

export interface SensorInput {
  moisture_pct?: number;
  ph?: number;
  temperature_c?: number;
  ambient_humidity_pct?: number;
  storage_duration_days?: number;
}

export interface NutritionalPrediction {
  crude_protein_pct: number;
  crude_protein_label: string;
  moisture_pct: number;
  moisture_label: string;
  crude_fiber_pct: number;
  crude_fiber_label: string;
  energy_tdn_pct: number;
  energy_label: string;
  confidence_pct: number;
}

export interface SafetyScreening {
  mould_screening: RiskLevel;
  mould_details: string;
  foreign_matter: string;
  urea_adulteration: string;
  sand_silica: string;
  aflatoxin_screening_risk: RiskLevel;
  aflatoxin_ppb_estimate?: number;
  laboratory_confirmation_recommended: boolean;
  statutory_warning?: string;
}

export interface SilageEvaluation {
  ph_value: number;
  ph_status: string;
  flieg_score: number;
  fermentation_quality: string;
  core_temperature_c: number;
  spoilage_risk: RiskLevel;
  advisory_notes: string;
}

export interface FarmerAdvisory {
  headline_en: string;
  headline_mr: string;
  headline_hi: string;
  action_en: string;
  action_mr: string;
  action_hi: string;
  daily_economic_impact_inr: number;
  storage_recommendation: string;
  retest_recommendation: string;
}

export interface TestRecord {
  id: string;
  sample_id: string;
  batch_id?: string;
  feed_type: FeedType;
  created_at: string;
  farmer_name: string;
  location: string;
  quality_status: QualityStatus;
  quality_index: number; // 0 - 100
  confidence_overall: number;
  nutrition: NutritionalPrediction;
  safety: SafetyScreening;
  silage?: SilageEvaluation;
  advisory: FarmerAdvisory;
  qr_code_data: string;
  is_synced: boolean;
  image_url?: string;
  fqi_breakdown?: {
    sn_weighted_score: number;
    ss_weighted_score: number;
    sm_weighted_score: number;
    sf_weighted_score: number;
    composite_fqi: number;
  };
  is_demo_data?: boolean;
}

export interface BatchRecord {
  batch_id: string;
  manufacturer: string;
  feed_type: string;
  mfg_date: string;
  expiry_date: string;
  lot_size_bags: number;
  certified_crude_protein: number;
  certified_moisture: number;
  status: string;
  qr_link: string;
  associated_tests?: TestRecord[];
}

export interface StorageUnit {
  unit_id: string;
  name: string;
  type: string;
  capacity_tonnes: number;
  current_fill_pct: number;
  core_temp_c: number;
  ambient_humidity_pct: number;
  moisture_pct: number;
  ph?: number;
  risk_level: RiskLevel;
  status: string;
  last_monitored: string;
}

export interface AnalyticsSummary {
  total_tests: number;
  quality_distribution: {
    Good: number;
    Moderate: number;
    Poor: number;
    Unsafe: number;
  };
  quality_percentages: {
    good_pct: number;
    moderate_pct: number;
    poor_or_unsafe_pct: number;
  };
  critical_alerts: {
    high_aflatoxin_cases: number;
    adulteration_cases: number;
  };
  regional_clusters: Array<{
    district: string;
    tests: number;
    pass_rate_pct: number;
    risk: string;
  }>;
}
