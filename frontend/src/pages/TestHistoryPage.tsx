import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { TestRecord } from '../types';
import { 
  Search, 
  FileText, 
  Printer, 
  X, 
  AlertTriangle,
  Volume2
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

interface TestHistoryPageProps {
  tests: TestRecord[];
  onSelectTest: (test: TestRecord) => void;
}

export const TestHistoryPage: React.FC<TestHistoryPageProps> = ({ tests }) => {
  const { t, language, speakText } = useLanguage();
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [activeModalTest, setActiveModalTest] = useState<TestRecord | null>(null);

  const filteredTests = tests.filter((test) => {
    const matchesSearch = 
      test.sample_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      test.farmer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      test.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'All' || test.feed_type.includes(selectedType);
    const matchesStatus = selectedStatus === 'All' || test.quality_status === selectedStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Good':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-status-goodBg text-status-good border border-status-good/30">{t('good_quality_badge')}</span>;
      case 'Moderate':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-status-moderateBg text-status-moderate border border-status-moderate/30">{t('moderate_quality_badge')}</span>;
      case 'Poor':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-status-warningBg text-status-warning border border-status-warning/30">{t('poor_quality_badge')}</span>;
      default:
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-status-unsafeBg text-status-unsafe border border-status-unsafe/30">{t('unsafe_quality_badge')}</span>;
    }
  };

  return (
    <div className="space-y-5 max-w-6xl mx-auto">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-card border border-canvas-border shadow-subtle">
        <div>
          <h1 className="text-xl font-extrabold text-content-primary">
            {t('history_title')}
          </h1>
          <p className="text-xs text-content-secondary">
            {t('history_sub')}
          </p>
        </div>
        <div className="text-xs font-bold text-content-secondary">
          {t('showing_records')} <span className="text-brand-primary font-mono">{filteredTests.length}</span> {t('of_records')} {tests.length} {t('records_label')}
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-card border border-canvas-border shadow-subtle flex flex-col md:flex-row gap-3">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-3 text-content-secondary" />
          <input
            type="text"
            placeholder={t('search_history_placeholder')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs rounded-btn border border-canvas-border focus:border-brand-primary outline-none"
          />
        </div>

        {/* Feed Type Filter */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-content-secondary">{t('table_feed_type')}:</span>
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="text-xs p-2 rounded-btn border border-canvas-border bg-white outline-none focus:border-brand-primary"
          >
            <option value="All">{t('all_types')}</option>
            <option value="Pellet">{t('feed_pellet_title')}</option>
            <option value="Silage">{t('feed_silage_title')}</option>
            <option value="Mash">{t('feed_mash_title')}</option>
            <option value="Mineral">{t('feed_mineral_title')}</option>
          </select>
        </div>

        {/* Status Filter */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-content-secondary">{t('table_status')}:</span>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="text-xs p-2 rounded-btn border border-canvas-border bg-white outline-none focus:border-brand-primary"
          >
            <option value="All">{t('all_statuses')}</option>
            <option value="Good">{t('good_quality_badge')}</option>
            <option value="Moderate">{t('moderate_quality_badge')}</option>
            <option value="Poor">{t('poor_quality_badge')}</option>
            <option value="Unsafe">{t('unsafe_quality_badge')}</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-card border border-canvas-border shadow-subtle overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-canvas-bg border-b border-canvas-border text-content-secondary font-bold uppercase text-[11px]">
                <th className="p-3.5">{t('table_sample_id')}</th>
                <th className="p-3.5">{t('table_feed_type')}</th>
                <th className="p-3.5">{t('table_date_loc')}</th>
                <th className="p-3.5">{t('table_moisture')}</th>
                <th className="p-3.5">{t('table_protein')}</th>
                <th className="p-3.5">{t('table_contaminants')}</th>
                <th className="p-3.5">{t('table_status')}</th>
                <th className="p-3.5 text-right">{t('table_action')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-canvas-border">
              {filteredTests.map((test) => (
                <tr key={test.id} className="hover:bg-brand-light/20 transition">
                  <td className="p-3.5 font-mono font-bold text-brand-primary">
                    {test.sample_id}
                  </td>
                  <td className="p-3.5 font-medium text-content-primary">
                    {test.feed_type}
                  </td>
                  <td className="p-3.5 text-content-secondary">
                    <div>{test.created_at}</div>
                    <div className="text-[10px] text-content-secondary/80">{test.location}</div>
                  </td>
                  <td className="p-3.5 font-bold text-content-primary">
                    {test.nutrition.moisture_pct}%
                  </td>
                  <td className="p-3.5 font-bold text-content-primary">
                    {test.nutrition.crude_protein_pct > 0 ? `${test.nutrition.crude_protein_pct}%` : 'N/A'}
                  </td>
                  <td className="p-3.5">
                    {test.safety.statutory_warning ? (
                      <span className="text-status-unsafe font-bold flex items-center gap-1">
                        <AlertTriangle className="w-3.5 h-3.5" /> {t('high_risk_badge')}
                      </span>
                    ) : test.safety.foreign_matter !== 'Not Detected' && test.safety.foreign_matter !== 'None' ? (
                      <span className="text-status-warning font-semibold">{test.safety.foreign_matter}</span>
                    ) : (
                      <span className="text-status-good font-semibold">{t('safe_badge')}</span>
                    )}
                  </td>
                  <td className="p-3.5">
                    {getStatusBadge(test.quality_status)}
                  </td>
                  <td className="p-3.5 text-right">
                    <button
                      onClick={() => setActiveModalTest(test)}
                      className="px-2.5 py-1 rounded-btn bg-brand-light text-brand-dark hover:bg-brand-primary hover:text-white transition font-bold"
                    >
                      {t('view_report_btn')}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredTests.length === 0 && (
          <div className="p-8 text-center text-content-secondary text-xs">
            {t('no_matching_records')}
          </div>
        )}
      </div>

      {/* DETAIL MODAL */}
      {activeModalTest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-content-primary/60 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-2xl bg-white rounded-card-lg shadow-modal border border-canvas-border overflow-hidden max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 border-b border-canvas-border bg-canvas-bg">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-brand-primary" />
                <div>
                  <h3 className="font-extrabold text-sm text-content-primary">
                    {t('certificate_title')} — {activeModalTest.sample_id}
                  </h3>
                  <p className="text-[11px] text-content-secondary">
                    {t('batch_id_label')}: {activeModalTest.batch_id || t('field_test_label')}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveModalTest(null)}
                className="p-1 rounded-full text-content-secondary hover:bg-slate-200 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-4 text-xs">
              {/* Summary Banner */}
              <div className="flex items-center justify-between p-4 rounded-card bg-canvas-bg border border-canvas-border">
                <div>
                  <div className="text-content-secondary text-[11px]">{t('table_feed_type')}</div>
                  <div className="text-base font-bold text-content-primary">{activeModalTest.feed_type}</div>
                  <div className="text-[11px] text-content-secondary mt-0.5">
                    {activeModalTest.farmer_name} • {activeModalTest.location}
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-[11px] text-content-secondary">{t('fqi_title')}</div>
                  <div className="text-2xl font-black text-brand-primary">{activeModalTest.quality_index}/100</div>
                  {getStatusBadge(activeModalTest.quality_status)}
                </div>
              </div>

              {/* Nutrition Specs */}
              <div>
                <h4 className="font-bold text-content-primary mb-2">{t('param_header')}</h4>
                <div className="grid grid-cols-3 gap-2">
                  <div className="p-2.5 rounded-btn bg-slate-50 border border-slate-200">
                    <span className="text-content-secondary block text-[10px]">{t('crude_protein')}</span>
                    <span className="font-black text-content-primary text-sm">
                      {activeModalTest.nutrition.crude_protein_pct > 0 ? `${activeModalTest.nutrition.crude_protein_pct}%` : 'N/A'}
                    </span>
                    <span className="text-[9px] text-brand-dark block">{activeModalTest.nutrition.crude_protein_label}</span>
                  </div>
                  <div className="p-2.5 rounded-btn bg-slate-50 border border-slate-200">
                    <span className="text-content-secondary block text-[10px]">{t('moisture')}</span>
                    <span className="font-black text-content-primary text-sm">{activeModalTest.nutrition.moisture_pct}%</span>
                    <span className="text-[9px] text-brand-dark block">{activeModalTest.nutrition.moisture_label}</span>
                  </div>
                  <div className="p-2.5 rounded-btn bg-slate-50 border border-slate-200">
                    <span className="text-content-secondary block text-[10px]">{t('crude_fiber')}</span>
                    <span className="font-black text-content-primary text-sm">
                      {activeModalTest.nutrition.crude_fiber_pct > 0 ? `${activeModalTest.nutrition.crude_fiber_pct}%` : 'N/A'}
                    </span>
                    <span className="text-[9px] text-brand-dark block">{activeModalTest.nutrition.crude_fiber_label}</span>
                  </div>
                </div>
              </div>

              {/* Action Advisory */}
              <div className="p-4 rounded-card bg-brand-light/40 border border-brand-primary/20 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-brand-primary text-xs">{t('instant_advisory')}:</span>
                  <button
                    onClick={() => {
                      const speech = language === 'mr' ? activeModalTest.advisory.action_mr : language === 'hi' ? activeModalTest.advisory.action_hi : activeModalTest.advisory.action_en;
                      speakText(speech);
                    }}
                    className="flex items-center gap-1 text-[11px] font-bold text-brand-dark hover:underline"
                  >
                    <Volume2 className="w-3.5 h-3.5" /> {t('play_audio')}
                  </button>
                </div>
                <p className="text-content-primary font-medium">
                  {language === 'mr' ? activeModalTest.advisory.action_mr : language === 'hi' ? activeModalTest.advisory.action_hi : activeModalTest.advisory.action_en}
                </p>
                <div className="text-[11px] text-status-unsafe font-bold">
                  {t('est_milk_loss')}: ₹{activeModalTest.advisory.daily_economic_impact_inr.toFixed(0)} / day
                </div>
              </div>

              {/* QR Code */}
              <div className="flex items-center gap-4 pt-2 border-t border-canvas-border">
                <div className="p-1 border border-canvas-border rounded bg-white">
                  <QRCodeSVG value={activeModalTest.qr_code_data} size={64} />
                </div>
                <div className="text-[11px] text-content-secondary">
                  <div className="font-bold text-content-primary">{t('crypto_hash')}</div>
                  <div className="font-mono text-[10px] break-all">{activeModalTest.qr_code_data}</div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-3 border-t border-canvas-border bg-canvas-bg flex justify-between items-center">
              <span className="text-[11px] text-content-secondary">
                {t('bis_standard_badge')}
              </span>
              <button
                onClick={() => window.print()}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-btn bg-brand-primary text-white font-bold hover:bg-brand-dark transition text-xs"
              >
                <Printer className="w-4 h-4" />
                <span>{t('print_certificate_btn')}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
