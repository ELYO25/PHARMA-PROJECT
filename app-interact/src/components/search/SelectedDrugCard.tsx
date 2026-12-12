import { useMemo } from 'react';
import { motion } from 'motion/react';
import { Activity, Check, ChevronRight, Database, Plus, Sparkles, X } from 'lucide-react';
import { Drug, Role } from '../../types';
import { findDrugsMatchingClass, isDrugInPrescription } from '../../utils/clinicalUtils';

interface SelectedDrugCardProps {
  selectedDrug: Drug;
  drugs: Drug[];
  prescription: Drug[];
  isAiDiscovering: boolean;
  onDiscoverWithAi: (drugName: string) => void;
  onSelectDrug: (drug: Drug) => void;
  onAddToPrescription: (drug: Drug) => void;
  onScrollToPrescription: () => void;
  onClose: () => void;
}

export function SelectedDrugCard({
  selectedDrug,
  drugs,
  prescription,
  isAiDiscovering,
  onDiscoverWithAi,
  onSelectDrug,
  onAddToPrescription,
  onScrollToPrescription,
  onClose,
}: SelectedDrugCardProps) {
  const isCategory = (selectedDrug as any).entityType === 'category';
  const inPrescription = isDrugInPrescription(prescription, selectedDrug);

  const matchedMolecules = useMemo(() => {
    if (!isCategory) return [];
    return findDrugsMatchingClass(drugs, selectedDrug.name);
  }, [isCategory, drugs, selectedDrug.name]);

  const substrates = selectedDrug.interactions.filter((i) => i.role === Role.SUBSTRATE);
  const inhibitors = selectedDrug.interactions.filter((i) => i.role === Role.INHIBITOR);
  const inducers = selectedDrug.interactions.filter((i) => i.role === Role.INDUCER);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden"
    >
      <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/50">
        <div>
          <h3 className="text-xl font-bold text-slate-900 uppercase tracking-tight">
            {selectedDrug.name}
          </h3>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">
            {selectedDrug.classes.join(' • ')}
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
          <button
            onClick={() => onDiscoverWithAi(selectedDrug.name)}
            disabled={isAiDiscovering}
            className="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200/80 px-3 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-1.5 active:scale-95 disabled:opacity-50"
            title="Réanalyser le profil métabolique avec l'IA Gemini"
          >
            <Sparkles
              className={`w-3.5 h-3.5 text-indigo-600 ${isAiDiscovering ? 'animate-spin' : ''}`}
            />
            <span>{isAiDiscovering ? 'Analyse...' : 'Découvrir IA'}</span>
          </button>

          {prescription.length > 0 && (
            <button
              onClick={onScrollToPrescription}
              className="bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 px-3.5 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-1.5 active:scale-95"
              title="Accéder à l'ordonnance active"
            >
              <Activity className="w-3.5 h-3.5 text-blue-600" />
              <span>Voir ordonnance ({prescription.length})</span>
            </button>
          )}

          <button
            onClick={() => onAddToPrescription(selectedDrug)}
            className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 transition-all active:scale-95 ${
              inPrescription
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
                : 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm'
            }`}
          >
            {inPrescription ? (
              <Check className="w-3.5 h-3.5 stroke-[3]" />
            ) : (
              <Plus className="w-3.5 h-3.5" />
            )}
            {inPrescription ? 'Ajouté' : 'Ajouter'}
          </button>

          <button
            onClick={onClose}
            className="px-3 py-2 text-slate-500 hover:text-slate-800 bg-white hover:bg-slate-100 rounded-xl border border-slate-200 shadow-sm text-[10px] font-black uppercase tracking-wider flex items-center gap-1 transition-all active:scale-95"
            title="Fermer cette fiche"
          >
            <X className="w-4 h-4" />
            <span className="hidden sm:inline">Fermer la fiche</span>
          </button>
        </div>
      </div>

      <div className="p-6 space-y-8">
        {/* Category Details View */}
        {isCategory && (
          <div className="bg-blue-50/30 p-5 rounded-3xl border border-blue-100">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-blue-600 mb-4 flex items-center gap-2">
              <Database className="w-4 h-4" /> Molécules rattachées au référentiel
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {matchedMolecules.length > 0 ? (
                matchedMolecules.map((mole) => {
                  const moleInPrescription = isDrugInPrescription(prescription, mole);
                  return (
                    <div
                      key={mole.id}
                      className="flex items-center justify-between bg-white p-3 rounded-xl border border-slate-100 group/item hover:border-blue-300 transition-colors"
                    >
                      <span className="text-xs font-bold text-slate-700">{mole.name}</span>
                      <div className="flex gap-1">
                        <button
                          onClick={() => onSelectDrug(mole)}
                          className="text-slate-400 hover:text-blue-600 p-1.5 rounded-lg hover:bg-blue-50 transition-colors"
                          title="Voir le profil"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onAddToPrescription(mole)}
                          className={`p-1.5 rounded-lg transition-all active:scale-90 ${
                            moleInPrescription
                              ? 'bg-emerald-500 text-white'
                              : 'text-blue-600 hover:bg-blue-600 hover:text-white'
                          }`}
                          title={moleInPrescription ? "Déjà dans l'ordonnance" : 'Ajouter'}
                        >
                          {moleInPrescription ? (
                            <Check className="w-4 h-4 stroke-[2.5]" />
                          ) : (
                            <Plus className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="text-[10px] text-slate-400 italic col-span-full py-4 text-center">
                  Aucune molécule directe trouvée pour cette classe.
                </p>
              )}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-8">
          <div className="grid grid-cols-1 gap-6">
            <div className="space-y-3">
              <h4 className="text-[9px] font-black uppercase tracking-widest text-slate-300">
                Métabolisme
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {substrates.map((i, idx) => (
                  <span
                    key={idx}
                    className="bg-slate-50 text-slate-700 text-[11px] font-bold px-2 py-1 rounded-lg border border-slate-100"
                  >
                    {i.cypName}
                  </span>
                ))}
                {substrates.length === 0 && (
                  <span className="text-[10px] text-slate-300 italic">Aucun substrat majeur</span>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-[9px] font-black uppercase tracking-widest text-slate-300">
                Inhibition
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {inhibitors.map((i, idx) => (
                  <span
                    key={idx}
                    className="bg-red-50/50 text-red-600 text-[11px] font-bold px-2 py-1 rounded-lg border border-red-100/50"
                  >
                    {i.cypName}
                  </span>
                ))}
                {inhibitors.length === 0 && (
                  <span className="text-[10px] text-slate-300 italic">
                    Aucun inhibiteur majeur
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-[9px] font-black uppercase tracking-widest text-slate-300">
                Induction
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {inducers.map((i, idx) => (
                  <span
                    key={idx}
                    className="bg-blue-50/50 text-blue-600 text-[11px] font-bold px-2 py-1 rounded-lg border border-blue-100/50"
                  >
                    {i.cypName}
                  </span>
                ))}
                {inducers.length === 0 && (
                  <span className="text-[10px] text-slate-300 italic">Aucun inducteur majeur</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
