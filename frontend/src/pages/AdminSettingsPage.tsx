import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useOfflineSync } from '../context/OfflineSyncContext';
import { 
  Cpu, 
  ShieldCheck, 
  Database, 
  RefreshCw, 
  CheckCircle2,
  Activity,
  Radio
} from 'lucide-react';

export const AdminSettingsPage: React.FC = () => {
  const { t } = useLanguage();
  const { isOnline, pendingSyncRecords, syncNow, isSyncing, lastSyncedAt } = useOfflineSync();

  const [minProteinThreshold, setMinProteinThreshold] = useState<number>(20.0);
  const [maxMoistureThreshold, setMaxMoistureThreshold] = useState<number>(11.0);
  const [aflatoxinStatutoryLimit, setAflatoxinStatutoryLimit] = useState<number>(20.0);
  const [isSaved, setIsSaved] = useState<boolean>(false);

  const handleSaveThresholds = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Page Title */}
      <div className="bg-white p-5 rounded-card border border-canvas-border shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold text-content-primary">
            {t('admin_title')}
          </h1>
          <p className="text-xs text-content-secondary">
            {t('admin_sub')}
          </p>
        </div>
        <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-slate-100 text-content-primary border border-slate-200">
          FeedSure Core v1.4.2
        </span>
      </div>

      {isSaved && (
        <div className="p-3 rounded-card bg-status-goodBg border border-status-good/30 text-status-good text-xs font-bold flex items-center gap-2 animate-fade-in">
          <CheckCircle2 className="w-4 h-4" />
          <span>{t('thresholds_saved_toast')}</span>
        </div>
      )}

      {/* Grid: Models & Thresholds */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Model Registry */}
        <div className="bg-white p-5 rounded-card border border-canvas-border shadow-subtle space-y-4">
          <div className="flex items-center gap-2 border-b border-canvas-border pb-3">
            <Cpu className="w-5 h-5 text-brand-primary" />
            <div>
              <h3 className="font-bold text-sm text-content-primary">{t('active_model_registry')}</h3>
              <p className="text-[11px] text-content-secondary">{t('deployed_models_sub')}</p>
            </div>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-btn bg-canvas-bg border border-canvas-border flex justify-between items-center">
              <div>
                <span className="font-bold text-content-primary block">{t('model_cv_vision')}</span>
                <span className="text-content-secondary text-[11px]">Visual Texture & Fungal Colony Screening</span>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-brand-light text-brand-dark">
                {t('model_active_onnx')}
              </span>
            </div>

            <div className="p-3 rounded-btn bg-canvas-bg border border-canvas-border flex justify-between items-center">
              <div>
                <span className="font-bold text-content-primary block">{t('model_nir')}</span>
                <span className="text-content-secondary text-[11px]">Proposed: PLSR / Ridge • Current: Rule Baselines</span>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-brand-light text-brand-dark">
                {t('model_active_nir')}
              </span>
            </div>

            <div className="p-3 rounded-btn bg-canvas-bg border border-canvas-border flex justify-between items-center">
              <div>
                <span className="font-bold text-content-primary block">{t('model_silage_matrix')}</span>
                <span className="text-content-secondary text-[11px]">Deterministic Flieg Fermentation Standard (1952)</span>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-status-goodBg text-status-good">
                {t('model_calibrated')}
              </span>
            </div>
          </div>
        </div>

        {/* Regulatory Thresholds */}
        <div className="bg-white p-5 rounded-card border border-canvas-border shadow-subtle space-y-4">
          <div className="flex items-center gap-2 border-b border-canvas-border pb-3">
            <ShieldCheck className="w-5 h-5 text-brand-primary" />
            <div>
              <h3 className="font-bold text-sm text-content-primary">{t('statutory_thresholds')}</h3>
              <p className="text-[11px] text-content-secondary">{t('standards_config_sub')}</p>
            </div>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="font-semibold text-content-primary block mb-1">
                {t('min_protein_label')}
              </label>
              <input
                type="number"
                value={minProteinThreshold}
                onChange={(e) => setMinProteinThreshold(parseFloat(e.target.value))}
                className="w-full p-2 rounded-btn border border-canvas-border text-xs font-mono font-bold"
              />
              <span className="text-[10px] text-content-secondary">{t('standard_protein_hint')}</span>
            </div>

            <div>
              <label className="font-semibold text-content-primary block mb-1">
                {t('max_moisture_label')}
              </label>
              <input
                type="number"
                value={maxMoistureThreshold}
                onChange={(e) => setMaxMoistureThreshold(parseFloat(e.target.value))}
                className="w-full p-2 rounded-btn border border-canvas-border text-xs font-mono font-bold"
              />
              <span className="text-[10px] text-content-secondary">{t('standard_moisture_hint')}</span>
            </div>

            <div>
              <label className="font-semibold text-content-primary block mb-1">
                {t('aflatoxin_ceiling_label')}
              </label>
              <input
                type="number"
                value={aflatoxinStatutoryLimit}
                onChange={(e) => setAflatoxinStatutoryLimit(parseFloat(e.target.value))}
                className="w-full p-2 rounded-btn border border-canvas-border text-xs font-mono font-bold"
              />
              <span className="text-[10px] text-content-secondary">{t('standard_aflatoxin_hint')}</span>
            </div>

            <button
              onClick={handleSaveThresholds}
              className="w-full py-2 rounded-btn bg-brand-primary text-white font-bold hover:bg-brand-dark transition text-xs"
            >
              {t('save_thresholds_btn')}
            </button>
          </div>
        </div>
      </div>

      {/* Model Evaluation & Empirical Benchmarks (SIH PS 26111) */}
      <div className="bg-white p-5 rounded-card border border-canvas-border shadow-subtle space-y-4">
        <div className="flex items-center justify-between border-b border-canvas-border pb-3">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-brand-primary" />
            <div>
              <h3 className="font-bold text-sm text-content-primary">
                {t('model_benchmark_title') || 'Model Evaluation & Empirical Benchmarks'}
              </h3>
              <p className="text-[11px] text-content-secondary">
                {t('model_benchmark_sub') || 'Offline validation metrics against standard laboratory references (ICAR / BIS / DLG)'}
              </p>
            </div>
          </div>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-brand-light text-brand-dark">
            Empirical Validation
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-canvas-border text-content-secondary">
                <th className="py-2 px-3 font-semibold">{t('table_pipeline_component') || 'Pipeline Component'}</th>
                <th className="py-2 px-3 font-semibold">{t('table_algorithm') || 'Architecture / Baseline'}</th>
                <th className="py-2 px-3 font-semibold">{t('table_metrics') || 'Key Metrics'}</th>
                <th className="py-2 px-3 font-semibold">{t('table_dataset_basis') || 'Dataset Reference Basis'}</th>
                <th className="py-2 px-3 font-semibold text-right">{t('table_status') || 'Validation Status'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-canvas-border">
              <tr className="hover:bg-canvas-bg/50">
                <td className="py-2.5 px-3 font-bold text-content-primary">NIR Protein & Moisture Prediction</td>
                <td className="py-2.5 px-3 text-content-secondary">PLSR + Ridge Ensemble (Proposed Architecture)</td>
                <td className="py-2.5 px-3 font-mono text-amber-700 font-bold">Benchmark Pending Validation (Target: MAE &lt; 0.8%)</td>
                <td className="py-2.5 px-3 text-content-secondary">Requires 500+ Scans with Wet-Lab Kjeldahl/Oven Parity</td>
                <td className="py-2.5 px-3 text-right">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800">Pending Dataset</span>
                </td>
              </tr>
              <tr className="hover:bg-canvas-bg/50">
                <td className="py-2.5 px-3 font-bold text-content-primary">Urea Adulteration Spot Classifier</td>
                <td className="py-2.5 px-3 text-content-secondary">Colorimetric Delta (DMAB / Urease Strip)</td>
                <td className="py-2.5 px-3 font-mono text-amber-700 font-bold">Screening Indication (Benchmark Pending Lab Validation)</td>
                <td className="py-2.5 px-3 text-content-secondary">Standard Color Reaction Matrix (Titration Verified)</td>
                <td className="py-2.5 px-3 text-right">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800">Prototype Screening</span>
                </td>
              </tr>
              <tr className="hover:bg-canvas-bg/50">
                <td className="py-2.5 px-3 font-bold text-content-primary">Silage Quality Scoring (Flieg)</td>
                <td className="py-2.5 px-3 text-content-secondary">Deterministic Flieg Equation (pH &amp; Dry Matter)</td>
                <td className="py-2.5 px-3 font-mono text-brand-primary font-bold">100% Deterministic Parity (Mathematical Flieg Formula)</td>
                <td className="py-2.5 px-3 text-content-secondary">DLG &amp; German Silage Standard (Flieg, 1952)</td>
                <td className="py-2.5 px-3 text-right">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-status-goodBg text-status-good">Verified Algorithm</span>
                </td>
              </tr>
              <tr className="hover:bg-canvas-bg/50">
                <td className="py-2.5 px-3 font-bold text-content-primary">FeedSure Quality Index (FQI)</td>
                <td className="py-2.5 px-3 text-content-secondary">0.35·S_N + 0.35·S_S + 0.15·S_M + 0.15·S_F</td>
                <td className="py-2.5 px-3 font-mono text-brand-primary font-bold">Prototype Composite Quality Index (Deterministic)</td>
                <td className="py-2.5 px-3 text-content-secondary">Multi-Attribute Utility Heuristic (Illustrative Weights)</td>
                <td className="py-2.5 px-3 text-right">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-status-goodBg text-status-good">Prototype Index</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Hardware-Ready ESP32 & BLE Telemetry Specification */}
      <div className="bg-white p-5 rounded-card border border-canvas-border shadow-subtle space-y-4">
        <div className="flex items-center justify-between border-b border-canvas-border pb-3">
          <div className="flex items-center gap-2">
            <Radio className="w-5 h-5 text-brand-primary" />
            <div>
              <h3 className="font-bold text-sm text-content-primary">
                {t('hardware_spec_title') || 'Microcontroller Hardware Telemetry Interface (ESP32 / BLE)'}
              </h3>
              <p className="text-[11px] text-content-secondary">
                {t('hardware_spec_sub') || 'Direct sensor telemetry ingestion endpoint and BLE GATT service schema'}
              </p>
            </div>
          </div>
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
            BLE Service: 0x181A
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-3 rounded-card bg-slate-900 text-slate-100 font-mono space-y-2">
            <div className="flex items-center justify-between text-slate-400 text-[11px] border-b border-slate-800 pb-1">
              <span>Telemetry Ingestion Payload</span>
              <span className="text-brand-accent">POST /api/storage/climate/simulate</span>
            </div>
            <pre className="text-[11px] leading-relaxed text-emerald-400 overflow-x-auto">
{`{
  "device_id": "ESP32-FEED-BUNKER-01",
  "temperature_c": 27.5,
  "ambient_humidity_pct": 64.0,
  "moisture_pct": 68.2,
  "ph_probe_mv": 178.4,
  "calculated_ph": 4.12,
  "battery_v": 3.82,
  "timestamp": "2026-09-29T05:30:00Z"
}`}
            </pre>
          </div>

          <div className="space-y-2">
            <div className="p-3 rounded-card bg-canvas-bg border border-canvas-border">
              <span className="font-bold text-content-primary block mb-1">Supported Physical Probes:</span>
              <ul className="list-disc list-inside space-y-1 text-content-secondary text-[11px]">
                <li><strong>Capacitive Moisture Sensor v1.2 / Soil Moisture Probe</strong>: 0 - 100% DM</li>
                <li><strong>Industrial Glass Electrode pH Sensor (BNC)</strong>: pH 0.0 - 14.0</li>
                <li><strong>DS18B20 Waterproof Digital Temperature Probe</strong>: -55°C to +125°C</li>
                <li><strong>DHT22 / SHT31 Ambient Temperature & Humidity</strong>: 0 - 100% RH</li>
              </ul>
            </div>
            <div className="p-3 rounded-card bg-brand-light/50 border border-brand-primary/20 text-[11px] text-brand-dark">
              <strong>Offline Sync Ready:</strong> ESP32 transmits sensor packets via BLE advertisements or local Wi-Fi HTTP. When connection drops, packets buffer to flash memory and burst-sync upon reconnection.
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white p-5 rounded-card border border-canvas-border shadow-subtle space-y-4">
        <div className="flex items-center justify-between border-b border-canvas-border pb-3">
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-brand-primary" />
            <div>
              <h3 className="font-bold text-sm text-content-primary">{t('offline_storage_title')}</h3>
              <p className="text-[11px] text-content-secondary">{t('offline_engine_sub')}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
              isOnline ? 'bg-status-goodBg text-status-good' : 'bg-status-warningBg text-status-warning'
            }`}>
              {isOnline ? t('online_badge') : t('offline_badge')}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-card bg-canvas-bg border border-canvas-border">
            <span className="text-content-secondary block">{t('pending_queue_label')}</span>
            <span className="text-xl font-black text-content-primary mt-1 block">
              {pendingSyncRecords.length}
            </span>
          </div>
          <div className="p-3 rounded-card bg-canvas-bg border border-canvas-border">
            <span className="text-content-secondary block">{t('local_db_engine')}</span>
            <span className="text-sm font-bold text-brand-primary mt-1 block">
              IndexedDB (idb v8.0)
            </span>
          </div>
          <div className="p-3 rounded-card bg-canvas-bg border border-canvas-border">
            <span className="text-content-secondary block">{t('last_cloud_sync')}</span>
            <span className="text-sm font-bold text-content-primary mt-1 block">
              {lastSyncedAt}
            </span>
          </div>
        </div>

        <button
          onClick={syncNow}
          disabled={isSyncing}
          className="flex items-center justify-center gap-2 px-4 py-2 rounded-btn bg-brand-light text-brand-dark font-bold hover:bg-brand-primary hover:text-white transition text-xs border border-brand-primary/20"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
          <span>{t('force_sync_btn')}</span>
        </button>
      </div>
    </div>
  );
};
