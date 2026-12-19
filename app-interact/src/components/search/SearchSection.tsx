import { Search, X } from 'lucide-react';
import { Drug } from '../../types';

interface SearchSectionProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedDrug: Drug | null;
  onSelectDrug: (drug: Drug) => void;
  drugSuggestions: Drug[];
}

export function SearchSection({
  searchQuery,
  onSearchChange,
  selectedDrug,
  onSelectDrug,
  drugSuggestions,
}: SearchSectionProps) {
  return (
    <section className="glass-panel page-reveal bg-slate-50/70 backdrop-blur-md rounded-3xl sm:rounded-[2.5rem] p-4 sm:p-8 text-center relative overflow-hidden border border-slate-200/60 shadow-sm transition-all">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(59,130,246,0.08),transparent_70%)] pointer-events-none" />
      <div className="relative z-10 max-w-xl mx-auto">
        <h2 className="text-xl sm:text-3xl font-bold mb-1 sm:mb-2 tracking-tight text-slate-900 leading-tight">
          Expertise <span className="text-blue-600">Pharmaceutique</span>
        </h2>
        <p className="text-slate-500 text-[11px] sm:text-sm mb-4 sm:mb-6 font-medium">
          Référentiel certifié ANSM & HUG
        </p>

        <div className="relative group mx-auto">
          <div className="absolute -inset-2 bg-gradient-to-r from-blue-600/10 to-indigo-600/10 rounded-[2rem] blur-xl opacity-0 group-focus-within:opacity-100 transition duration-500" />
          <div className="relative">
            <Search className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 transition-colors group-focus-within:text-blue-600 pointer-events-none" />
            <input
              type="text"
              placeholder="Rechercher une molécule ou classe..."
              className="w-full bg-[#f8fafc] border border-slate-200 text-slate-900 rounded-2xl sm:rounded-[1.5rem] py-3.5 sm:py-4 pl-11 sm:pl-14 pr-11 sm:pr-12 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all text-base font-bold shadow-sm placeholder:text-slate-400 placeholder:font-normal"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-full transition-all active:scale-90 touch-manipulation"
                title="Effacer la recherche"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Suggestions Rapid Access */}
        {!searchQuery && !selectedDrug && (
          <div className="mt-3 sm:mt-4 flex flex-wrap justify-center gap-1.5 sm:gap-2">
            <span className="w-full text-[9px] font-black uppercase tracking-widest text-slate-400 mb-0.5">
              Accès Rapide
            </span>
            {drugSuggestions.map((drug) => (
              <button
                key={drug.id}
                onClick={() => onSelectDrug(drug)}
                className="bg-[#f1f5f9] hover:bg-blue-50 text-slate-700 px-3 py-1.5 rounded-xl text-[10px] sm:text-[11px] font-black uppercase tracking-tight border border-slate-200/80 transition-all active:scale-95 touch-manipulation"
              >
                {drug.name}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
