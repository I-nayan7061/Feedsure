import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useAuthRole } from '../context/AuthRoleContext';
import { AnalyticsSummary } from '../types';
import { 
  MapPin, 
  Download 
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

interface CooperativeAnalyticsPageProps {
  analytics: AnalyticsSummary;
}

export const CooperativeAnalyticsPage: React.FC<CooperativeAnalyticsPageProps> = ({ analytics }) => {
  const { t } = useLanguage();
  const { role } = useAuthRole();

  const qualityPieData = [
    { name: t('good_quality_badge'), value: analytics.quality_distribution.Good, color: '#16A34A' },
    { name: t('moderate_quality_badge'), value: analytics.quality_distribution.Moderate, color: '#D97706' },
    { name: t('poor_quality_badge'), value: analytics.quality_distribution.Poor, color: '#EA580C' },
    { name: t('unsafe_quality_badge'), value: analytics.quality_distribution.Unsafe, color: '#DC2626' },
  ];

  const regionalBarData = analytics.regional_clusters.map(c => ({
    name: c.district,
    passRate: c.pass_rate_pct,
    tests: c.tests
  }));

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-card border border-canvas-border shadow-subtle">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-brand-light text-brand-dark">
              {t(`role_${role.toLowerCase()}`) || role}
            </span>
            <span className="text-xs text-content-secondary">•</span>
            <span className="text-xs text-content-secondary">{t('ministry_name')}</span>
          </div>
          <h1 className="text-xl font-extrabold text-content-primary mt-1">
            {t('analytics_title')}
          </h1>
          <p className="text-xs text-content-secondary">
            {t('analytics_sub')}
          </p>
        </div>

        <button 
          onClick={() => window.print()}
          className="flex items-center gap-2 px-3.5 py-2 rounded-btn bg-brand-primary text-white text-xs font-bold hover:bg-brand-dark transition shadow-subtle"
        >
          <Download className="w-4 h-4" />
          <span>{t('export_dossier_btn')}</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-card border border-canvas-border shadow-subtle">
          <span className="text-[11px] font-bold text-content-secondary uppercase">{t('total_audits')}</span>
          <div className="text-2xl font-black text-content-primary mt-1">{analytics.total_tests.toLocaleString()}</div>
          <span className="text-[10px] text-status-good font-bold">↑ 8.2%</span>
        </div>

        <div className="bg-white p-4 rounded-card border border-canvas-border shadow-subtle">
          <span className="text-[11px] font-bold text-content-secondary uppercase">{t('overall_compliance')}</span>
          <div className="text-2xl font-black text-status-good mt-1">{analytics.quality_percentages.good_pct}%</div>
          <span className="text-[10px] text-content-secondary">{t('bis_standard_badge')}</span>
        </div>

        <div className="bg-white p-4 rounded-card border border-canvas-border shadow-subtle">
          <span className="text-[11px] font-bold text-content-secondary uppercase">{t('aflatoxin_warnings')}</span>
          <div className="text-2xl font-black text-status-unsafe mt-1">
            {analytics.critical_alerts.high_aflatoxin_cases}
          </div>
          <span className="text-[10px] text-status-unsafe font-bold">&gt; 20 ppb limit</span>
        </div>

        <div className="bg-white p-4 rounded-card border border-canvas-border shadow-subtle">
          <span className="text-[11px] font-bold text-content-secondary uppercase">{t('adulteration_flags')}</span>
          <div className="text-2xl font-black text-status-warning mt-1">
            {analytics.critical_alerts.adulteration_cases}
          </div>
          <span className="text-[10px] text-status-warning font-bold">Urea / Sand / Salt</span>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quality Distribution Pie */}
        <div className="bg-white p-5 rounded-card border border-canvas-border shadow-subtle flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-sm text-content-primary">{t('quality_dist_chart')}</h3>
            <p className="text-[11px] text-content-secondary">{t('quality_dist_sub')}</p>
          </div>

          <div className="h-56 w-full flex items-center justify-center my-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={qualityPieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {qualityPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px] pt-3 border-t border-canvas-border">
            {qualityPieData.map((p) => (
              <div key={p.name} className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: p.color }} />
                <span className="text-content-secondary truncate">{p.name}: <strong>{p.value}</strong></span>
              </div>
            ))}
          </div>
        </div>

        {/* Regional District Pass Rates */}
        <div className="lg:col-span-2 bg-white p-5 rounded-card border border-canvas-border shadow-subtle flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-sm text-content-primary">{t('district_pass_chart')}</h3>
            <p className="text-[11px] text-content-secondary">{t('district_pass_sub')}</p>
          </div>

          <div className="h-60 w-full my-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={regionalBarData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="passRate" fill="#087A55" name={t('pass_rate_header')} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="text-[11px] text-content-secondary flex justify-between pt-2 border-t border-canvas-border">
            <span>{t('bis_standard_badge')}</span>
            <span className="text-brand-primary font-bold">5 {t('districts_monitored')}</span>
          </div>
        </div>
      </div>

      {/* Regional Surveillance Cluster Table */}
      <div className="bg-white rounded-card border border-canvas-border shadow-subtle overflow-hidden">
        <div className="p-4 border-b border-canvas-border bg-canvas-bg flex justify-between items-center">
          <div>
            <h3 className="font-bold text-sm text-content-primary">{t('district_matrix_title')}</h3>
            <p className="text-[11px] text-content-secondary">{t('district_matrix_sub')}</p>
          </div>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-brand-light text-brand-dark">
            {t('realtime_dahd_node')}
          </span>
        </div>

        <table className="w-full text-left text-xs">
          <thead className="bg-canvas-bg text-content-secondary font-bold uppercase text-[10px]">
            <tr>
              <th className="p-3">{t('cluster_header')}</th>
              <th className="p-3">{t('audits_header')}</th>
              <th className="p-3">{t('pass_rate_header')}</th>
              <th className="p-3">{t('threat_header')}</th>
              <th className="p-3">{t('regulatory_header')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-canvas-border">
            {analytics.regional_clusters.map((c) => (
              <tr key={c.district} className="hover:bg-brand-light/10">
                <td className="p-3 font-bold text-content-primary flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-brand-primary" />
                  <span>{c.district}</span>
                </td>
                <td className="p-3 font-mono">{c.tests} {t('samples_unit')}</td>
                <td className="p-3 font-bold">
                  <span className={c.pass_rate_pct >= 80 ? 'text-status-good' : 'text-status-warning'}>
                    {c.pass_rate_pct}%
                  </span>
                </td>
                <td className="p-3 font-medium text-content-primary">{c.risk}</td>
                <td className="p-3">
                  {c.risk.includes('High') ? (
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-status-unsafeBg text-status-unsafe">
                      {t('inspection_alert_badge')}
                    </span>
                  ) : c.risk.includes('Medium') ? (
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-status-moderateBg text-status-moderate">
                      {t('advisory_notice_badge')}
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-status-goodBg text-status-good">
                      {t('compliant_cluster_badge')}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
