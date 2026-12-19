import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Activity,
  AlertTriangle,
  ChevronRight,
  Database,
  History,
  RefreshCw,
  Search,
  Settings,
} from 'lucide-react';
import { Drug } from '../../types';
import { MOCK_DRUGS } from '../../data/mockDrugs';
import { ANSM_RULES } from '../../data/ansmRules';
import { seedDatabase } from '../../services/dbService';
import { findDrugsMatchingRuleTarget } from '../../utils/clinicalUtils';
import { DbStatus } from '../../hooks/useDrugDatabase';
import { AdminPanel } from './AdminPanel';

interface InteractionsTabProps {
  drugs: Drug[];
  rules: any[];
  filteredRules: any[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  isAdmin: boolean;
  isAdminPanelOpen: boolean;
  onToggleAdminPanel: () => void;
  onSyncComplete: () => Promise<void>;
  onDbStatusChange: (status: DbStatus) => void;
  onDrugSaved: (drug: Drug) => void;
  onRuleSaved: (rule: any, deduplicator: (rules: any[]) => any[]) => void;
}

export function InteractionsTab({
  drugs,
  rules,
  filteredRules,
  searchQuery,
  onSearchChange,
  isAdmin,
  isAdminPanelOpen,
  onToggleAdminPanel,
  onSyncComplete,
  onDbStatusChange,
  onDrugSaved,
  onRuleSaved,
}: InteractionsTabProps) {
  const [expandedRule, setExpandedRule] = useState<number | null>(null);
  const [displayLimit, setDisplayLimit] = useState(50);

  const handleSyncDatabase = async () => {
    if (
      confirm(
        `Voulez-vous synchroniser la base ?\n\nDonnées locales:\n- ${MOCK_DRUGS.length} Molécules\n- ${ANSM_RULES.length} Règles\n\nCeci corrigera le décalage (actuellement ${rules.length} règles en ligne).`
      )
    ) {
      onDbStatusChange('syncing');
      const success = await seedDatabase(true);
      if (success) {
        await onSyncComplete();
        alert('✅ Base de données synchronisée avec succès !');
      } else {
        alert('❌ Erreur lors de la synchronisation. Vérifiez votre connexion.');
        onDbStatusChange('error');
      }
    }
  };

  return (
    <motion.div
      key="interactions"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-8"
    >
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          visible: { transition: { staggerChildren: 0.1 } },
        }}
        className="glass-panel bg-slate-50/60 backdrop-blur-md p-8 rounded-[2rem] border border-slate-200/50 relative overflow-hidden"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 relative z-10">
          <motion.div
            variants={{
              hidden: { opacity: 0, x: -20 },
              visible: { opacity: 1, x: 0 },
            }}
            className="flex items-center gap-4"
          >
            <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-red-500/10">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight leading-tight">
                Risques Cliniques
              </h2>
              <div className="flex items-center gap-4 mt-1">
                <p className="text-slate-500 text-xs font-medium">
                  Référentiel expert des interactions.
                </p>
                <div className="flex items-center gap-2 bg-slate-100 px-2 py-0.5 rounded-full">
                  <Database className="w-3 h-3 text-blue-500" />
                  <span className="text-[10px] font-bold text-slate-600 uppercase tracking-tighter">
                    {drugs.length} Molécules • {rules.length} Règles
                    {rules.length < 700 && (
                      <span
                        className="ml-1 text-amber-500 font-black animate-pulse"
                        title="Mise à jour disponible"
                      >
                        [*]
                      </span>
                    )}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, x: 20 },
              visible: { opacity: 1, x: 0 },
            }}
            className="flex flex-col sm:flex-row items-center gap-3 w-full md:max-w-md"
          >
            <div className="relative flex-1 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 w-3.5 h-3.5 group-focus-within:text-blue-500 transition-colors" />
              <input
                type="text"
                placeholder="Filtrer par molécule ou classe..."
                className="w-full bg-white border border-slate-100 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500/10 transition-all text-xs font-bold shadow-sm"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
              />
            </div>
            {isAdmin && (
              <div className="flex flex-wrap sm:flex-nowrap gap-2">
                <button
                  onClick={onToggleAdminPanel}
                  className={`flex items-center gap-2 px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg transition-all active:scale-95 whitespace-nowrap ${
                    isAdminPanelOpen
                      ? 'bg-indigo-600 text-white shadow-indigo-600/20'
                      : 'bg-slate-200 hover:bg-slate-300 text-slate-700 shadow-slate-200/10'
                  }`}
                >
                  <Settings className="w-3.5 h-3.5" />{' '}
                  {isAdminPanelOpen ? 'Fermer Éditeur' : 'Gérer Référentiel'}
                </button>
                <button
                  onClick={handleSyncDatabase}
                  className="flex items-center gap-2 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-600/20 transition-all active:scale-95 whitespace-nowrap"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Synchroniser
                </button>
              </div>
            )}
          </motion.div>
        </div>

        {/* Espace d'Administration du Référentiel */}
        <AnimatePresence>
          {isAdmin && isAdminPanelOpen && (
            <AdminPanel onDrugSaved={onDrugSaved} onRuleSaved={onRuleSaved} />
          )}
        </AnimatePresence>

        {/* Rules Catalog */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            visible: { transition: { staggerChildren: 0.05 } },
          }}
          className="grid grid-cols-1 gap-3 relative z-10"
        >
          {rules.length > 0 ? (
            <>
              {filteredRules.slice(0, displayLimit).map((rule, idx) => (
                <motion.div
                  key={idx}
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  className={`glass-card bg-slate-50/70 backdrop-blur-md border transition-all overflow-hidden rounded-2xl ${
                    expandedRule === idx
                      ? 'border-blue-200/60 shadow-lg shadow-blue-500/5'
                      : 'border-slate-200/40 hover:bg-slate-100/40'
                  }`}
                >
                  <button
                    onClick={() => setExpandedRule(expandedRule === idx ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4"
                  >
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-slate-800 text-sm tracking-tight mb-1">
                        {rule.targetA} / {rule.targetB}
                      </h4>
                      <div className="flex items-center gap-3">
                        <span
                          className={`text-[9px] font-black uppercase px-2 py-0.5 rounded ${
                            rule.constraintLevel === 'CI'
                              ? 'bg-red-500 text-white'
                              : rule.constraintLevel === 'ASDEC'
                                ? 'bg-orange-500 text-white'
                                : 'bg-slate-100 text-slate-400'
                          }`}
                        >
                          {rule.constraintLevel}
                        </span>
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                          {rule.type}
                        </span>
                      </div>
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 text-slate-300 transition-transform ${
                        expandedRule === idx ? 'rotate-90' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {expandedRule === idx && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="border-t border-slate-50 bg-slate-50/30 p-5"
                      >
                        <div className="space-y-4">
                          <p className="text-xs text-slate-600 leading-relaxed font-medium">
                            <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
                              Mécanisme
                            </span>
                            {rule.mechanism}
                          </p>

                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                                {rule.targetA}
                              </span>
                              <div className="flex flex-wrap gap-1">
                                {findDrugsMatchingRuleTarget(drugs, rule.targetA)
                                  .slice(0, 5)
                                  .map((d) => (
                                    <span
                                      key={d.id}
                                      className="text-[10px] font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-100"
                                    >
                                      {d.name}
                                    </span>
                                  ))}
                              </div>
                            </div>
                            <div className="space-y-1">
                              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                                {rule.targetB}
                              </span>
                              <div className="flex flex-wrap gap-1">
                                {findDrugsMatchingRuleTarget(drugs, rule.targetB)
                                  .slice(0, 5)
                                  .map((d) => (
                                    <span
                                      key={d.id}
                                      className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100"
                                    >
                                      {d.name}
                                    </span>
                                  ))}
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-white/60 rounded-xl border border-slate-200/30">
                            <p className="text-xs font-bold text-slate-900">{rule.recommendation}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
              {filteredRules.length > displayLimit && (
                <button
                  onClick={() => setDisplayLimit((prev) => prev + 50)}
                  className="w-full py-4 bg-slate-100/50 hover:bg-slate-200/50 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-400 transition-colors mt-4"
                >
                  Afficher plus ({filteredRules.length - displayLimit} restants)
                </button>
              )}
            </>
          ) : (
            <div className="col-span-full py-20 text-center">
              <RefreshCw className="w-10 h-10 text-slate-200 animate-spin mx-auto mb-4" />
              <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">
                Chargement du catalogue expert...
              </p>
            </div>
          )}
        </motion.div>
      </motion.div>

      <div className="bg-slate-900 p-12 rounded-[2.5rem] text-white border border-slate-800 shadow-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <h5 className="text-blue-400 font-black uppercase tracking-[0.3em] text-[10px]">
              Taxonomie des Risques
            </h5>
            <div className="space-y-8">
              <div className="flex gap-4 group">
                <div className="bg-white/5 p-3 rounded-2xl border border-white/10 group-hover:bg-blue-500/10 transition-colors">
                  <History className="w-5 h-5 text-slate-300 group-hover:text-blue-400" />
                </div>
                <div>
                  <p className="font-bold text-base tracking-tight">Pharmacocinétique</p>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed font-medium">
                    Altération de la concentration plasmatique par modification de l'absorption, du
                    métabolisme (CYP) ou de l'excrétion.
                  </p>
                </div>
              </div>
              <div className="flex gap-4 group">
                <div className="bg-white/5 p-3 rounded-2xl border border-white/10 group-hover:bg-emerald-500/10 transition-colors">
                  <Activity className="w-5 h-5 text-slate-300 group-hover:text-emerald-400" />
                </div>
                <div>
                  <p className="font-bold text-base tracking-tight">Pharmacodynamique</p>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed font-medium">
                    Modification de la réponse tissulaire (synergie ou antagonisme) sans changement
                    des concentrations.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h5 className="text-amber-400 font-black uppercase tracking-[0.3em] text-[10px]">
              Échelle de Contrainte
            </h5>
            <div className="grid grid-cols-1 gap-3">
              <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-red-500/30 transition-all group">
                <span className="text-xs font-black text-red-500 w-16 group-hover:scale-110 transition-transform">
                  CI
                </span>
                <span className="text-xs font-bold text-slate-200">Contre-indication</span>
              </div>
              <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-orange-500/30 transition-all group">
                <span className="text-xs font-black text-orange-500 w-16 group-hover:scale-110 transition-transform">
                  ASDEC
                </span>
                <span className="text-xs font-bold text-slate-200">Association déconseillée</span>
              </div>
              <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/30 transition-all group">
                <span className="text-xs font-black text-blue-500 w-16 group-hover:scale-110 transition-transform">
                  PE
                </span>
                <span className="text-xs font-bold text-slate-200">Précaution d'emploi</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
