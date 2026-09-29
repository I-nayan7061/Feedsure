import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useAuthRole } from '../context/AuthRoleContext';
import { useOfflineSync } from '../context/OfflineSyncContext';
import { TestRecord, StorageUnit } from '../types';
import { 
  FlaskConical, 
  Warehouse, 
  ArrowRight, 
  AlertTriangle, 
  Volume2, 
  Thermometer, 
  Droplets, 
  Gauge 
} from 'lucide-react';

interface FarmerHomeProps {
  onNavigate: (route: string, feedType?: any) => void;
  recentTest: TestRecord | null;
  storageUnits: StorageUnit[];
}

export const FarmerHome: React.FC<FarmerHomeProps> = ({ onNavigate, recentTest, storageUnits }) => {
  const { t, language, speakText } = useLanguage();
  const { userName, userLocation, farmDetails, role } = useAuthRole();
  const { pendingSyncRecords } = useOfflineSync();

  const activeSilagePit = storageUnits.find(u => u.type.includes('Silo')) || storageUnits[0];

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-card border border-canvas-border shadow-subtle">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-brand-light text-brand-dark">
              {t(`role_${role.toLowerCase()}`) || role}
            </span>
            <span className="text-xs text-content-secondary">•</span>
            <span className="text-xs text-content-secondary">{userLocation}</span>
          </div>
          <h1 className="text-2xl font-black text-content-primary mt-1">
            {t('greeting')}
          </h1>
          <p className="text-xs text-content-secondary">
            {t('dairy_unit')} • <strong>{farmDetails.herd_size} {t('lactating_cows')}</strong> ({t('daily_yield')}: {farmDetails.daily_yield_liters} L)
          </p>
        </div>

        {/* Quick Offline Alert if pending */}
        {pendingSyncRecords.length > 0 && (
          <div className="flex items-center gap-2 px-3 py-2 rounded-btn bg-status-warningBg border border-status-warning/30 text-status-warning text-xs font-semibold">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{pendingSyncRecords.length} {t('sync_status_pending')}</span>
          </div>
        )}
      </div>

      {/* Hero Testing Launch Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Main CTA */}
        <div 
          onClick={() => onNavigate('test')}
          className="md:col-span-2 relative overflow-hidden bg-gradient-to-br from-brand-primary via-brand-dark to-brand-secondary text-white p-6 rounded-card-lg shadow-elevated cursor-pointer group hover:scale-[1.01] transition-all"
        >
          <div className="relative z-10 space-y-3">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-white/20 text-white backdrop-blur-sm">
              {t('ai_multimodal_badge')}
            </span>
            <h2 className="text-2xl font-black tracking-tight">
              {t('btn_start_test')}
            </h2>
            <p className="text-xs text-white/80 max-w-md">
              {t('btn_start_desc')}
            </p>

            <div className="pt-2 flex flex-wrap gap-2">
              <button 
                onClick={(e) => { e.stopPropagation(); onNavigate('test', 'Cattle Feed Pellet'); }}
                className="flex items-center gap-2 px-4 py-2 rounded-btn bg-brand-accent text-brand-dark font-extrabold text-xs shadow-subtle hover:bg-lime-400 transition"
              >
                <FlaskConical className="w-4 h-4" />
                <span>{t('test_cattle_feed')}</span>
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); onNavigate('test', 'Maize Silage'); }}
                className="flex items-center gap-2 px-4 py-2 rounded-btn bg-white/20 text-white font-extrabold text-xs backdrop-blur-sm hover:bg-white/30 transition"
              >
                <Warehouse className="w-4 h-4" />
                <span>{t('test_silage_pit')}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Live Storage Watchdog Summary Card */}
        {activeSilagePit && (
          <div 
            onClick={() => onNavigate('storage')}
            className="bg-white p-5 rounded-card-lg border border-canvas-border shadow-subtle flex flex-col justify-between cursor-pointer hover:border-brand-primary/40 transition"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-content-secondary uppercase tracking-wider">
                  {t('pit_telemetry')}
                </span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  activeSilagePit.risk_level === 'Low' ? 'bg-status-goodBg text-status-good' : 'bg-status-warningBg text-status-warning'
                }`}>
                  {activeSilagePit.risk_level === 'Low' ? t('low_risk_badge') : t('medium_risk_badge')}
                </span>
              </div>
              <h3 className="font-bold text-sm text-content-primary mt-1">
                {activeSilagePit.name}
              </h3>
              <p className="text-[11px] text-content-secondary mt-0.5">
                {activeSilagePit.status}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 my-3 pt-3 border-t border-canvas-border">
              <div className="text-center">
                <div className="text-[10px] text-content-secondary flex items-center justify-center gap-1">
                  <Thermometer className="w-3 h-3 text-status-warning" /> {t('core_temp_short')}
                </div>
                <div className="text-sm font-black text-content-primary mt-0.5">{activeSilagePit.core_temp_c}°C</div>
              </div>
              <div className="text-center">
                <div className="text-[10px] text-content-secondary flex items-center justify-center gap-1">
                  <Droplets className="w-3 h-3 text-brand-primary" /> {t('table_moisture')}
                </div>
                <div className="text-sm font-black text-content-primary mt-0.5">{activeSilagePit.moisture_pct}%</div>
              </div>
              <div className="text-center">
                <div className="text-[10px] text-content-secondary flex items-center justify-center gap-1">
                  <Gauge className="w-3 h-3 text-brand-secondary" /> pH
                </div>
                <div className="text-sm font-black text-content-primary mt-0.5">{activeSilagePit.ph ?? 'N/A'}</div>
              </div>
            </div>

            <button className="text-xs text-brand-primary font-bold flex items-center justify-between w-full pt-1">
              <span>{t('view_storage_watchdog')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Role-Specific Operational Purview Card */}
      {role !== 'Farmer' && (
        <div className="bg-white p-4 rounded-card border-l-4 border-l-brand-primary border border-canvas-border shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">
                {role} Operational Purview
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-brand-light text-brand-dark">
                Live Console
              </span>
            </div>
            <p className="text-xs text-content-primary mt-1 font-medium">
              {role === 'Veterinarian' && "Active surveillance for mycotoxin toxicosis, subclinical ketosis, and protein deficiency across local herds."}
              {role === 'Cooperative' && "Village milk collection center aggregate feed monitoring, supplier penalty tracking, and milk yield correlation."}
              {role === 'Authority' && "Statutory compliance enforcement for BIS IS:2052 compound cattle feed standards and Food Safety (FSSAI) aflatoxin ceilings."}
              {role === 'Supplier' && "Batch quality passport generator, lot certificate authentication, and customer quality dispute resolution."}
              {role === 'Technician' && "IoT sensor hardware calibration (Moisture capacitance, pH glass probe, DS18B20 bunker temperature sensors)."}
              {role === 'Admin' && "Core algorithmic evaluation, PLSR model registry, and statutory threshold administration."}
            </p>
          </div>
          <button
            onClick={() => onNavigate(role === 'Admin' ? 'admin' : role === 'Cooperative' ? 'analytics' : role === 'Supplier' ? 'passport' : 'storage')}
            className="self-start sm:self-auto px-3 py-1.5 rounded-btn bg-brand-primary text-white text-xs font-bold hover:bg-brand-dark transition shrink-0"
          >
            Open {role} Console →
          </button>
        </div>
      )}

      {/* KPI Overview Grid with Prototype Demo Dataset Badge */}
      <div className="space-y-2">
        <div className="flex items-center justify-between px-1">
          <span className="text-xs font-bold text-content-primary">
            {t('kpi_summary_title') || 'Herd Nutrition & Quality Summary'}
          </span>
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
            Prototype Demo Dataset
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-white p-4 rounded-card border border-canvas-border shadow-subtle">
            <span className="text-[11px] font-medium text-content-secondary">{t('total_herd_tests')}</span>
            <div className="text-2xl font-black text-content-primary mt-1">1,248</div>
            <span className="text-[10px] text-status-good font-semibold">↑ 14%</span>
          </div>

          <div className="bg-white p-4 rounded-card border border-canvas-border shadow-subtle">
            <span className="text-[11px] font-medium text-content-secondary">{t('safe_good_quality')}</span>
            <div className="text-2xl font-black text-status-good mt-1">68.0%</div>
            <span className="text-[10px] text-content-secondary font-medium">848 {t('samples_unit')}</span>
          </div>

          <div className="bg-white p-4 rounded-card border border-canvas-border shadow-subtle">
            <span className="text-[11px] font-medium text-content-secondary">{t('moderate_caution')}</span>
            <div className="text-2xl font-black text-status-moderate mt-1">22.0%</div>
            <span className="text-[10px] text-content-secondary font-medium">274 {t('samples_unit')}</span>
          </div>

          <div className="bg-white p-4 rounded-card border border-canvas-border shadow-subtle">
            <span className="text-[11px] font-medium text-content-secondary">{t('high_risk_unsafe')}</span>
            <div className="text-2xl font-black text-status-unsafe mt-1">10.0%</div>
            <span className="text-[10px] text-status-unsafe font-bold">126 {t('samples_unit')}</span>
          </div>
        </div>
      </div>

      {/* Recent Test Hero Section */}
      {recentTest && (
        <div className="bg-white p-6 rounded-card border border-canvas-border shadow-subtle space-y-4">
          <div className="flex items-center justify-between border-b border-canvas-border pb-3">
            <div>
              <span className="text-xs font-bold text-brand-primary uppercase tracking-wide">
                {t('latest_evaluation')}
              </span>
              <h3 className="text-base font-bold text-content-primary">
                {recentTest.sample_id} — {recentTest.feed_type}
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                recentTest.quality_status === 'Good' 
                  ? 'bg-status-goodBg text-status-good' 
                  : recentTest.quality_status === 'Moderate' 
                  ? 'bg-status-moderateBg text-status-moderate' 
                  : 'bg-status-unsafeBg text-status-unsafe'
              }`}>
                {recentTest.quality_status === 'Good' ? t('good_quality_badge') : recentTest.quality_status === 'Moderate' ? t('moderate_quality_badge') : t('unsafe_quality_badge')} ({recentTest.quality_index}/100)
              </span>
              <button 
                onClick={() => onNavigate('history')}
                className="text-xs text-brand-primary font-bold hover:underline"
              >
                {t('view_history_link')}
              </button>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-2.5 rounded-btn bg-canvas-bg border border-canvas-border">
              <span className="text-content-secondary block">{t('crude_protein')}:</span>
              <span className="font-bold text-content-primary text-sm">
                {recentTest.nutrition.crude_protein_pct}%
              </span>
            </div>
            <div className="p-2.5 rounded-btn bg-canvas-bg border border-canvas-border">
              <span className="text-content-secondary block">{t('moisture')}:</span>
              <span className="font-bold text-content-primary text-sm">
                {recentTest.nutrition.moisture_pct}%
              </span>
            </div>
            <div className="p-2.5 rounded-btn bg-canvas-bg border border-canvas-border">
              <span className="text-content-secondary block">{t('fungal_mould')}:</span>
              <span className="font-bold text-content-primary text-sm">
                {recentTest.safety.mould_screening.includes('Absent') ? t('safety_mould_absent') : recentTest.safety.mould_screening}
              </span>
            </div>
            <div className="p-2.5 rounded-btn bg-canvas-bg border border-canvas-border">
              <span className="text-content-secondary block">{t('adulteration_sand')}:</span>
              <span className="font-bold text-content-primary text-sm">
                {recentTest.safety.foreign_matter.includes('Not Detected') || recentTest.safety.foreign_matter.includes('None') ? t('safety_foreign_matter_none') : recentTest.safety.foreign_matter}
              </span>
            </div>
          </div>

          {/* Vernacular Audio Advisory Banner */}
          <div className="p-4 rounded-card bg-brand-light/40 border border-brand-primary/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="font-bold text-xs text-brand-dark">
                {language === 'mr' ? recentTest.advisory.headline_mr : language === 'hi' ? recentTest.advisory.headline_hi : recentTest.advisory.headline_en}
              </div>
              <p className="text-[11px] text-content-primary">
                {language === 'mr' ? recentTest.advisory.action_mr : language === 'hi' ? recentTest.advisory.action_hi : recentTest.advisory.action_en}
              </p>
            </div>

            <button
              onClick={() => {
                const speech = language === 'mr' 
                  ? recentTest.advisory.action_mr 
                  : language === 'hi' 
                  ? recentTest.advisory.action_hi 
                  : recentTest.advisory.action_en;
                speakText(speech);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-brand-primary text-white hover:bg-brand-dark transition shrink-0 shadow-xs"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>{t('play_audio')}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
