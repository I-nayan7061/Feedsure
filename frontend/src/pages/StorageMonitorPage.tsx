import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { StorageUnit } from '../types';
import { api } from '../services/api';
import { 
  Warehouse, 
  CheckCircle2, 
  Sliders, 
  RefreshCw,
  TrendingUp,
  ShieldAlert
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

interface StorageMonitorPageProps {
  units: StorageUnit[];
  onRefresh: () => void;
}

export const StorageMonitorPage: React.FC<StorageMonitorPageProps> = ({ units, onRefresh }) => {
  const { t } = useLanguage();
  const [selectedUnit, setSelectedUnit] = useState<StorageUnit>(units[0]);

  // Simulation controls
  const [simTemp, setSimTemp] = useState<number>(selectedUnit?.core_temp_c ?? 26.8);
  const [simHum, setSimHum] = useState<number>(selectedUnit?.ambient_humidity_pct ?? 62);
  const [simMoist, setSimMoist] = useState<number>(selectedUnit?.moisture_pct ?? 67);
  const [simMessage, setSimMessage] = useState<string | null>(null);

  // 14-day historical trend demo data
  const trendData = [
    { day: 'Day 1', temp: 24.2, humidity: 58, risk: 15 },
    { day: 'Day 3', temp: 25.0, humidity: 60, risk: 20 },
    { day: 'Day 5', temp: 26.1, humidity: 62, risk: 22 },
    { day: 'Day 7', temp: 27.5, humidity: 66, risk: 35 },
    { day: 'Day 9', temp: 28.0, humidity: 70, risk: 48 },
    { day: 'Day 11', temp: 31.4, humidity: 74, risk: 65 },
    { day: 'Day 14', temp: simTemp, humidity: simHum, risk: simHum > 75 ? 85 : 45 },
  ];

  const handleApplySimulation = async () => {
    await api.simulateStorageClimate(selectedUnit.unit_id, simTemp, simHum, simMoist);
    setSimMessage(t('sim_updated_msg'));
    setTimeout(() => setSimMessage(null), 4000);
    onRefresh();
  };

  const getRiskBadge = (risk: string) => {
    if (risk === 'Low') {
      return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-status-goodBg text-status-good">{t('low_risk_badge')}</span>;
    }
    if (risk === 'Medium') {
      return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-status-moderateBg text-status-moderate">{t('medium_risk_badge')}</span>;
    }
    return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-status-unsafeBg text-status-unsafe animate-pulse">{t('high_alert_badge')}</span>;
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-card border border-canvas-border shadow-subtle">
        <div>
          <h1 className="text-xl font-extrabold text-content-primary">
            {t('storage_page_title')}
          </h1>
          <p className="text-xs text-content-secondary">
            {t('storage_page_sub')}
          </p>
        </div>
        <div className="text-xs font-bold text-brand-primary flex items-center gap-1.5">
          <Warehouse className="w-4 h-4" />
          <span>{units.length} {t('units_active_badge')}</span>
        </div>
      </div>

      {/* Storage Units Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {units.map((unit) => {
          const isSelected = selectedUnit?.unit_id === unit.unit_id;
          return (
            <div
              key={unit.unit_id}
              onClick={() => {
                setSelectedUnit(unit);
                setSimTemp(unit.core_temp_c);
                setSimHum(unit.ambient_humidity_pct);
                setSimMoist(unit.moisture_pct);
              }}
              className={`p-5 rounded-card border cursor-pointer transition-all flex flex-col justify-between ${
                isSelected
                  ? 'border-brand-primary bg-brand-light/30 shadow-subtle ring-2 ring-brand-primary/20'
                  : 'border-canvas-border bg-white hover:border-brand-primary/40'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-content-secondary">
                    {unit.type}
                  </span>
                  {getRiskBadge(unit.risk_level)}
                </div>
                <h3 className="font-bold text-sm text-content-primary mt-1">{unit.name}</h3>
                <p className="text-[11px] text-content-secondary mt-0.5">{unit.status}</p>
              </div>

              <div className="grid grid-cols-3 gap-2 my-3 pt-3 border-t border-canvas-border text-center">
                <div>
                  <span className="text-[10px] text-content-secondary block">{t('core_temp_short')}</span>
                  <span className="text-base font-black text-content-primary">{unit.core_temp_c}°C</span>
                </div>
                <div>
                  <span className="text-[10px] text-content-secondary block">{t('ambient_hum_label')}</span>
                  <span className="text-base font-black text-content-primary">{unit.ambient_humidity_pct}%</span>
                </div>
                <div>
                  <span className="text-[10px] text-content-secondary block">{t('table_moisture')}</span>
                  <span className="text-base font-black text-content-primary">{unit.moisture_pct}%</span>
                </div>
              </div>

              <div className="text-[10px] text-content-secondary flex justify-between">
                <span>{t('pit_fill_label')}: {unit.current_fill_pct}%</span>
                <span>{unit.last_monitored}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Detail Section: Simulation Panel & Risk Trend Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Interactive Climate Simulator */}
        <div className="bg-white p-5 rounded-card border border-canvas-border shadow-subtle space-y-4">
          <div className="flex items-center justify-between border-b border-canvas-border pb-3">
            <div className="flex items-center gap-2">
              <Sliders className="w-5 h-5 text-brand-primary" />
              <div>
                <h3 className="font-bold text-sm text-content-primary">
                  {t('climate_sim_title')}
                </h3>
                <p className="text-[11px] text-content-secondary">
                  {t('climate_sim_sub')}
                </p>
              </div>
            </div>
            <span className="text-xs font-mono font-bold text-content-primary">{selectedUnit?.unit_id}</span>
          </div>

          {simMessage && (
            <div className="p-2.5 rounded-btn bg-status-goodBg border border-status-good/30 text-status-good text-xs font-bold flex items-center gap-1.5 animate-fade-in">
              <CheckCircle2 className="w-4 h-4" />
              <span>{simMessage}</span>
            </div>
          )}

          <div className="space-y-4 text-xs">
            <div>
              <div className="flex justify-between font-bold text-content-primary mb-1">
                <span>{t('core_temp_label')} (°C)</span>
                <span className="text-brand-primary font-mono">{simTemp}°C</span>
              </div>
              <input
                type="range"
                min="20"
                max="45"
                step="0.5"
                value={simTemp}
                onChange={(e) => setSimTemp(parseFloat(e.target.value))}
                className="w-full accent-brand-primary cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-content-secondary">
                <span>20°C ({t('dry_label')})</span>
                <span className="text-status-good">{t('stable_temp_label')}</span>
                <span className="text-status-unsafe font-bold">{t('heating_temp_label')}</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between font-bold text-content-primary mb-1">
                <span>{t('ambient_hum_label')} (%)</span>
                <span className="text-brand-primary font-mono">{simHum}%</span>
              </div>
              <input
                type="range"
                min="40"
                max="95"
                step="1"
                value={simHum}
                onChange={(e) => setSimHum(parseFloat(e.target.value))}
                className="w-full accent-brand-primary cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-content-secondary">
                <span>40% ({t('dry_label')})</span>
                <span className="text-status-good">{t('safe_hum_label')}</span>
                <span className="text-status-warning font-bold">{t('fungal_risk_label')}</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between font-bold text-content-primary mb-1">
                <span>{t('moisture_content_label')} (%)</span>
                <span className="text-brand-primary font-mono">{simMoist}%</span>
              </div>
              <input
                type="range"
                min="55"
                max="85"
                step="0.5"
                value={simMoist}
                onChange={(e) => setSimMoist(parseFloat(e.target.value))}
                className="w-full accent-brand-primary cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-content-secondary">
                <span>55%</span>
                <span className="text-status-good">{t('optimal_silage_label')}</span>
                <span className="text-status-unsafe font-bold">{t('watery_rot_label')}</span>
              </div>
            </div>

            <button
              onClick={handleApplySimulation}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-btn bg-brand-primary text-white font-bold hover:bg-brand-dark transition shadow-subtle"
            >
              <RefreshCw className="w-4 h-4" />
              <span>{t('apply_sim_btn')}</span>
            </button>
          </div>
        </div>

        {/* 14-Day Spoilage Risk Curve */}
        <div className="bg-white p-5 rounded-card border border-canvas-border shadow-subtle space-y-4">
          <div>
            <h3 className="font-bold text-sm text-content-primary flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-brand-primary" />
              {t('spoilage_curve_title')}
            </h3>
            <p className="text-[11px] text-content-secondary">
              {t('spoilage_curve_sub')}
            </p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="temp" 
                  stroke="#EA580C" 
                  name={t('chart_temperature')} 
                  strokeWidth={2}
                  dot={{ r: 3 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="risk" 
                  stroke="#DC2626" 
                  name={t('chart_risk_index')} 
                  strokeWidth={2}
                  strokeDasharray="4 4"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="p-3 rounded-btn bg-brand-light/50 border border-brand-primary/20 text-xs text-brand-dark flex items-start gap-2">
            <ShieldAlert className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
            <span>
              {t('predictive_insight')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
