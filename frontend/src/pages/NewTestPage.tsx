import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useAuthRole } from '../context/AuthRoleContext';
import { useOfflineSync } from '../context/OfflineSyncContext';
import { api } from '../services/api';
import { FeedType, TestRecord } from '../types';
import { 
  Camera, 
  Upload,
  Cpu, 
  CheckCircle2, 
  AlertTriangle, 
  Volume2, 
  Save, 
  ArrowRight, 
  ArrowLeft, 
  RefreshCw,
  Wheat,
  Sprout,
  Sparkles,
  Info,
  Printer,
  Sparkle
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

interface NewTestPageProps {
  initialFeedType?: FeedType;
  onTestComplete: (test: TestRecord) => void;
  onNavigate: (route: string) => void;
}

export const NewTestPage: React.FC<NewTestPageProps> = ({ initialFeedType, onTestComplete, onNavigate }) => {
  const { t, language, speakText } = useLanguage();
  const { userName, userLocation } = useAuthRole();
  const { addLocalTest } = useOfflineSync();

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [feedType, setFeedType] = useState<FeedType>(initialFeedType || 'Maize Silage');
  const [sampleBatchId, setSampleBatchId] = useState<string>('BAT-MH-2026-088');

  // Custom Image Upload / Preset State
  const [customImage, setCustomImage] = useState<string | null>(null);
  const [activePhotoPreset, setActivePhotoPreset] = useState<string>('lactic');

  // Interactive Sensor Simulation inputs
  const [moisturePct, setMoisturePct] = useState<number>(68.0);
  const [phValue, setPhValue] = useState<number>(4.1);
  const [coreTempC, setCoreTempC] = useState<number>(27.0);
  const [ambientHumidity, setAmbientHumidity] = useState<number>(64.0);
  const [chemicalStripDetected, setChemicalStripDetected] = useState<string>('normal');

  // Inference state
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisStep, setAnalysisStep] = useState<number>(0);
  const [completedResult, setCompletedResult] = useState<TestRecord | null>(null);

  useEffect(() => {
    if (initialFeedType) {
      setFeedType(initialFeedType);
      if (initialFeedType.includes('Silage')) {
        setMoisturePct(68.0);
        setPhValue(4.1);
      } else {
        setMoisturePct(10.5);
      }
    }
  }, [initialFeedType]);

  const isSilage = feedType.includes('Silage');

  const feedOptions: Array<{ type: FeedType; label: string; icon: any; desc: string }> = [
    { type: 'Cattle Feed Pellet', label: t('feed_pellet_title'), icon: Wheat, desc: t('feed_pellet_desc') },
    { type: 'Maize Silage', label: t('feed_silage_title'), icon: Sprout, desc: t('feed_silage_desc') },
    { type: 'Jowar/Sorghum Silage', label: t('feed_jowar_title'), icon: Sprout, desc: t('feed_jowar_desc') },
    { type: 'Feed Mash', label: t('feed_mash_title'), icon: Wheat, desc: t('feed_mash_desc') },
    { type: 'Mineral Mixture', label: t('feed_mineral_title'), icon: Sparkles, desc: t('feed_mineral_desc') },
    { type: 'Dry Fodder', label: t('feed_fodder_title'), icon: Wheat, desc: t('feed_fodder_desc') },
  ];

  // Quick Testing Scenarios for demo
  const applyScenarioPreset = (scenario: 'healthy_silage' | 'spoiled_silage' | 'healthy_pellet' | 'adulterated_mash') => {
    if (scenario === 'healthy_silage') {
      setFeedType('Maize Silage');
      setMoisturePct(67.5);
      setPhValue(4.0);
      setCoreTempC(26.0);
      setAmbientHumidity(62.0);
      setChemicalStripDetected('normal');
      setActivePhotoPreset('lactic');
    } else if (scenario === 'spoiled_silage') {
      setFeedType('Maize Silage');
      setMoisturePct(72.5);
      setPhValue(5.8);
      setCoreTempC(39.5);
      setAmbientHumidity(82.0);
      setChemicalStripDetected('normal');
      setActivePhotoPreset('mouldy');
    } else if (scenario === 'healthy_pellet') {
      setFeedType('Cattle Feed Pellet');
      setMoisturePct(10.2);
      setCoreTempC(24.0);
      setAmbientHumidity(55.0);
      setChemicalStripDetected('normal');
      setActivePhotoPreset('pellet');
    } else {
      setFeedType('Feed Mash');
      setMoisturePct(14.8);
      setCoreTempC(29.0);
      setAmbientHumidity(79.0);
      setChemicalStripDetected('urea');
      setActivePhotoPreset('pellet');
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setCustomImage(event.target?.result as string);
        setActivePhotoPreset('custom');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleStartAnalysis = async () => {
    setIsAnalyzing(true);
    setAnalysisStep(1);

    setTimeout(() => setAnalysisStep(2), 500);
    setTimeout(() => setAnalysisStep(3), 1000);
    setTimeout(() => setAnalysisStep(4), 1500);

    const payload = {
      feed_type: feedType,
      batch_id: sampleBatchId,
      farmer_name: userName,
      location: userLocation,
      sensor_data: {
        moisture_pct: moisturePct,
        ph: isSilage ? phValue : undefined,
        temperature_c: coreTempC,
        ambient_humidity_pct: ambientHumidity
      },
      visual_data: {
        spot_strip_color_hex: chemicalStripDetected === 'urea' ? '#FF0055' : undefined
      }
    };

    setTimeout(async () => {
      const result = await api.analyzeSample(payload);
      setCompletedResult(result);
      addLocalTest(result);
      onTestComplete(result);
      setIsAnalyzing(false);
      setCurrentStep(5);
    }, 2000);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Good':
        return <span className="px-3 py-1 rounded-full text-xs font-bold bg-status-goodBg text-status-good border border-status-good/30">{t('good_quality_badge')}</span>;
      case 'Moderate':
        return <span className="px-3 py-1 rounded-full text-xs font-bold bg-status-moderateBg text-status-moderate border border-status-moderate/30">{t('moderate_quality_badge')}</span>;
      case 'Poor':
        return <span className="px-3 py-1 rounded-full text-xs font-bold bg-status-warningBg text-status-warning border border-status-warning/30">{t('poor_quality_badge')}</span>;
      default:
        return <span className="px-3 py-1 rounded-full text-xs font-bold bg-status-unsafeBg text-status-unsafe border border-status-unsafe/30">{t('unsafe_quality_badge')}</span>;
    }
  };

  const stepLabels = [
    t('step_sample'), 
    t('step_capture'), 
    t('step_sensors'), 
    t('step_analyze'), 
    t('step_result')
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header Stepper Navigation */}
      <div className="bg-white p-4 sm:p-5 rounded-card border border-canvas-border shadow-subtle">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h1 className="text-xl font-extrabold text-content-primary">
              {t('test_stepper_title')}
            </h1>
            <p className="text-xs text-content-secondary">
              {t('test_stepper_sub')}
            </p>
          </div>
          <span className="self-start sm:self-auto text-xs font-bold px-2.5 py-1 rounded-full bg-brand-light text-brand-dark">
            {t('step_indicator')} {currentStep} {t('of_step')} 5
          </span>
        </div>

        {/* Stepper Dots */}
        <div className="grid grid-cols-5 gap-1.5 sm:gap-2 mt-4">
          {stepLabels.map((s, idx) => {
            const stepNum = idx + 1;
            const isDone = currentStep > stepNum;
            const isCurrent = currentStep === stepNum;
            return (
              <div key={idx} className="flex flex-col items-center">
                <div className={`w-full h-1.5 rounded-full transition-all ${
                  isDone ? 'bg-brand-primary' : isCurrent ? 'bg-brand-accent' : 'bg-slate-200'
                }`} />
                <span className={`text-[10px] sm:text-xs font-semibold mt-1 text-center truncate w-full ${
                  isCurrent ? 'text-brand-primary font-bold' : 'text-content-secondary'
                }`}>
                  {s}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* STEP 1: SAMPLE SELECTION */}
      {currentStep === 1 && (
        <div className="bg-white p-5 sm:p-6 rounded-card border border-canvas-border shadow-subtle space-y-5 animate-fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-content-primary">
                {t('step1_title')}
              </h2>
              <p className="text-xs text-content-secondary">
                {t('step1_sub')}
              </p>
            </div>

            {/* Quick Demo Scenario Switcher */}
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => applyScenarioPreset('healthy_silage')}
                className="text-[10px] font-bold px-2 py-1 rounded bg-green-100 text-green-800 hover:bg-green-200 transition"
              >
                {t('preset_good_silage')}
              </button>
              <button
                type="button"
                onClick={() => applyScenarioPreset('spoiled_silage')}
                className="text-[10px] font-bold px-2 py-1 rounded bg-orange-100 text-orange-800 hover:bg-orange-200 transition"
              >
                {t('preset_spoilage')}
              </button>
              <button
                type="button"
                onClick={() => applyScenarioPreset('adulterated_mash')}
                className="text-[10px] font-bold px-2 py-1 rounded bg-red-100 text-red-800 hover:bg-red-200 transition"
              >
                {t('preset_adulteration')}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {feedOptions.map((opt) => {
              const Icon = opt.icon;
              const isSelected = feedType === opt.type;
              return (
                <div
                  key={opt.type}
                  onClick={() => {
                    setFeedType(opt.type);
                    if (opt.type.includes('Silage')) {
                      setMoisturePct(68.0);
                      setPhValue(4.1);
                    } else {
                      setMoisturePct(10.5);
                    }
                  }}
                  className={`p-4 rounded-card border cursor-pointer transition-all flex flex-col justify-between ${
                    isSelected
                      ? 'border-brand-primary bg-brand-light/40 ring-2 ring-brand-primary/20'
                      : 'border-canvas-border hover:border-brand-primary/40 hover:bg-canvas-bg'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className={`p-2 rounded-btn ${isSelected ? 'bg-brand-primary text-white' : 'bg-slate-100 text-brand-primary'}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    {isSelected && <CheckCircle2 className="w-5 h-5 text-brand-primary" />}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-content-primary">{opt.label}</h3>
                    <p className="text-[11px] text-content-secondary mt-1">{opt.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-4 border-t border-canvas-border flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-xs text-content-secondary flex items-center gap-2 w-full sm:w-auto">
              <span>{t('batch_id_label')}:</span>
              <input
                type="text"
                value={sampleBatchId}
                onChange={(e) => setSampleBatchId(e.target.value)}
                className="font-mono font-bold text-content-primary px-2 py-1 rounded border border-canvas-border text-xs outline-none focus:border-brand-primary"
              />
            </div>
            <button
              onClick={() => setCurrentStep(2)}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 rounded-btn bg-brand-primary text-white font-bold hover:bg-brand-dark transition shadow-subtle"
            >
              <span>{t('btn_next_capture')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: CAMERA CAPTURE & SPOT TEST */}
      {currentStep === 2 && (
        <div className="bg-white p-5 sm:p-6 rounded-card border border-canvas-border shadow-subtle space-y-5 animate-fade-in">
          <div>
            <h2 className="text-base font-bold text-content-primary">
              {t('step2_title')}
            </h2>
            <p className="text-xs text-content-secondary">
              {t('step2_sub')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Camera Viewfinder & Image Picker */}
            <div className="space-y-3">
              <div className="relative aspect-4/3 rounded-card bg-slate-900 border-2 border-dashed border-brand-primary/60 flex flex-col items-center justify-center text-white overflow-hidden p-4 group">
                {customImage ? (
                  <img src={customImage} alt="Captured feed sample" className="absolute inset-0 w-full h-full object-cover" />
                ) : activePhotoPreset === 'mouldy' ? (
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-900 via-stone-800 to-emerald-950 flex flex-col items-center justify-center p-4 text-center">
                    <span className="text-xs font-bold text-amber-300">{t('preview_fungal_detected')}</span>
                    <span className="text-[10px] text-slate-300 mt-1">{t('preview_fungal_sub')}</span>
                  </div>
                ) : activePhotoPreset === 'pellet' ? (
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-800 via-stone-800 to-amber-950 flex flex-col items-center justify-center p-4 text-center">
                    <span className="text-xs font-bold text-brand-accent">{t('preview_pellet_ok')}</span>
                    <span className="text-[10px] text-slate-300 mt-1">{t('preview_pellet_sub')}</span>
                  </div>
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-900 via-stone-800 to-lime-950 flex flex-col items-center justify-center p-4 text-center">
                    <span className="text-xs font-bold text-brand-accent">{t('preview_lactic_ok')}</span>
                    <span className="text-[10px] text-slate-300 mt-1">{t('preview_lactic_sub')}</span>
                  </div>
                )}

                {/* Overlay Guides */}
                <div className="absolute inset-4 border border-white/30 rounded-lg pointer-events-none flex flex-col justify-between p-2">
                  <span className="text-[10px] text-brand-accent font-mono bg-black/40 px-1.5 py-0.5 rounded w-fit">
                    {t('focus_locked')}
                  </span>
                  <span className="text-[10px] text-white/80 font-mono text-right bg-black/40 px-1.5 py-0.5 rounded w-fit self-end">
                    {t('exposure_balanced')}
                  </span>
                </div>
              </div>

              {/* Sample Photo Switcher & File Upload */}
              <div className="flex flex-wrap gap-2 items-center justify-between text-xs">
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => { setActivePhotoPreset('lactic'); setCustomImage(null); }}
                    className={`px-2 py-1 rounded text-[11px] font-semibold border ${activePhotoPreset === 'lactic' ? 'bg-brand-primary text-white border-brand-primary' : 'bg-canvas-bg'}`}
                  >
                    {t('sample_good')}
                  </button>
                  <button
                    type="button"
                    onClick={() => { setActivePhotoPreset('mouldy'); setCustomImage(null); }}
                    className={`px-2 py-1 rounded text-[11px] font-semibold border ${activePhotoPreset === 'mouldy' ? 'bg-amber-600 text-white border-amber-600' : 'bg-canvas-bg'}`}
                  >
                    {t('sample_mould')}
                  </button>
                  <button
                    type="button"
                    onClick={() => { setActivePhotoPreset('pellet'); setCustomImage(null); }}
                    className={`px-2 py-1 rounded text-[11px] font-semibold border ${activePhotoPreset === 'pellet' ? 'bg-brand-primary text-white border-brand-primary' : 'bg-canvas-bg'}`}
                  >
                    {t('sample_pellet')}
                  </button>
                </div>

                <label className="flex items-center gap-1 px-3 py-1 rounded bg-slate-100 hover:bg-slate-200 text-content-primary font-bold cursor-pointer transition">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{t('upload_photo_btn')}</span>
                  <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                </label>
              </div>
            </div>

            {/* Chemical Spot Strip Simulator */}
            <div className="space-y-4">
              <div className="p-4 rounded-card bg-canvas-bg border border-canvas-border space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-sm text-content-primary flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-brand-primary" />
                    {t('colorimetric_title')}
                  </h3>
                  {/* Reactive Color Pill */}
                  <div 
                    className="w-5 h-5 rounded-full border shadow-xs transition-colors"
                    style={{
                      backgroundColor: chemicalStripDetected === 'urea' ? '#FF0055' : chemicalStripDetected === 'salt' ? '#E2E8F0' : '#84CC16'
                    }}
                    title="Real-time simulated color swatch"
                  />
                </div>
                <p className="text-xs text-content-secondary">
                  {t('colorimetric_desc')}
                </p>

                <div className="mt-3 space-y-2">
                  <label className="text-xs font-semibold text-content-primary block">
                    {t('simulate_strip_reaction')}
                  </label>
                  <select
                    value={chemicalStripDetected}
                    onChange={(e) => setChemicalStripDetected(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-btn border border-canvas-border bg-white font-medium focus:border-brand-primary outline-none"
                  >
                    <option value="normal">{t('strip_normal')}</option>
                    <option value="urea">{t('strip_urea')}</option>
                    <option value="salt">{t('strip_salt')}</option>
                  </select>
                </div>
              </div>

              <div className="p-3 rounded-btn bg-brand-light/60 border border-brand-primary/20 text-xs text-brand-dark flex items-start gap-2">
                <Info className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                <span>{t('scientific_note')}</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-canvas-border flex justify-between">
            <button
              onClick={() => setCurrentStep(1)}
              className="flex items-center gap-2 px-4 py-2 rounded-btn border border-canvas-border text-content-secondary font-semibold hover:bg-canvas-bg transition"
            >
              <ArrowLeft className="w-4 h-4" /> {t('btn_back')}
            </button>
            <button
              onClick={() => setCurrentStep(3)}
              className="flex items-center gap-2 px-6 py-2.5 rounded-btn bg-brand-primary text-white font-bold hover:bg-brand-dark transition shadow-subtle"
            >
              <span>{t('btn_next_sensors')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: SENSOR SIMULATION & DATA INPUTS */}
      {currentStep === 3 && (
        <div className="bg-white p-5 sm:p-6 rounded-card border border-canvas-border shadow-subtle space-y-5 animate-fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-content-primary">
                  {t('step3_title')}
                </h2>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-300">
                  Prototype Sensor Simulator
                </span>
              </div>
              <p className="text-xs text-content-secondary">
                {t('step3_sub')}
              </p>
            </div>

            {/* Quick Presets */}
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => { setMoisturePct(67.0); setPhValue(4.0); setCoreTempC(25.5); setAmbientHumidity(60.0); }}
                className="text-[10px] font-bold px-2 py-1 rounded bg-green-100 text-green-800 hover:bg-green-200 transition"
              >
                {t('preset_optimal')}
              </button>
              <button
                type="button"
                onClick={() => { setMoisturePct(73.0); setPhValue(5.9); setCoreTempC(40.0); setAmbientHumidity(82.0); }}
                className="text-[10px] font-bold px-2 py-1 rounded bg-red-100 text-red-800 hover:bg-red-200 transition"
              >
                {t('preset_heating_rot')}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Moisture Slider */}
            <div className="p-4 rounded-card bg-canvas-bg border border-canvas-border space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-content-primary">{t('moisture_content_label')}</label>
                <span className="text-sm font-extrabold text-brand-primary font-mono">{moisturePct.toFixed(1)}%</span>
              </div>
              <input
                type="range"
                min={isSilage ? "50" : "8"}
                max={isSilage ? "85" : "20"}
                step="0.5"
                value={moisturePct}
                onChange={(e) => setMoisturePct(parseFloat(e.target.value))}
                className="w-full accent-brand-primary cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-content-secondary">
                <span>{isSilage ? `50% (${t('dry_label')})` : `8% (${t('dry_label')})`}</span>
                <span className="text-status-good font-bold">{isSilage ? t('optimal_silage_label') : t('safe_pellet_label')}</span>
                <span>{isSilage ? t('watery_rot_label') : `20% (${t('fungal_risk_label')})`}</span>
              </div>
            </div>

            {/* pH Dial (for Silage) */}
            {isSilage && (
              <div className="p-4 rounded-card bg-canvas-bg border border-canvas-border space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-content-primary">{t('silage_ph_label')}</label>
                  <span className="text-sm font-extrabold text-brand-primary font-mono">{phValue.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min="3.2"
                  max="6.8"
                  step="0.1"
                  value={phValue}
                  onChange={(e) => setPhValue(parseFloat(e.target.value))}
                  className="w-full accent-brand-primary cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-content-secondary">
                  <span>3.2 ({t('acidic_label')})</span>
                  <span className="text-status-good font-bold">{t('optimal_lactic_label')}</span>
                  <span className="text-status-unsafe font-bold">{t('putrefaction_label')}</span>
                </div>
              </div>
            )}

            {/* Core Temperature */}
            <div className="p-4 rounded-card bg-canvas-bg border border-canvas-border space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-content-primary">{t('core_temp_label')}</label>
                <span className="text-sm font-extrabold text-brand-primary font-mono">{coreTempC.toFixed(1)} °C</span>
              </div>
              <input
                type="range"
                min="18"
                max="50"
                step="0.5"
                value={coreTempC}
                onChange={(e) => setCoreTempC(parseFloat(e.target.value))}
                className="w-full accent-brand-primary cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-content-secondary">
                <span>18°C</span>
                <span className="text-status-good font-bold">{t('stable_temp_label')}</span>
                <span className="text-status-unsafe font-bold">{t('heating_temp_label')}</span>
              </div>
            </div>

            {/* Ambient Humidity */}
            <div className="p-4 rounded-card bg-canvas-bg border border-canvas-border space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-content-primary">{t('ambient_hum_label')}</label>
                <span className="text-sm font-extrabold text-brand-primary font-mono">{ambientHumidity.toFixed(0)}%</span>
              </div>
              <input
                type="range"
                min="40"
                max="95"
                step="1"
                value={ambientHumidity}
                onChange={(e) => setAmbientHumidity(parseFloat(e.target.value))}
                className="w-full accent-brand-primary cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-content-secondary">
                <span>40% ({t('dry_label')})</span>
                <span className="text-status-good font-bold">{t('safe_hum_label')}</span>
                <span className="text-status-warning font-bold">{t('fungal_risk_label')}</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-canvas-border flex justify-between">
            <button
              onClick={() => setCurrentStep(2)}
              className="flex items-center gap-2 px-4 py-2 rounded-btn border border-canvas-border text-content-secondary font-semibold hover:bg-canvas-bg transition"
            >
              <ArrowLeft className="w-4 h-4" /> {t('btn_back')}
            </button>
            <button
              onClick={handleStartAnalysis}
              className="flex items-center gap-2 px-6 py-2.5 rounded-btn bg-brand-primary text-white font-bold hover:bg-brand-dark transition shadow-elevated"
            >
              <Cpu className="w-4 h-4 text-brand-accent animate-pulse" />
              <span>{t('btn_run_evaluation')}</span>
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: AI INFERENCE PROGRESS ANIMATION */}
      {isAnalyzing && (
        <div className="bg-white p-8 rounded-card border border-canvas-border shadow-elevated text-center space-y-6 animate-fade-in">
          <div className="w-16 h-16 rounded-full bg-brand-light mx-auto flex items-center justify-center text-brand-primary">
            <RefreshCw className="w-8 h-8 animate-spin" />
          </div>

          <div>
            <h2 className="text-lg font-extrabold text-content-primary">
              {t('analyzing_title')}
            </h2>
            <p className="text-xs text-content-secondary mt-1">
              {t('analyzing_sub')}
            </p>
          </div>

          <div className="max-w-md mx-auto space-y-2 text-left">
            <div className={`p-2.5 rounded-btn border text-xs flex items-center justify-between transition ${
              analysisStep >= 1 ? 'bg-status-goodBg border-status-good/30 text-status-good font-bold' : 'bg-canvas-bg text-content-secondary'
            }`}>
              <span>{t('progress_1')}</span>
              {analysisStep >= 1 && <CheckCircle2 className="w-4 h-4" />}
            </div>
            <div className={`p-2.5 rounded-btn border text-xs flex items-center justify-between transition ${
              analysisStep >= 2 ? 'bg-status-goodBg border-status-good/30 text-status-good font-bold' : 'bg-canvas-bg text-content-secondary'
            }`}>
              <span>{t('progress_2')}</span>
              {analysisStep >= 2 && <CheckCircle2 className="w-4 h-4" />}
            </div>
            <div className={`p-2.5 rounded-btn border text-xs flex items-center justify-between transition ${
              analysisStep >= 3 ? 'bg-status-goodBg border-status-good/30 text-status-good font-bold' : 'bg-canvas-bg text-content-secondary'
            }`}>
              <span>{t('progress_3')}</span>
              {analysisStep >= 3 && <CheckCircle2 className="w-4 h-4" />}
            </div>
            <div className={`p-2.5 rounded-btn border text-xs flex items-center justify-between transition ${
              analysisStep >= 4 ? 'bg-status-goodBg border-status-good/30 text-status-good font-bold' : 'bg-canvas-bg text-content-secondary'
            }`}>
              <span>{t('progress_4')}</span>
              {analysisStep >= 4 && <CheckCircle2 className="w-4 h-4" />}
            </div>
          </div>
        </div>
      )}

      {/* STEP 5: RESULTS & VERNACULAR ADVISORY */}
      {currentStep === 5 && completedResult && (
        <div className="space-y-6 animate-fade-in">
          {/* Top Hero Result Card */}
          <div className="bg-white p-5 sm:p-6 rounded-card-lg border border-canvas-border shadow-elevated">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-canvas-border pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-content-secondary">
                    {t('table_sample_id')}: {completedResult.sample_id}
                  </span>
                  <span className="text-xs text-content-secondary">•</span>
                  <span className="text-xs font-bold text-brand-primary">{completedResult.feed_type}</span>
                </div>
                <h2 className="text-2xl font-extrabold text-content-primary mt-1">
                  {t('result_title')}
                </h2>
                <p className="text-xs text-content-secondary">
                  {t('tested_on')} {completedResult.created_at} {t('for_farmer')} {completedResult.farmer_name} ({completedResult.location})
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="text-xs font-bold text-content-secondary">{t('fqi_title')}</div>
                  <div className="text-3xl font-black text-brand-primary">{completedResult.quality_index}<span className="text-base text-content-secondary">/100</span></div>
                </div>
                {getStatusBadge(completedResult.quality_status)}
              </div>
            </div>

            {/* Statutory Warning if any */}
            {completedResult.safety.statutory_warning && (
              <div className="mt-4 p-3 rounded-btn bg-status-unsafeBg border border-status-unsafe/30 text-status-unsafe text-xs font-bold flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{completedResult.safety.statutory_warning}</span>
              </div>
            )}

            {/* Grid: Nutrition & Silage Details */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
              <div className="p-3 rounded-card bg-canvas-bg border border-canvas-border">
                <div className="text-[11px] text-content-secondary font-medium">{t('crude_protein')}</div>
                <div className="text-lg font-black text-content-primary mt-0.5">
                  {completedResult.nutrition.crude_protein_pct > 0 ? `${completedResult.nutrition.crude_protein_pct}%` : 'N/A'}
                </div>
                <div className="text-[10px] text-brand-dark font-medium">{completedResult.nutrition.crude_protein_label}</div>
              </div>

              <div className="p-3 rounded-card bg-canvas-bg border border-canvas-border">
                <div className="text-[11px] text-content-secondary font-medium">{t('moisture')}</div>
                <div className="text-lg font-black text-content-primary mt-0.5">
                  {completedResult.nutrition.moisture_pct}%
                </div>
                <div className="text-[10px] text-brand-dark font-medium">{completedResult.nutrition.moisture_label}</div>
              </div>

              <div className="p-3 rounded-card bg-canvas-bg border border-canvas-border">
                <div className="text-[11px] text-content-secondary font-medium">{t('crude_fiber')}</div>
                <div className="text-lg font-black text-content-primary mt-0.5">
                  {completedResult.nutrition.crude_fiber_pct > 0 ? `${completedResult.nutrition.crude_fiber_pct}%` : 'N/A'}
                </div>
                <div className="text-[10px] text-brand-dark font-medium">{completedResult.nutrition.crude_fiber_label}</div>
              </div>

              <div className="p-3 rounded-card bg-canvas-bg border border-canvas-border">
                <div className="text-[11px] text-content-secondary font-medium">{t('model_confidence')}</div>
                <div className="text-lg font-black text-brand-primary mt-0.5">
                  {completedResult.confidence_overall}%
                </div>
                <div className="text-[10px] text-brand-dark font-medium">{t('ensemble_agreement')}</div>
              </div>
            </div>

            {/* FQI Composite Formula Breakdown */}
            {completedResult.fqi_breakdown && (
              <div className="mt-4 pt-3 border-t border-canvas-border">
                <div className="flex items-center justify-between text-[11px] mb-2">
                  <span className="font-bold text-content-primary">
                    {t('fqi_formula_label') || 'FeedSure Quality Index Formula'}: <span className="font-mono text-brand-primary">FQI = 0.35·S_N + 0.35·S_S + 0.15·S_M + 0.15·S_F</span>
                  </span>
                  <span className="text-[10px] text-content-secondary font-mono">
                    Total: {completedResult.quality_index}/100
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <div className="p-2.5 rounded-btn bg-slate-50 border border-slate-200">
                    <span className="text-[10px] text-content-secondary block">{t('fqi_sn') || 'Nutrition (35%)'}</span>
                    <span className="font-bold text-brand-primary font-mono text-sm">+{completedResult.fqi_breakdown.sn_weighted_score.toFixed(1)}</span>
                  </div>
                  <div className="p-2.5 rounded-btn bg-slate-50 border border-slate-200">
                    <span className="text-[10px] text-content-secondary block">{t('fqi_ss') || 'Safety (35%)'}</span>
                    <span className="font-bold text-brand-primary font-mono text-sm">+{completedResult.fqi_breakdown.ss_weighted_score.toFixed(1)}</span>
                  </div>
                  <div className="p-2.5 rounded-btn bg-slate-50 border border-slate-200">
                    <span className="text-[10px] text-content-secondary block">{t('fqi_sm') || 'Moisture (15%)'}</span>
                    <span className="font-bold text-brand-primary font-mono text-sm">+{completedResult.fqi_breakdown.sm_weighted_score.toFixed(1)}</span>
                  </div>
                  <div className="p-2.5 rounded-btn bg-slate-50 border border-slate-200">
                    <span className="text-[10px] text-content-secondary block">{t('fqi_sf') || 'Fermentation (15%)'}</span>
                    <span className="font-bold text-brand-primary font-mono text-sm">+{completedResult.fqi_breakdown.sf_weighted_score.toFixed(1)}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Scientific Guardrail Notice */}
            <div className="mt-4 p-2.5 rounded-btn bg-slate-50 border border-slate-200 text-content-secondary text-[11px] flex items-center justify-between">
              <div className="flex items-center gap-1.5 font-medium">
                <Info className="w-3.5 h-3.5 text-brand-primary shrink-0" />
                <span>{t('scientific_guardrail_notice') || 'Prototype AI Prediction • Screening indication only • Certified laboratory confirmation advised for disputes.'}</span>
              </div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">SIH-26111</span>
            </div>
          </div>

          {/* Actionable Vernacular Advisory Card */}
          <div className="bg-white p-5 sm:p-6 rounded-card border-2 border-brand-primary/30 shadow-subtle space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-brand-primary text-white flex items-center justify-center">
                  <Volume2 className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-content-primary">
                    {t('instant_advisory')}
                  </h3>
                  <p className="text-[11px] text-content-secondary">
                    {t('advisory_sub')}
                  </p>
                </div>
              </div>

              {/* Play Audio Button */}
              <button
                onClick={() => {
                  const speech = language === 'mr' 
                    ? completedResult.advisory.action_mr 
                    : language === 'hi' 
                    ? completedResult.advisory.action_hi 
                    : completedResult.advisory.action_en;
                  speakText(speech);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-brand-light text-brand-dark hover:bg-brand-primary hover:text-white transition shadow-xs"
              >
                <Volume2 className="w-3.5 h-3.5 text-brand-primary" />
                <span>{t('play_audio')}</span>
              </button>
            </div>

            {/* Trilingual Advisory Display */}
            <div className="p-4 rounded-card bg-canvas-bg border border-canvas-border space-y-3">
              <div className="font-extrabold text-sm text-content-primary">
                {language === 'mr' ? completedResult.advisory.headline_mr : language === 'hi' ? completedResult.advisory.headline_hi : completedResult.advisory.headline_en}
              </div>
              <p className="text-xs text-content-primary leading-relaxed">
                {language === 'mr' ? completedResult.advisory.action_mr : language === 'hi' ? completedResult.advisory.action_hi : completedResult.advisory.action_en}
              </p>

              {/* Economic Impact Metric */}
              <div className="pt-2 border-t border-canvas-border flex items-center justify-between text-xs">
                <span className="text-content-secondary">{t('est_milk_loss')}:</span>
                <span className="font-bold text-status-unsafe">
                  ₹{completedResult.advisory.daily_economic_impact_inr.toFixed(0)} / day
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-btn bg-slate-50 border border-slate-200">
                <span className="font-bold text-content-primary block mb-1">{t('storage_rec_label')}</span>
                <span className="text-content-secondary">{completedResult.advisory.storage_recommendation}</span>
              </div>
              <div className="p-3 rounded-btn bg-slate-50 border border-slate-200">
                <span className="font-bold text-content-primary block mb-1">{t('retest_rec_label')}</span>
                <span className="text-content-secondary">{completedResult.advisory.retest_recommendation}</span>
              </div>
            </div>
          </div>

          {/* Bottom Actions: QR Code, Save, History, Print */}
          <div className="bg-white p-5 rounded-card border border-canvas-border shadow-subtle flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="p-1.5 bg-white border border-canvas-border rounded-btn shadow-xs shrink-0">
                <QRCodeSVG value={completedResult.qr_code_data} size={64} />
              </div>
              <div>
                <div className="text-xs font-bold text-content-primary">{t('passport_generated')}</div>
                <div className="text-[11px] text-content-secondary">{t('batch_id_label')}: {completedResult.batch_id}</div>
                <button
                  onClick={() => onNavigate('passport')}
                  className="text-xs text-brand-primary font-bold hover:underline mt-0.5 inline-block text-left"
                >
                  {t('view_passport_btn')}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 w-full sm:w-auto justify-end">
              <button
                onClick={() => window.print()}
                className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-btn border border-canvas-border font-semibold hover:bg-canvas-bg transition text-xs"
                title="Print report"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>{t('print_pdf_btn')}</span>
              </button>
              <button
                onClick={() => {
                  alert(language === 'mr' ? "तपासणी अहवाल सुरक्षित जतन झाला!" : language === 'hi' ? "परीक्षण रिपोर्ट सुरक्षित सहेजी गई!" : "Report successfully saved to Local Storage & Offline Registry!");
                  onNavigate('history');
                }}
                className="flex items-center justify-center gap-2 px-4 py-2 rounded-btn bg-brand-primary text-white font-bold hover:bg-brand-dark transition shadow-subtle text-xs"
              >
                <Save className="w-4 h-4" />
                <span>{t('save_to_history')}</span>
              </button>
              <button
                onClick={() => {
                  setCurrentStep(1);
                  setCompletedResult(null);
                }}
                className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-btn border border-canvas-border font-semibold hover:bg-canvas-bg transition text-xs"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{t('new_test_btn')}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
