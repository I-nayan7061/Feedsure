import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useAuthRole } from '../../context/AuthRoleContext';
import { useOfflineSync } from '../../context/OfflineSyncContext';
import { 
  Sprout, 
  Wifi, 
  WifiOff, 
  RefreshCw, 
  Globe, 
  UserCheck, 
  Volume2, 
  AlertTriangle 
} from 'lucide-react';
import { LanguageCode, UserRole } from '../../types';

interface HeaderProps {
  onOpenRoleModal: () => void;
  onNavigate: (route: string) => void;
  currentRoute: string;
}

export const Header: React.FC<HeaderProps> = ({ onOpenRoleModal, onNavigate, currentRoute }) => {
  const { language, setLanguage, t, speakText } = useLanguage();
  const { role, userName, userLocation } = useAuthRole();
  const { isOnline, setIsOnlineManual, pendingSyncRecords, syncNow, isSyncing } = useOfflineSync();

  const handleSyncClick = async () => {
    const count = await syncNow();
    if (count > 0) {
      alert(`${t('sync_success_msg')} (${count})`);
    } else {
      alert(t('sync_up_to_date_msg'));
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-canvas-border px-4 lg:px-8 py-3 flex items-center justify-between shadow-subtle">
      {/* Brand & Subtitle */}
      <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('home')}>
        <div className="w-10 h-10 rounded-btn bg-brand-primary flex items-center justify-center text-white shadow-subtle">
          <Sprout className="w-6 h-6 text-brand-accent animate-pulse" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-xl tracking-tight text-content-primary">
              FeedSure<span className="text-brand-primary"> AI</span>
            </span>
            <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-bold bg-brand-light text-brand-dark rounded-full border border-brand-primary/20">
              SIH 26111
            </span>
          </div>
          <p className="text-[11px] text-content-secondary hidden md:block">
            {t('ministry_name')}
          </p>
        </div>
      </div>

      {/* Right Controls: Sync Status, Language, Role Switcher */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Offline / Online Sync Pill */}
        <div className="flex items-center">
          <button
            onClick={() => setIsOnlineManual(!isOnline)}
            title="Click to toggle simulated online/offline mode for testing"
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-colors ${
              isOnline
                ? 'bg-status-goodBg text-status-good border-status-good/30'
                : 'bg-status-warningBg text-status-warning border-status-warning/40'
            }`}
          >
            {isOnline ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{isOnline ? t('online_badge') : t('offline_badge')}</span>
          </button>

          {pendingSyncRecords.length > 0 && (
            <button
              onClick={handleSyncClick}
              disabled={isSyncing}
              className="ml-2 flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-status-warning text-white hover:bg-orange-600 transition shadow-subtle animate-bounce"
              title="Click to sync local offline tests"
            >
              <RefreshCw className={`w-3 h-3 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{pendingSyncRecords.length} {t('sync_status_pending')}</span>
            </button>
          )}
        </div>

        {/* Vernacular Language Switcher */}
        <div className="flex items-center bg-canvas-bg rounded-btn border border-canvas-border p-0.5">
          <Globe className="w-3.5 h-3.5 ml-1.5 text-content-secondary hidden sm:inline" />
          {(['en', 'mr', 'hi'] as LanguageCode[]).map((lang) => (
            <button
              key={lang}
              onClick={() => setLanguage(lang)}
              className={`px-2 py-0.5 text-xs font-semibold rounded transition ${
                language === lang
                  ? 'bg-brand-primary text-white shadow-xs'
                  : 'text-content-secondary hover:text-content-primary'
              }`}
            >
              {lang === 'en' ? 'EN' : lang === 'mr' ? 'मराठी' : 'हिंदी'}
            </button>
          ))}
        </div>

        {/* Demo Role Switcher Button */}
        <button
          onClick={onOpenRoleModal}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-btn bg-brand-light text-brand-dark hover:bg-brand-primary hover:text-white transition text-xs font-semibold border border-brand-primary/20 shadow-xs"
          title="Switch presentation role"
        >
          <UserCheck className="w-4 h-4" />
          <div className="text-left hidden md:block leading-tight">
            <div className="font-bold">{t(`role_${role.toLowerCase()}`) || role}</div>
            <div className="text-[10px] opacity-75">{userName.split(' ')[0]}</div>
          </div>
        </button>
      </div>
    </header>
  );
};
