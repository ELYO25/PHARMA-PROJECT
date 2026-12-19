import { motion } from 'motion/react';
import { Activity, Database, ShieldCheck } from 'lucide-react';

export function GlossaryTab() {
  return (
    <motion.div
      key="glossary"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="glass-panel bg-slate-50/60 backdrop-blur-md rounded-[2rem] border border-slate-200/50 p-8 shadow-sm space-y-8 transition-all"
    >
      <div className="flex items-center gap-3 border-b border-slate-50 pb-6">
        <Activity className="w-5 h-5 text-blue-600" />
        <h2 className="text-xl font-bold tracking-tight">Glossaire Médical</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
        <div className="space-y-4">
          <div className="glass-card p-5 rounded-2xl border border-slate-200/40 bg-white/40">
            <h4 className="font-bold text-slate-900 mb-2">Substrat</h4>
            <p className="text-slate-600 text-xs font-medium leading-relaxed">
              Molécule métabolisée par une enzyme spécifique.
            </p>
          </div>
          <div className="bg-red-50/30 p-5 rounded-2xl border border-red-100/50">
            <h4 className="font-bold text-red-900 mb-2">Inhibiteur</h4>
            <p className="text-red-800/70 text-xs font-medium leading-relaxed">
              Agent réduisant l'activité enzymatique (risque de surdosage).
            </p>
          </div>
        </div>
        <div className="space-y-4">
          <div className="bg-blue-50/30 p-5 rounded-2xl border border-blue-100/50">
            <h4 className="font-bold text-blue-900 mb-2">Inducteur</h4>
            <p className="text-blue-800/70 text-xs font-medium leading-relaxed">
              Agent stimulant l'expression enzymatique (risque de sous-dosage).
            </p>
          </div>
          <div className="glass-card p-5 rounded-2xl border border-slate-200/40 bg-white/40">
            <h4 className="font-bold text-slate-900 mb-2">P-glycoprotéine (Pgp)</h4>
            <p className="text-slate-600 text-xs font-medium leading-relaxed">
              Régule l'efflux intestinal des xénobiotiques.
            </p>
          </div>
        </div>
      </div>

      <div className="pt-8 border-t border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
          <Database className="w-5 h-5 text-blue-600" />
          Référentiels 
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="glass-card bg-white/50 p-6 rounded-2xl border border-slate-200/40">
            <h4 className="font-bold text-slate-800 mb-2 flex items-center gap-2 text-sm">
              <ShieldCheck className="w-4 h-4 text-green-500" /> ANSM
            </h4>
            <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
              Référence nationale pour les niveaux de contrainte (CI, ASDEC, PE, APEC).
            </p>
          </div>
          <div className="glass-card bg-white/50 p-6 rounded-2xl border border-slate-200/40">
            <h4 className="font-bold text-slate-800 mb-2 flex items-center gap-2 text-sm">
              <Activity className="w-4 h-4 text-blue-500" /> HUG
            </h4>
            <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
              Référentiel suisse de pharmacogénomique sur les enzymes CYP450.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
