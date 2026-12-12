import { useState, useMemo, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Capacitor } from '@capacitor/core';
import { App as CapApp } from '@capacitor/app';
import { CytoType, Drug, Role, Strength } from './types';
import { discoverDrugProfile } from './services/geminiService';
import { computeCockcroftGault } from './utils/clinicalUtils';
import { useDrugDatabase } from './hooks/useDrugDatabase';
import { usePrescription } from './hooks/usePrescription';
import { useDrugSearch } from './hooks/useDrugSearch';
import { BackgroundDecor } from './components/layout/BackgroundDecor';
import { AddedToast } from './components/layout/AddedToast';
import { AppTab, BottomNav } from './components/layout/BottomNav';
import { SearchSection } from './components/search/SearchSection';
import { SearchResults } from './components/search/SearchResults';
import { SelectedDrugCard } from './components/search/SelectedDrugCard';
import { ActivePrescriptionSection } from './components/search/ActivePrescriptionSection';
import { CategoryExplorer } from './components/search/CategoryExplorer';
import { InteractionsTab } from './components/interactions/InteractionsTab';
import { GlossaryTab } from './components/glossary/GlossaryTab';
import { ToolsTab } from './components/tools/ToolsTab';
import { AiAssistantModal } from './components/modals/AiAssistantModal';
import { AppModals, AppUpdateItem } from './components/modals/AppModals';

const APP_UPDATES: AppUpdateItem[] = [
  {
    id: 1,
    date: '18 Mai 2026',
    title: 'Database v55.0 LEGACY PRO',
    desc: 'RÉFÉRENTIEL OPTIMISÉ : 1220 molécules et 1220 règles validées. Réorganisation majeure des Diurétiques, Bêta-bloquants et Cardiologies spécialisées.',
    type: 'clinical',
  },
  {
    id: 2,
    date: '18 Mai 2026',
    title: 'Database v50.0 LEGACY',
    desc: 'MILESTONE HISTORIQUE : 1200 molécules et 1200 règles validées. Référentiel complet incluant Neurologie experte (Migraine, SEP, Epilepsie) et nouvelles Dermatologies.',
    type: 'clinical',
  },
  {
    id: 3,
    date: '18 Mai 2026',
    title: 'Database v45.0 WORLD CLASS',
    desc: "RÉFÉRENTIEL EXPERT : 1150 molécules et 1170 règles de sécurité. Focus majeur sur l'Oncologie ciblée (TIKI, CDK4/6), l'Ophtalmologie et les maladies métaboliques rares.",
    type: 'clinical',
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('search');
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [isNative, setIsNative] = useState(false);

  // Modal & Admin UI States
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);
  const [showInstallGuide, setShowInstallGuide] = useState(false);
  const [showUpdates, setShowUpdates] = useState(false);
  const [isAiChatOpen, setIsAiChatOpen] = useState(false);
  const [isAiDiscovering, setIsAiDiscovering] = useState(false);

  // Favorites persisted locally
  const [favorites, setFavorites] = useState<string[]>(() =>
    JSON.parse(localStorage.getItem('app_favorites') || '[]')
  );

  // Renal Clearance States
  const [cgAge, setCgAge] = useState<string>('65');
  const [cgWeight, setCgWeight] = useState<string>('70');
  const [cgCreatinine, setCgCreatinine] = useState<string>('95');
  const [cgGender, setCgGender] = useState<'male' | 'female'>('male');

  const cgClearance = useMemo(
    () => computeCockcroftGault(cgAge, cgWeight, cgCreatinine, cgGender),
    [cgAge, cgWeight, cgCreatinine, cgGender]
  );

  // Core Domain Hooks
  const { drugs, setDrugs, rules, setRules, setDbStatus, isAdmin, initDb } =
    useDrugDatabase(isOnline);

  const {
    prescription,
    interactions,
    activeRedundancies,
    aiInteractions,
    isAnalyzingAI,
    addedToast,
    setAddedToast,
    highlightPrescription,
    addToPrescription,
    removeFromPrescription,
    clearPrescription,
    loadExamplePrescription,
    handleAIAnalysis,
    handleCopyReport,
    handleDownloadReport,
  } = usePrescription(drugs, rules, cgClearance, isOnline);

  const {
    searchQuery,
    setSearchQuery,
    selectedDrug,
    setSelectedDrug,
    filteredDrugs,
    drugSuggestions,
    filteredRules,
  } = useDrugSearch(drugs, rules, activeTab);

  // Online / Offline listeners & Capacitor detection
  useEffect(() => {
    setIsNative(Capacitor.isNativePlatform());
  }, []);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Persist favorites
  useEffect(() => {
    localStorage.setItem('app_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = useCallback((drugName: string) => {
    setFavorites((prev) =>
      prev.includes(drugName)
        ? prev.filter((name) => name !== drugName)
        : [...prev, drugName]
    );
  }, []);

  // Mobile native hardware back button handler
  useEffect(() => {
    if (!isNative) return;
    let backButtonListener: any = null;

    const registerBackButton = async () => {
      backButtonListener = await CapApp.addListener('backButton', () => {
        if (isAiChatOpen) {
          setIsAiChatOpen(false);
        } else if (isAdminPanelOpen) {
          setIsAdminPanelOpen(false);
        } else if (selectedDrug) {
          setSelectedDrug(null);
        } else if (showUpdates) {
          setShowUpdates(false);
        } else if (showInstallGuide) {
          setShowInstallGuide(false);
        } else if (activeTab !== 'search') {
          setActiveTab('search');
        } else {
          CapApp.exitApp();
        }
      });
    };

    registerBackButton();

    return () => {
      if (backButtonListener) {
        backButtonListener.remove();
      }
    };
  }, [
    isNative,
    isAiChatOpen,
    isAdminPanelOpen,
    selectedDrug,
    showUpdates,
    showInstallGuide,
    activeTab,
    setSelectedDrug,
  ]);

  const scrollToPrescription = useCallback(
    (closeSearchAndDrug = false) => {
      if (closeSearchAndDrug) {
        setSelectedDrug(null);
        setSearchQuery('');
      }
      setTimeout(() => {
        const el = document.getElementById('ordonnance-active');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 50);
    },
    [setSelectedDrug, setSearchQuery]
  );

  const handleDiscoverDrugWithAi = useCallback(
    async (drugName: string) => {
      if (!drugName || isAiDiscovering) return;
      setIsAiDiscovering(true);
      try {
        const discovered = await discoverDrugProfile(drugName);
        if (discovered && discovered.name) {
          const fullDrug: Drug = {
            id: discovered.id || drugName.toLowerCase().replace(/\s+/g, '_'),
            name: discovered.name,
            classes: discovered.classes || ['Classe IA'],
            interactions: (discovered.interactions || []).map((i: any) => ({
              cypName: i.cypName as CytoType,
              role: i.role as Role,
              strength: i.strength as Strength,
              hasActiveMetabolite: i.hasActiveMetabolite,
            })),
          };
          setSelectedDrug(fullDrug);
          setDrugs((prev) => {
            if (prev.some((d) => d.name.toLowerCase() === fullDrug.name.toLowerCase())) {
              return prev;
            }
            return [...prev, fullDrug];
          });
        }
      } catch (err: any) {
        alert(
          `Erreur d'analyse IA pour "${drugName}" : ${
            err.message || 'Impossible de charger la molécule'
          }`
        );
      } finally {
        setIsAiDiscovering(false);
      }
    },
    [isAiDiscovering, setSelectedDrug, setDrugs]
  );

  return (
    <div className="h-full flex flex-col bg-transparent font-sans text-slate-800 transition-colors duration-300 relative overflow-hidden">
      <AddedToast
        toast={addedToast}
        onClose={() => setAddedToast(null)}
        onViewPrescription={() => scrollToPrescription(false)}
      />

      <BackgroundDecor isOnline={isOnline} />

      {/* Main Content Area */}
      <div className="flex-1 scroll-container">
        <main className="max-w-5xl mx-auto p-4 sm:p-6 pb-40 sm:pb-44">
          <AnimatePresence mode="wait">
            {activeTab === 'search' ? (
              <motion.div
                key="search"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <SearchSection
                  searchQuery={searchQuery}
                  onSearchChange={(val) => {
                    setSearchQuery(val);
                    if (selectedDrug) setSelectedDrug(null);
                  }}
                  selectedDrug={selectedDrug}
                  onSelectDrug={setSelectedDrug}
                  drugSuggestions={drugSuggestions}
                />

                {searchQuery && !selectedDrug && (
                  <SearchResults
                    searchQuery={searchQuery}
                    filteredDrugs={filteredDrugs}
                    prescription={prescription}
                    favorites={favorites}
                    onToggleFavorite={toggleFavorite}
                    onSelectDrug={setSelectedDrug}
                    onAddToPrescription={addToPrescription}
                    onScrollToPrescription={() => scrollToPrescription(false)}
                    onClearSearch={() => setSearchQuery('')}
                  />
                )}

                {selectedDrug && (
                  <SelectedDrugCard
                    selectedDrug={selectedDrug}
                    drugs={drugs}
                    prescription={prescription}
                    isAiDiscovering={isAiDiscovering}
                    onDiscoverWithAi={handleDiscoverDrugWithAi}
                    onSelectDrug={setSelectedDrug}
                    onAddToPrescription={addToPrescription}
                    onScrollToPrescription={() => scrollToPrescription(false)}
                    onClose={() => setSelectedDrug(null)}
                  />
                )}

                <ActivePrescriptionSection
                  prescription={prescription}
                  interactions={interactions}
                  activeRedundancies={activeRedundancies}
                  aiInteractions={aiInteractions}
                  isAnalyzingAI={isAnalyzingAI}
                  highlightPrescription={highlightPrescription}
                  onRemoveDrug={removeFromPrescription}
                  onClearPrescription={clearPrescription}
                  onLoadExample={loadExamplePrescription}
                  onRunAIAnalysis={handleAIAnalysis}
                  onCopyReport={handleCopyReport}
                  onDownloadReport={handleDownloadReport}
                />

                {!searchQuery && !selectedDrug && (
                  <CategoryExplorer onSelectCategory={setSelectedDrug} />
                )}
              </motion.div>
            ) : activeTab === 'interactions' ? (
              <InteractionsTab
                drugs={drugs}
                rules={rules}
                filteredRules={filteredRules}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                isAdmin={isAdmin}
                isAdminPanelOpen={isAdminPanelOpen}
                onToggleAdminPanel={() => setIsAdminPanelOpen((prev) => !prev)}
                onSyncComplete={() => initDb()}
                onDbStatusChange={setDbStatus}
                onDrugSaved={(newDrug) =>
                  setDrugs((prev) => [...prev.filter((d) => d.id !== newDrug.id), newDrug])
                }
                onRuleSaved={(newRule, deduplicator) =>
                  setRules((prev) => deduplicator([...prev, newRule]))
                }
              />
            ) : activeTab === 'glossary' ? (
              <GlossaryTab />
            ) : (
              <ToolsTab
                cgAge={cgAge}
                cgWeight={cgWeight}
                cgCreatinine={cgCreatinine}
                cgGender={cgGender}
                cgClearance={cgClearance}
                prescription={prescription}
                onAgeChange={setCgAge}
                onWeightChange={setCgWeight}
                onCreatinineChange={setCgCreatinine}
                onGenderChange={setCgGender}
              />
            )}
          </AnimatePresence>
        </main>

        <AppModals
          showInstallGuide={showInstallGuide}
          onCloseInstallGuide={() => setShowInstallGuide(false)}
          showUpdates={showUpdates}
          onCloseUpdates={() => setShowUpdates(false)}
          updates={APP_UPDATES}
        />

        <footer className="bg-white border-t border-slate-100 py-10 px-4 mb-24">
          <div className="max-w-5xl mx-auto flex flex-col items-center text-center space-y-4">
            <p className="text-[10px] text-slate-400 max-w-lg leading-relaxed uppercase tracking-wider font-semibold">
              Aide à la prescription basée sur ANSM & HUG. L'expertise clinique humaine prévaut sur
              toute donnée automatisée.
            </p>
            <div className="text-[8px] font-black text-slate-300 tracking-[0.3em] uppercase">
              © 2026 Pharmacopée Numérique
            </div>
          </div>
        </footer>
      </div>

      <AiAssistantModal
        isOpen={isAiChatOpen}
        onOpen={() => setIsAiChatOpen(true)}
        onClose={() => setIsAiChatOpen(false)}
        prescription={prescription}
      />

      <BottomNav
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        showQuickPill={activeTab === 'search' && Boolean(searchQuery || selectedDrug)}
        prescriptionCount={prescription.length}
        onScrollToPrescription={() => scrollToPrescription(false)}
        onHideSearch={() => {
          setSelectedDrug(null);
          setSearchQuery('');
        }}
      />
    </div>
  );
}
