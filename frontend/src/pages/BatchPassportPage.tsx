import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { BatchRecord } from '../types';
import { 
  QrCode, 
  ShieldCheck, 
  AlertTriangle 
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

interface BatchPassportPageProps {
  batches: BatchRecord[];
  initialBatchId?: string;
}

export const BatchPassportPage: React.FC<BatchPassportPageProps> = ({ batches, initialBatchId }) => {
  const { t } = useLanguage();
  const [selectedBatchId, setSelectedBatchId] = useState<string>(initialBatchId || (batches[0]?.batch_id ?? 'BAT-MH-2026-001'));
  const [scanInput, setScanInput] = useState<string>('');

  React.useEffect(() => {
    if (initialBatchId) {
      setSelectedBatchId(initialBatchId);
    }
  }, [initialBatchId]);

  const currentBatch = batches.find(b => b.batch_id.toLowerCase() === selectedBatchId.toLowerCase());

  const handleSimulateScan = () => {
    if (scanInput.trim()) {
      const found = batches.find(b => b.batch_id.toLowerCase().includes(scanInput.trim().toLowerCase()));
      if (found) {
        setSelectedBatchId(found.batch_id);
      } else {
        setSelectedBatchId(scanInput.trim());
      }
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-card border border-canvas-border shadow-subtle">
        <div>
          <h1 className="text-xl font-extrabold text-content-primary">
            {t('passport_page_title')}
          </h1>
          <p className="text-xs text-content-secondary">
            {t('passport_page_sub')}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder={t('search_batch_placeholder')}
            value={scanInput}
            onChange={(e) => setScanInput(e.target.value)}
            className="text-xs px-3 py-1.5 rounded-btn border border-canvas-border focus:border-brand-primary outline-none"
          />
          <button
            onClick={handleSimulateScan}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-btn bg-brand-primary text-white text-xs font-bold hover:bg-brand-dark transition"
          >
            <QrCode className="w-4 h-4" />
            <span>{t('verify_qr_btn')}</span>
          </button>
        </div>
      </div>

      {/* Batch Selector Pills */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {batches.map((b) => (
          <button
            key={b.batch_id}
            onClick={() => setSelectedBatchId(b.batch_id)}
            className={`px-3 py-1.5 rounded-btn text-xs font-bold whitespace-nowrap border transition ${
              selectedBatchId === b.batch_id
                ? 'bg-brand-primary text-white border-brand-primary shadow-subtle'
                : 'bg-white text-content-secondary border-canvas-border hover:border-brand-primary/40'
            }`}
          >
            {b.batch_id} {b.status.includes('FLAGGED') ? '⚠️' : '✓'}
          </button>
        ))}
      </div>

      {/* Main Passport Card */}
      {!currentBatch ? (
        <div className="bg-white p-8 rounded-card-lg border border-canvas-border shadow-subtle text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-status-warningBg mx-auto flex items-center justify-center text-status-warning">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-content-primary">Unregistered / Unknown Batch: "{selectedBatchId}"</h3>
            <p className="text-xs text-content-secondary mt-1 max-w-md mx-auto">
              This batch ID was not found in the verified registry. It may represent an uncertified batch or an invalid QR link.
            </p>
          </div>
          <button
            onClick={() => setSelectedBatchId(batches[0]?.batch_id ?? 'BAT-MH-2026-001')}
            className="px-4 py-2 rounded-btn bg-brand-primary text-white text-xs font-bold hover:bg-brand-dark transition"
          >
            View Verified Batches
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-card-lg border border-canvas-border shadow-elevated overflow-hidden">
          {/* Passport Top Banner */}
          <div className={`p-6 text-white ${
            currentBatch.status.includes('FLAGGED') ? 'bg-gradient-to-r from-red-600 to-rose-700' : 'bg-gradient-to-r from-brand-primary via-brand-dark to-brand-secondary'
          }`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/20 text-white uppercase tracking-wider">
                  {t('authenticated_passport_badge')}
                </span>
                <h2 className="text-2xl font-black mt-1 font-mono tracking-tight">
                  {currentBatch.batch_id}
                </h2>
                <p className="text-xs text-white/90 mt-0.5">
                  {currentBatch.feed_type} • {t('lot_size_label')}: {currentBatch.lot_size_bags} {t('bags_unit')} (25 {t('tonnes_unit')})
                </p>
              </div>

              <div className="bg-white/10 p-3 rounded-card backdrop-blur-md border border-white/20 flex items-center gap-3">
                {currentBatch.status.includes('FLAGGED') ? (
                  <AlertTriangle className="w-8 h-8 text-amber-300" />
                ) : (
                  <ShieldCheck className="w-8 h-8 text-brand-accent" />
                )}
                <div>
                  <div className="text-[10px] uppercase font-bold text-white/70">{t('verification_status_label')}</div>
                  <div className="text-sm font-extrabold">{currentBatch.status}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Passport Details Grid */}
          <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left 2 Cols: Details & Claims vs Tests */}
            <div className="md:col-span-2 space-y-5 text-xs">
              <div>
                <h3 className="font-bold text-sm text-content-primary mb-3">
                  {t('origin_title')}
                </h3>
                <div className="grid grid-cols-2 gap-3 p-4 rounded-card bg-canvas-bg border border-canvas-border">
                  <div>
                    <span className="text-content-secondary block text-[11px]">{t('certified_mill')}</span>
                    <span className="font-bold text-content-primary">{currentBatch.manufacturer}</span>
                  </div>
                  <div>
                    <span className="text-content-secondary block text-[11px]">{t('mfg_date')}</span>
                    <span className="font-bold text-content-primary">{currentBatch.mfg_date}</span>
                  </div>
                  <div>
                    <span className="text-content-secondary block text-[11px]">{t('expiry_date')}</span>
                    <span className="font-bold text-content-primary">{currentBatch.expiry_date}</span>
                  </div>
                  <div>
                    <span className="text-content-secondary block text-[11px]">{t('regulatory_standard')}</span>
                    <span className="font-bold text-brand-primary">{t('bis_standard_badge')}</span>
                  </div>
                </div>
              </div>

              {/* Claims vs Field AI Reality */}
              <div>
                <h3 className="font-bold text-sm text-content-primary mb-2">
                  {t('specs_comparison_title')}
                </h3>
                <div className="border border-canvas-border rounded-card overflow-hidden">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-canvas-bg text-content-secondary font-bold">
                      <tr>
                        <th className="p-3">{t('param_header')}</th>
                        <th className="p-3">{t('mill_label_header')}</th>
                        <th className="p-3">{t('field_avg_header')}</th>
                        <th className="p-3">{t('variance_header')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-canvas-border">
                      <tr>
                        <td className="p-3 font-semibold">{t('crude_protein')}</td>
                        <td className="p-3 font-bold">{currentBatch.certified_crude_protein}%</td>
                        <td className="p-3 font-bold text-brand-primary">
                          {currentBatch.status.includes('FLAGGED') ? `17.8% (${t('deficit_label')})` : '21.4%'}
                        </td>
                        <td className="p-3">
                          {currentBatch.status.includes('FLAGGED') ? (
                            <span className="text-status-unsafe font-bold">{t('deficient_badge')}</span>
                          ) : (
                            <span className="text-status-good font-bold">{t('compliant_tag')}</span>
                          )}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold">{t('moisture')}</td>
                        <td className="p-3 font-bold">&lt; {currentBatch.certified_moisture}%</td>
                        <td className="p-3 font-bold text-brand-primary">
                          {currentBatch.status.includes('FLAGGED') ? `12.4% (${t('elevated_label')})` : '10.2%'}
                        </td>
                        <td className="p-3">
                          {currentBatch.status.includes('FLAGGED') ? (
                            <span className="text-status-warning font-bold">{t('moisture_risk_badge')}</span>
                          ) : (
                            <span className="text-status-good font-bold">{t('compliant_tag')}</span>
                          )}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold">Aflatoxin B1</td>
                        <td className="p-3 font-bold">&lt; 20 ppb</td>
                        <td className="p-3 font-bold">
                          {currentBatch.status.includes('FLAGGED') ? '20.0 ppb' : '4.5 ppb'}
                        </td>
                        <td className="p-3">
                          {currentBatch.status.includes('FLAGGED') ? (
                            <span className="text-status-unsafe font-bold">{t('breached_badge')}</span>
                          ) : (
                            <span className="text-status-good font-bold">{t('compliant_tag')}</span>
                          )}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Right Col: QR Code & Cryptographic Certificate */}
            <div className="flex flex-col items-center justify-center p-6 rounded-card bg-canvas-bg border border-canvas-border text-center space-y-4">
              <div className="p-3 bg-white rounded-card shadow-elevated border border-canvas-border">
                <QRCodeSVG value={`https://feedsure.ai/batch/${currentBatch.batch_id}`} size={160} />
              </div>

              <div>
                <span className="text-xs font-bold text-content-primary block">
                  {t('scan_verify_qr')}
                </span>
                <span className="text-[10px] text-content-secondary block mt-0.5">
                  {t('crypto_hash')}
                </span>
                <code className="text-[10px] bg-slate-200 px-2 py-0.5 rounded font-mono text-content-primary mt-1 inline-block">
                  0x7f8a9...b4c2
                </code>
              </div>

              <button
                onClick={() => window.print()}
                className="w-full py-2 rounded-btn bg-brand-light text-brand-dark font-bold hover:bg-brand-primary hover:text-white transition text-xs border border-brand-primary/20"
              >
                {t('print_qr_sticker')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
