import React, { useState, useEffect } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { AuthRoleProvider } from './context/AuthRoleContext';
import { OfflineSyncProvider } from './context/OfflineSyncContext';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { BottomNav } from './components/layout/BottomNav';
import { DemoRoleSwitcherModal } from './components/layout/DemoRoleSwitcherModal';

import { FarmerHome } from './pages/FarmerHome';
import { NewTestPage } from './pages/NewTestPage';
import { TestHistoryPage } from './pages/TestHistoryPage';
import { StorageMonitorPage } from './pages/StorageMonitorPage';
import { BatchPassportPage } from './pages/BatchPassportPage';
import { CooperativeAnalyticsPage } from './pages/CooperativeAnalyticsPage';
import { AdminSettingsPage } from './pages/AdminSettingsPage';

import { api, FALLBACK_SEED_TESTS } from './services/api';
import { TestRecord, BatchRecord, StorageUnit, AnalyticsSummary, FeedType } from './types';

const MainAppContent: React.FC = () => {
  const [currentRoute, setCurrentRoute] = useState<string>('home');
  const [selectedFeedType, setSelectedFeedType] = useState<FeedType>('Maize Silage');
  const [activePassportBatch, setActivePassportBatch] = useState<string | undefined>(undefined);
  const [isRoleModalOpen, setIsRoleModalOpen] = useState<boolean>(false);

  const [tests, setTests] = useState<TestRecord[]>(FALLBACK_SEED_TESTS);
  const [batches, setBatches] = useState<BatchRecord[]>([]);
  const [storageUnits, setStorageUnits] = useState<StorageUnit[]>([]);
  const [analytics, setAnalytics] = useState<AnalyticsSummary | null>(null);

  // Hash route listener (supports #passport?batch=BAT-MH-2026-001, #test, etc.)
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace(/^#\/?/, '');
      if (!hash) return;
      const [path, query] = hash.split('?');
      const validRoutes = ['home', 'test', 'history', 'storage', 'passport', 'analytics', 'admin'];
      if (validRoutes.includes(path)) {
        setCurrentRoute(path);
      }
      if (query) {
        const params = new URLSearchParams(query);
        const batch = params.get('batch');
        if (batch) setActivePassportBatch(batch);
      }
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  // Load initial data and merge local storage tests
  const loadData = async () => {
    const fetchedTests = await api.getTests();
    
    // Read offline / local tests
    let localTests: TestRecord[] = [];
    try {
      const stored = localStorage.getItem('feedsure_local_tests_v1');
      if (stored) {
        localTests = JSON.parse(stored);
      }
    } catch (e) {
      console.warn('Failed reading localStorage tests', e);
    }

    const testPool = fetchedTests && fetchedTests.length > 0 ? fetchedTests : FALLBACK_SEED_TESTS;
    const combined = [...localTests];
    const seen = new Set(localTests.map(t => t.sample_id || t.id));
    for (const t of testPool) {
      const key = t.sample_id || t.id;
      if (!seen.has(key)) {
        combined.push(t);
        seen.add(key);
      }
    }
    setTests(combined);

    const fetchedBatches = await api.getBatches();
    setBatches(fetchedBatches);

    const fetchedStorage = await api.getStorageUnits();
    setStorageUnits(fetchedStorage);

    const fetchedAnalytics = await api.getAnalyticsSummary();
    setAnalytics(fetchedAnalytics);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleTestComplete = (newTest: TestRecord) => {
    setTests(prev => {
      const updated = [newTest, ...prev.filter(t => (t.sample_id || t.id) !== (newTest.sample_id || newTest.id))];
      try {
        localStorage.setItem('feedsure_local_tests_v1', JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });
    // update analytics
    api.getAnalyticsSummary().then(setAnalytics);
  };

  const handleNavigate = (route: string, feedType?: FeedType) => {
    setCurrentRoute(route);
    window.location.hash = `#${route}`;
    if (feedType) {
      setSelectedFeedType(feedType);
    }
  };

  const recentTest = tests[0] || null;

  return (
    <div className="min-h-screen bg-canvas-bg flex flex-col text-content-primary">
      {/* Top Application Header */}
      <Header
        onOpenRoleModal={() => setIsRoleModalOpen(true)}
        onNavigate={(route) => handleNavigate(route)}
        currentRoute={currentRoute}
      />

      {/* Main Body with Sidebar + Content */}
      <div className="flex-1 flex overflow-hidden">
        <Sidebar currentRoute={currentRoute} onNavigate={(route) => handleNavigate(route)} />

        <main className="flex-1 overflow-y-auto p-3 sm:p-6 lg:p-8 pb-24 lg:pb-8">
          {currentRoute === 'home' && (
            <FarmerHome 
              onNavigate={handleNavigate} 
              recentTest={recentTest} 
              storageUnits={storageUnits}
            />
          )}

          {currentRoute === 'test' && (
            <NewTestPage 
              initialFeedType={selectedFeedType}
              onTestComplete={handleTestComplete} 
              onNavigate={(route) => handleNavigate(route)}
            />
          )}

          {currentRoute === 'history' && (
            <TestHistoryPage 
              tests={tests} 
              onSelectTest={() => {}}
            />
          )}

          {currentRoute === 'storage' && (
            <StorageMonitorPage 
              units={storageUnits} 
              onRefresh={loadData}
            />
          )}

          {currentRoute === 'passport' && (
            <BatchPassportPage 
              batches={batches}
              initialBatchId={activePassportBatch}
            />
          )}

          {currentRoute === 'analytics' && analytics && (
            <CooperativeAnalyticsPage 
              analytics={analytics}
            />
          )}

          {currentRoute === 'admin' && (
            <AdminSettingsPage />
          )}
        </main>
      </div>

      {/* Bottom Nav for Mobile */}
      <BottomNav currentRoute={currentRoute} onNavigate={(route) => handleNavigate(route)} />

      {/* Stakeholder Demo Role Switcher Modal */}
      <DemoRoleSwitcherModal
        isOpen={isRoleModalOpen}
        onClose={() => setIsRoleModalOpen(false)}
      />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AuthRoleProvider>
        <OfflineSyncProvider>
          <MainAppContent />
        </OfflineSyncProvider>
      </AuthRoleProvider>
    </LanguageProvider>
  );
};

export default App;
