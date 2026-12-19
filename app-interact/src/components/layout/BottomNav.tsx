import { AnimatePresence, motion } from 'motion/react';
import { AlertTriangle, ArrowDown, BookOpen, Pill, Settings, X } from 'lucide-react';

export type AppTab = 'search' | 'glossary' | 'interactions' | 'tools';

interface BottomNavProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  showQuickPill: boolean;
  prescriptionCount: number;
  onScrollToPrescription: () => void;
  onHideSearch: () => void;
}

export function BottomNav({
  activeTab,
  onSelectTab,
  showQuickPill,
  prescriptionCount,
  onScrollToPrescription,
  onHideSearch,
}: BottomNavProps) {
  return (
    <>
      {/* Floating Quick Navigation Pill when searching or viewing a drug card */}
      <AnimatePresence>
        {showQuickPill && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="fixed bottom-20 sm:bottom-24 left-3 right-3 max-w-md mx-auto z-[55] bg-slate-900/95 text-white backdrop-blur-xl px-3.5 py-2.5 rounded-2xl shadow-2xl border border-slate-700/80 flex items-center justify-between gap-2 pointer-events-auto touch-manipulation"
          >
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <span className="text-xs font-bold text-slate-200 truncate">
                Ordonnance :{' '}
                <span className="font-black text-emerald-400">{prescriptionCount}</span>{' '}
                {prescriptionCount > 1 ? 'molécules' : 'molécule'}
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={onScrollToPrescription}
                className="bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white text-[10px] font-black uppercase tracking-wider px-3 py-2 rounded-xl transition-all flex items-center gap-1 active:scale-95 shadow-sm min-h-[38px] touch-manipulation"
                title="Voir l'ordonnance active"
              >
                <span>Voir l'ordonnance</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={onHideSearch}
                className="bg-slate-800 hover:bg-slate-700 active:bg-slate-900 text-slate-300 hover:text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-2 rounded-xl transition-all border border-slate-700 flex items-center gap-1 active:scale-95 min-h-[38px] touch-manipulation"
                title="Fermer la recherche et la fiche"
              >
                <X className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Masquer</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Navigation - Floating & Elevated Bottom Bar */}
      <div className="fixed bottom-2 sm:bottom-5 left-2.5 right-2.5 max-w-lg mx-auto z-[60] touch-manipulation">
        <div className="glass-nav bg-white/95 backdrop-blur-2xl border border-slate-200/90 rounded-3xl p-1.5 shadow-[0_12px_40px_-5px_rgba(15,23,42,0.18)] pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))]">
          <nav className="flex items-center justify-between gap-1">
            <button
              onClick={() => onSelectTab('search')}
              className={`flex flex-col items-center justify-center flex-1 py-2.5 px-1 min-h-[48px] rounded-2xl transition-all duration-200 active:scale-95 touch-manipulation select-none ${
                activeTab === 'search'
                  ? 'bg-blue-50 text-blue-600 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Pill
                className={`w-5 h-5 mb-0.5 ${
                  activeTab === 'search' ? 'fill-blue-600/10 stroke-[2.5]' : ''
                }`}
              />
              <span className="text-[9px] font-black uppercase tracking-tight">Expertise</span>
            </button>
            <button
              onClick={() => onSelectTab('interactions')}
              className={`flex flex-col items-center justify-center flex-1 py-2.5 px-1 min-h-[48px] rounded-2xl transition-all duration-200 active:scale-95 touch-manipulation select-none ${
                activeTab === 'interactions'
                  ? 'bg-blue-50 text-blue-600 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <AlertTriangle
                className={`w-5 h-5 mb-0.5 ${
                  activeTab === 'interactions' ? 'fill-blue-600/10 stroke-[2.5]' : ''
                }`}
              />
              <span className="text-[9px] font-black uppercase tracking-tight">Risques</span>
            </button>
            <button
              onClick={() => onSelectTab('tools')}
              className={`flex flex-col items-center justify-center flex-1 py-2.5 px-1 min-h-[48px] rounded-2xl transition-all duration-200 active:scale-95 touch-manipulation select-none ${
                activeTab === 'tools'
                  ? 'bg-indigo-50 text-indigo-600 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Settings
                className={`w-5 h-5 mb-0.5 ${
                  activeTab === 'tools' ? 'text-indigo-600 stroke-[2.5]' : ''
                }`}
              />
              <span className="text-[9px] font-black uppercase tracking-tight">Outils</span>
            </button>
            <button
              onClick={() => onSelectTab('glossary')}
              className={`flex flex-col items-center justify-center flex-1 py-2.5 px-1 min-h-[48px] rounded-2xl transition-all duration-200 active:scale-95 touch-manipulation select-none ${
                activeTab === 'glossary'
                  ? 'bg-blue-50 text-blue-600 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <BookOpen
                className={`w-5 h-5 mb-0.5 ${
                  activeTab === 'glossary' ? 'fill-blue-600/10 stroke-[2.5]' : ''
                }`}
              />
              <span className="text-[9px] font-black uppercase tracking-tight">Aide</span>
            </button>
          </nav>
        </div>
      </div>
    </>
  );
}
