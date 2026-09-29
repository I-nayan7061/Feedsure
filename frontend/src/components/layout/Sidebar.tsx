import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useAuthRole } from '../../context/AuthRoleContext';
import { 
  LayoutDashboard, 
  FlaskConical, 
  History, 
  Warehouse, 
  BarChart3, 
  QrCode, 
  Settings,
  ShieldCheck,
  Milk,
  Stethoscope
} from 'lucide-react';

interface SidebarProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentRoute, onNavigate }) => {
  const { t } = useLanguage();
  const { role, userName, userLocation, farmDetails } = useAuthRole();

  const navItems = [
    { id: 'home', label: t('nav_home'), icon: LayoutDashboard },
    { id: 'test', label: t('nav_test'), icon: FlaskConical, badge: t('badge_ai_rapid') },
    { id: 'history', label: t('nav_history'), icon: History },
    { id: 'storage', label: t('nav_storage'), icon: Warehouse },
    { id: 'passport', label: t('nav_passport'), icon: QrCode },
    { id: 'analytics', label: t('nav_analytics'), icon: BarChart3, reqRole: ['Cooperative', 'Authority', 'Admin', 'Veterinarian'] },
    { id: 'admin', label: t('nav_admin'), icon: Settings, reqRole: ['Admin', 'Technician'] },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-canvas-border min-h-[calc(100vh-65px)] p-4 justify-between select-none">
      <div className="space-y-6">
        {/* User Persona Profile Card */}
        <div className="p-3.5 rounded-card bg-canvas-bg border border-canvas-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-brand-light text-brand-dark flex items-center justify-center font-bold text-sm border border-brand-primary/20">
              {role === 'Veterinarian' ? <Stethoscope className="w-5 h-5 text-brand-primary" /> : <Milk className="w-5 h-5 text-brand-primary" />}
            </div>
            <div className="overflow-hidden">
              <div className="font-bold text-sm text-content-primary truncate">{userName}</div>
              <div className="text-[11px] text-brand-primary font-semibold truncate">
                {t(`role_${role.toLowerCase()}`) || role}
              </div>
            </div>
          </div>
          {role === 'Farmer' && (
            <div className="mt-2.5 pt-2 border-t border-canvas-border/60 flex items-center justify-between text-[11px] text-content-secondary">
              <span>{userLocation.split(',')[0]}</span>
              <span className="font-medium text-brand-dark">🐄 {t('cattle_count')}</span>
            </div>
          )}
        </div>

        {/* Primary Navigation Links */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            if (item.reqRole && !item.reqRole.includes(role)) return null;
            const Icon = item.icon;
            const isActive = currentRoute === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-btn text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-brand-primary text-white shadow-subtle'
                    : 'text-content-secondary hover:text-content-primary hover:bg-canvas-bg'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-brand-accent' : 'text-content-secondary'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    isActive ? 'bg-white/20 text-white' : 'bg-brand-light text-brand-primary'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Trust & Compliance Badge */}
      <div className="p-3 rounded-card bg-brand-light/60 border border-brand-primary/10 text-[11px] text-brand-dark space-y-1">
        <div className="flex items-center gap-1.5 font-bold text-brand-primary">
          <ShieldCheck className="w-4 h-4" />
          <span>{t('bis_standard_badge')}</span>
        </div>
        <p className="text-[10px] text-content-secondary leading-tight">
          {t('bis_desc')}
        </p>
      </div>
    </aside>
  );
};
