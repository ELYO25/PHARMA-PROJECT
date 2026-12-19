import { motion } from 'motion/react';
import { Activity, AlertTriangle } from 'lucide-react';
import { Drug } from '../../types';

const RENAL_RISK_DRUGS = [
  'apixaban',
  'dabigatran',
  'colchicine',
  'metformine',
  'allopurinol',
  'spironolactone',
  'enoxaparine',
];

interface ToolsTabProps {
  cgAge: string;
  cgWeight: string;
  cgCreatinine: string;
  cgGender: 'male' | 'female';
  cgClearance: number | null;
  prescription: Drug[];
  onAgeChange: (v: string) => void;
  onWeightChange: (v: string) => void;
  onCreatinineChange: (v: string) => void;
  onGenderChange: (v: 'male' | 'female') => void;
}

function getRenalStage(cgClearance: number) {
  if (cgClearance < 15) {
    return {
      stage: 'Insuffisance Rénale Terminale (Stade 5)',
      color: 'bg-red-200 text-red-900 border-red-300',
      warning: "Contre-indications cliniques maximales d'élimination rénale.",
    };
  }
  if (cgClearance < 30) {
    return {
      stage: 'Insuffisance Rénale Sévère (Stade 4)',
      color: 'bg-red-100 text-red-800 border-red-250 animate-pulse',
      warning:
        'Surveillance médicale stricte. Réduire les doses de la quasi-totalité des molécules épurées par le rein.',
    };
  }
  if (cgClearance < 60) {
    return {
      stage: 'Insuffisance Rénale Modérée (Stade 3)',
      color: 'bg-orange-100 text-orange-850 border-orange-200',
      warning: "Ajustement ou précaution d'emploi pour de nombreuses molécules.",
    };
  }
  if (cgClearance < 90) {
    return {
      stage: 'Insuffisance Rénale Légère (Stade 2)',
      color: 'bg-blue-100 text-blue-800 border-blue-150',
      warning: 'Fonction rénale modérément préservée.',
    };
  }
  return {
    stage: 'Normal',
    color: 'bg-green-100 text-green-800 border-green-200',
    warning: 'Fonction rénale excellente.',
  };
}

export function ToolsTab({
  cgAge,
  cgWeight,
  cgCreatinine,
  cgGender,
  cgClearance,
  prescription,
  onAgeChange,
  onWeightChange,
  onCreatinineChange,
  onGenderChange,
}: ToolsTabProps) {
  const activePrescriptionRenalRisks = prescription.filter((d) =>
    RENAL_RISK_DRUGS.some((r) => d.name.toLowerCase().includes(r))
  );

  return (
    <motion.div
      key="tools"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="space-y-8 animate-in fade-in duration-300"
    >
      {/* Header Title */}
      <div className="glass-panel page-reveal bg-slate-50/60 backdrop-blur-md rounded-[2.5rem] p-6 sm:p-8 text-center relative overflow-hidden border border-slate-200/50 shadow-sm">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(99,102,241,0.08),transparent_70%)] pointer-events-none" />
        <div className="relative z-10 max-w-xl mx-auto">
          <span className="bg-indigo-50 text-indigo-600 text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full border border-indigo-100">
            Outils d'Aide à la Décision
          </span>
          <h2 className="text-3xl font-bold mt-3 text-slate-900 leading-tight">
            Clairance <span className="text-indigo-600">Rénale</span>
          </h2>
          <p className="text-slate-500 text-xs mt-2 font-medium">
            Calculateur Cockcroft-Gault pour évaluer la fonction rénale et adapter les posologies
          </p>
        </div>
      </div>

      <div className="page-reveal page-reveal-delayed max-w-2xl mx-auto pb-12">
        {/* Renal Clearance Card */}
        <div className="glass-panel bg-white/70 backdrop-blur-md p-6 sm:p-8 rounded-[2rem] border border-slate-200/40 shadow-sm space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-50 pb-4">
            <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-black text-slate-900">Calculateur Cockcroft-Gault</h3>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                Évaluation de la Fonction Rénale
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[9px] uppercase font-black tracking-widest text-slate-400 mb-1.5">
                Âge (années)
              </label>
              <input
                type="number"
                className="w-full bg-[#f8fafc] border border-slate-200 text-slate-900 rounded-xl px-4 py-2.5 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all"
                value={cgAge}
                onChange={(e) => onAgeChange(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-[9px] uppercase font-black tracking-widest text-slate-400 mb-1.5">
                Poids (kg)
              </label>
              <input
                type="number"
                className="w-full bg-[#f8fafc] border border-slate-200 text-slate-900 rounded-xl px-4 py-2.5 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all"
                value={cgWeight}
                onChange={(e) => onWeightChange(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[9px] uppercase font-black tracking-widest text-slate-400 mb-1.5">
                Créatinine (µmol/L)
              </label>
              <input
                type="number"
                className="w-full bg-[#f8fafc] border border-slate-200 text-slate-900 rounded-xl px-4 py-2.5 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all"
                value={cgCreatinine}
                onChange={(e) => onCreatinineChange(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-[9px] uppercase font-black tracking-widest text-slate-400 mb-1.5">
                Genre
              </label>
              <div className="flex bg-slate-100 rounded-xl p-0.5">
                <button
                  onClick={() => onGenderChange('male')}
                  className={`flex-1 py-2 text-[10px] font-black uppercase rounded-lg transition-all duration-200 ${
                    cgGender === 'male' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'
                  }`}
                >
                  Homme
                </button>
                <button
                  onClick={() => onGenderChange('female')}
                  className={`flex-1 py-2 text-[10px] font-black uppercase rounded-lg transition-all duration-200 ${
                    cgGender === 'female' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'
                  }`}
                >
                  Femme
                </button>
              </div>
            </div>
          </div>

          {/* Result Panel */}
          {cgClearance !== null && (
            <div className="page-reveal p-5 rounded-2xl bg-indigo-50/50 border border-indigo-100/50 text-center space-y-2">
              <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">
                Clairance Estimée (ClCr)
              </p>
              <div className="text-3xl font-black text-indigo-900">
                {cgClearance} <span className="text-sm font-bold text-indigo-500">mL/min</span>
              </div>

              {(() => {
                const { stage, color, warning } = getRenalStage(cgClearance);
                return (
                  <div className="space-y-2">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-wider border ${color}`}
                    >
                      {stage}
                    </span>
                    <p className="text-[11px] text-slate-500 font-medium leading-relaxed max-w-xs mx-auto">
                      {warning}
                    </p>
                  </div>
                );
              })()}

              {activePrescriptionRenalRisks.length > 0 && cgClearance < 60 && (
                <div className="mt-4 p-3 bg-red-50 text-red-700 rounded-xl border border-red-100 text-left flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-wider text-red-800">
                      Alerte Clinique Rénale
                    </p>
                    <p className="text-[11px] text-red-955 bg-red-100/30 p-1.5 rounded-lg font-bold mt-1 leading-normal">
                      Risque rénal avec molécule(s) de l'ordonnance :{' '}
                      {activePrescriptionRenalRisks.map((d) => d.name).join(', ')}.
                    </p>
                    <p className="text-[9.5px] text-red-700/80 font-medium mt-1 leading-snug">
                      La clairance calculée étant &lt; 60 mL/min, ces molécules nécessitent une
                      adaptation posologique immédiate selon le RCP.
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
