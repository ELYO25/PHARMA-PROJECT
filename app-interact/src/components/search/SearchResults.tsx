import { useMemo } from 'react';
import { motion } from 'motion/react';
import { Activity, Check, ChevronRight, Database, Plus, Search, Star, X } from 'lucide-react';
import { Drug } from '../../types';
import { isDrugInPrescription, normalizeUpper, SearchableEntity } from '../../utils/clinicalUtils';

interface SearchResultsProps {
  searchQuery: string;
  filteredDrugs: SearchableEntity[];
  prescription: Drug[];
  favorites: string[];
  onToggleFavorite: (drugName: string) => void;
  onSelectDrug: (drug: Drug) => void;
  onAddToPrescription: (drug: Drug) => void;
  onScrollToPrescription: () => void;
  onClearSearch: () => void;
}

export function SearchResults({
  searchQuery,
  filteredDrugs,
  prescription,
  favorites,
  onToggleFavorite,
  onSelectDrug,
  onAddToPrescription,
  onScrollToPrescription,
  onClearSearch,
}: SearchResultsProps) {
  const groupedResults = useMemo(() => {
    const groups = new Map<string, SearchableEntity[]>();
    const queryNormalized = normalizeUpper(searchQuery);

    filteredDrugs.forEach((item) => {
      if (item.entityType === 'category') {
        if (!groups.has(item.name)) groups.set(item.name, []);
      } else {
        const groupLabel =
          item.classes.find((c) => normalizeUpper(c).includes(queryNormalized)) ||
          item.classes[0] ||
          'Autres Molécules';

        if (!groups.has(groupLabel)) groups.set(groupLabel, []);
        groups.get(groupLabel)!.push(item);
      }
    });

    return Array.from(groups.entries());
  }, [filteredDrugs, searchQuery]);

  return (
    <div className="grid gap-6" id="search-results">
      <div className="space-y-4">
        {/* Search Header */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-2 mb-2"
        >
          <div className="flex items-center gap-2">
            <Database className="w-4 h-4 text-blue-600" />
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600">
              Résultats de recherche
            </h4>
          </div>
          <div className="flex items-center gap-2">
            {prescription.length > 0 && (
              <button
                onClick={onScrollToPrescription}
                className="bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200/80 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 transition-all active:scale-95 shadow-sm"
              >
                <Activity className="w-3.5 h-3.5 text-blue-600" />
                Voir l'ordonnance ({prescription.length})
              </button>
            )}
            <button
              onClick={onClearSearch}
              className="bg-slate-100 hover:bg-slate-200/80 text-slate-600 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider flex items-center gap-1 transition-all active:scale-95"
            >
              <X className="w-3.5 h-3.5" /> Fermer la recherche
            </button>
          </div>
        </motion.div>

        {filteredDrugs.length > 0 ? (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.05 } },
            }}
            className="space-y-6"
          >
            {groupedResults.map(([className, molecules]) => (
              <div key={className} className="space-y-2">
                <div className="flex items-center gap-3 px-2 mb-3">
                  <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
                  <span className="text-[9px] font-black uppercase tracking-[0.2em] text-blue-500 whitespace-nowrap bg-blue-50/50 px-3 py-1 rounded-full border border-blue-100/50">
                    {className}
                  </span>
                  <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
                </div>

                <div className="grid gap-2">
                  {molecules.length > 0 ? (
                    molecules.map((drug) => {
                      const inPrescription = isDrugInPrescription(prescription, drug);
                      const isFav = favorites.includes(drug.name);
                      return (
                        <motion.div
                          key={drug.id}
                          variants={{
                            hidden: { opacity: 0, y: 10 },
                            visible: { opacity: 1, y: 0 },
                          }}
                          whileHover={{
                            scale: 1.01,
                            boxShadow: '0 10px 25px -5px rgba(59, 130, 246, 0.1)',
                          }}
                          className="glass-card bg-white border border-slate-100 p-1.5 rounded-2xl flex items-center justify-between hover:border-blue-400 transition-all group shadow-sm shadow-blue-900/[0.03]"
                        >
                          <div className="flex items-center gap-2 flex-1">
                            <button
                              onClick={() => onToggleFavorite(drug.name)}
                              className={`p-2 rounded-xl transition-all ${
                                isFav
                                  ? 'bg-amber-50 text-amber-500'
                                  : 'text-slate-300 hover:bg-slate-50'
                              }`}
                            >
                              <Star className={`w-4 h-4 ${isFav ? 'fill-amber-500' : ''}`} />
                            </button>
                            <button
                              onClick={() => onSelectDrug(drug as Drug)}
                              className="flex-1 flex items-center justify-between p-2 text-left"
                            >
                              <div>
                                <div className="flex items-center gap-2 mb-0.5">
                                  <span className="font-bold text-sm text-slate-800">{drug.name}</span>
                                  <span
                                    className={`text-[7px] font-black uppercase px-2 py-0.5 rounded-md ${
                                      drug.entityType === 'drug'
                                        ? 'bg-blue-50 text-blue-500 border border-blue-100/50'
                                        : 'bg-slate-100 text-slate-400 border border-slate-200/50'
                                    }`}
                                  >
                                    {drug.entityType === 'drug' ? 'Molécule' : 'Classe'}
                                  </span>
                                </div>
                                {drug.classes.length > 0 && drug.entityType === 'drug' && (
                                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest truncate max-w-[200px]">
                                    {drug.classes.join(' • ')}
                                  </p>
                                )}
                              </div>
                              <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-blue-500 transition-colors" />
                            </button>
                          </div>
                          <button
                            onClick={() => onAddToPrescription(drug as Drug)}
                            className={`p-2.5 rounded-xl transition-all mr-1 active:scale-90 flex items-center justify-center ${
                              inPrescription
                                ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20'
                                : 'bg-[#f1f5f9] hover:bg-blue-600 hover:text-white text-slate-600'
                            }`}
                            title={
                              inPrescription
                                ? "Déjà dans l'ordonnance"
                                : "Ajouter à l'ordonnance"
                            }
                          >
                            {inPrescription ? (
                              <Check className="w-5 h-5 stroke-[2.5]" />
                            ) : (
                              <Plus className="w-5 h-5" />
                            )}
                          </button>
                        </motion.div>
                      );
                    })
                  ) : (
                    <button
                      onClick={() =>
                        onSelectDrug({
                          id: `temp-${className}`,
                          name: className,
                          classes: [className],
                          interactions: [],
                          entityType: 'category',
                        } as any)
                      }
                      className="w-full py-4 bg-slate-50/50 border border-dashed border-slate-200 rounded-2xl group hover:border-blue-300 transition-all"
                    >
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest group-hover:text-blue-500 transition-colors">
                        Voir les molécules de la classe {className}
                      </p>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </motion.div>
        ) : (
          <div className="glass-panel text-center py-16 text-slate-500 bg-white rounded-[2.5rem] border border-dashed border-slate-200 shadow-inner">
            <div className="w-14 h-14 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3">
              <Search className="w-6 h-6 text-slate-300" />
            </div>
            <p className="font-black text-base text-slate-900">Aucun résultat trouvé.</p>
            <p className="text-xs mt-1 text-slate-400 max-w-[220px] mx-auto uppercase tracking-widest font-bold">
              Vérifiez l'orthographe ou essayez un autre nom.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
