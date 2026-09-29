import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { LayoutDashboard, FlaskConical, History, Warehouse, BarChart3 } from 'lucide-react';

interface BottomNavProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentRoute, onNavigate }) => {
  const { t } = useLanguage();

  const tabs = [
    { id: 'home', label: t('nav_home'), icon: LayoutDashboard },
    { id: 'test', label: t('nav_test'), icon: FlaskConical, primary: true },
    { id: 'history', label: t('nav_history'), icon: History },
    { id: 'storage', label: t('nav_storage'), icon: Warehouse },
    { id: 'analytics', label: t('nav_analytics'), icon: BarChart3 },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-canvas-border px-2 py-1.5 flex items-center justify-around shadow-modal">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = currentRoute === tab.id;

        if (tab.primary) {
          return (
            <button
              key={tab.id}
              onClick={() => onNavigate(tab.id)}
              className="flex flex-col items-center -mt-6 group"
            >
              <div className="w-12 h-12 rounded-full bg-brand-primary text-white flex items-center justify-center shadow-elevated border-2 border-white group-active:scale-95 transition">
                <Icon className="w-6 h-6 text-brand-accent" />
              </div>
              <span className="text-[10px] font-bold text-brand-primary mt-1">{tab.label}</span>
            </button>
          );
        }

        return (
          <button
            key={tab.id}
            onClick={() => onNavigate(tab.id)}
            className={`flex flex-col items-center py-1 px-2 rounded-btn transition ${
              isActive ? 'text-brand-primary font-bold' : 'text-content-secondary hover:text-content-primary'
            }`}
          >
            <Icon className={`w-5 h-5 ${isActive ? 'text-brand-primary' : 'text-content-secondary'}`} />
            <span className="text-[10px] mt-0.5">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
