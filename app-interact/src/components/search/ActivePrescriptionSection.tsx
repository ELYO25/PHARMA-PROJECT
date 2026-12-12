import { motion } from 'motion/react';
import {
  Activity,
  AlertTriangle,
  Copy,
  Download,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { ConstraintLevel, Drug, InteractionResult, Severity } from '../../types';
import { ConstraintBadge } from '../ui/ConstraintBadge';

interface ActivePrescriptionSectionProps {
  prescription: Drug[];
  interactions: InteractionResult[];
  activeRedundancies: [string, string[]][];
  aiInteractions: InteractionResult[];
  isAnalyzingAI: boolean;
  highlightPrescription: boolean;
  onRemoveDrug: (drugId: string) => void;
  onClearPrescription: () => void;
  onLoadExample: () => void;
  onRunAIAnalysis: () => void;
  onCopyReport: () => void;
  onDownloadReport: () => void;
}

export function ActivePrescriptionSection({
  prescription,
  interactions,
  activeRedundancies,
  aiInteractions,
  isAnalyzingAI,
  highlightPrescription,
  onRemoveDrug,
  onClearPrescription,
  onLoadExample,
  onRunAIAnalysis,
  onCopyReport,
  onDownloadReport,
}: ActivePrescriptionSectionProps) {
  return (
    <section
      id="ordonnance-active"
      className={`p-6 sm:p-8 rounded-[2.5rem] border transition-all duration-300 ${
        highlightPrescription
          ? 'ring-4 ring-emerald-500/40 border-emerald-400 bg-emerald-50/40 shadow-xl shadow-emerald-500/10 scale-[1.01]'
          : 'bg-white/90 backdrop-blur-xl border-slate-200/80 shadow-sm'
      }`}
    >
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-colors shadow-sm ${
              highlightPrescription
                ? 'bg-emerald-500 text-white'
                : 'bg-blue-50 border border-blue-100 text-blue-600'
            }`}
          >
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
              Ordonnance Active
              <span
                className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full transition-colors ${
                  highlightPrescription
                    ? 'bg-emerald-500 text-white animate-bounce'
                    : 'bg-blue-100 text-blue-800'
                }`}
              >
                {prescription.length} {prescription.length > 1 ? 'molécules' : 'molécule'}
              </span>
            </h3>
            <p className="text-slate-400 text-[10px] font-medium uppercase tracking-wider">
              Analyse d'interactions & doublons en temps réel
            </p>
          </div>
        </div>

        {prescription.length > 0 && (
          <div className="flex items-center gap-2">
            <button
              onClick={onCopyReport}
              className="hidden sm:flex items-center gap-1 text-[10px] font-black text-slate-600 hover:text-blue-600 bg-slate-100 hover:bg-blue-50 px-3 py-1.5 rounded-xl transition-all"
              title="Copier le compte-rendu"
            >
              <Copy className="w-3.5 h-3.5" /> Copier
            </button>
            <button
              onClick={onClearPrescription}
              className="text-[10px] font-black text-red-500 uppercase tracking-wider hover:bg-red-50 px-2.5 py-1.5 rounded-xl transition-colors"
            >
              Vider
            </button>
          </div>
        )}
      </div>

      {prescription.length === 0 ? (
        <div className="text-center py-6 px-4 bg-slate-50/60 border border-dashed border-slate-200 rounded-2xl">
          <p className="text-slate-600 text-xs font-bold mb-2">
            Votre ordonnance est actuellement vide (0 molécule).
          </p>
          <p className="text-slate-400 text-[11px] font-medium mb-4">
            Recherchez des molécules ci-dessus ou ci-dessous et cliquez sur{' '}
            <span className="inline-flex items-center justify-center w-5 h-5 bg-blue-50 text-blue-600 rounded-md font-black text-[11px]">
              +
            </span>{' '}
            pour composer votre ordonnance.
          </p>
          <button
            onClick={onLoadExample}
            className="text-blue-600 font-black text-[11px] uppercase tracking-wider bg-white px-4 py-2 rounded-xl border border-blue-200 shadow-sm hover:bg-blue-50 transition-all active:scale-95"
          >
            ⚡ Charger un exemple (Aspirine + Apixaban)
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Prescription molecules list */}
          <div className="flex flex-wrap gap-2.5">
            {prescription.map((drug) => (
              <motion.div
                key={drug.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white pl-3.5 pr-1.5 py-2 rounded-2xl flex items-center gap-2.5 border border-slate-200/80 shadow-sm relative group"
              >
                <div className="min-w-0">
                  <span className="font-bold text-xs text-slate-800 block truncate">
                    {drug.name}
                  </span>
                  {drug.classes.length > 0 && (
                    <span className="text-[7.5px] font-black uppercase text-blue-500 tracking-wider block">
                      {drug.classes[0]}
                    </span>
                  )}
                </div>
                <button
                  onClick={() => onRemoveDrug(drug.id)}
                  className="text-slate-300 hover:text-red-500 p-1.5 rounded-xl hover:bg-red-50 transition-all"
                  title="Retirer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            ))}
          </div>

          {/* Quick action triggers */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
            <button
              onClick={onRunAIAnalysis}
              disabled={isAnalyzingAI || prescription.length < 2}
              className="flex items-center gap-2 text-[10px] font-black uppercase tracking-wider bg-blue-600 text-white px-4 py-2.5 rounded-xl hover:bg-blue-700 transition-all disabled:opacity-40 shadow-sm shadow-blue-600/20 active:scale-95"
            >
              {isAnalyzingAI ? (
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Sparkles className="w-3.5 h-3.5" />
              )}
              Analyse IA Approfondie
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={onCopyReport}
                className="flex sm:hidden items-center gap-1 text-[10px] font-black text-slate-600 bg-slate-100 px-3 py-2 rounded-xl"
              >
                <Copy className="w-3.5 h-3.5" /> Copier
              </button>
              <button
                onClick={onDownloadReport}
                className="flex items-center gap-1 text-[10px] font-black text-slate-600 bg-slate-100 hover:bg-slate-200 px-3 py-2 rounded-xl transition-all"
              >
                <Download className="w-3.5 h-3.5" /> Rapport
              </button>
            </div>
          </div>

          {/* Redundancy Alerts */}
          {activeRedundancies.length > 0 && (
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="text-[11px] font-black uppercase tracking-wider text-amber-900">
                  Doublon Thérapeutique Détecté
                </h4>
                {activeRedundancies.map(([cls, classDrugs], idx) => (
                  <p key={idx} className="text-xs font-bold text-amber-800">
                    Classe <span className="underline">{cls}</span> : {classDrugs.join(' + ')}
                  </p>
                ))}
              </div>
            </div>
          )}

          {/* Real-time Interaction Alerts list */}
          {interactions.length > 0 ? (
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                  Interactions Détectées ({interactions.length})
                </span>
              </div>

              {interactions.map((interaction, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-2xl border ${
                    interaction.severity === Severity.HIGH ||
                    interaction.constraintLevel === ConstraintLevel.CI
                      ? 'bg-red-50/80 border-red-200 text-red-950'
                      : interaction.severity === Severity.MODERATE ||
                          interaction.constraintLevel === ConstraintLevel.ASDEC
                        ? 'bg-orange-50/80 border-orange-200 text-orange-950'
                        : 'bg-blue-50/80 border-blue-200 text-blue-950'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <ConstraintBadge interaction={interaction} />
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                        {interaction.cypName || 'ANSM'}
                      </span>
                    </div>
                    <span className="text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded bg-white/60">
                      {interaction.type}
                    </span>
                  </div>

                  <h5 className="font-extrabold text-xs sm:text-sm mb-1">
                    {interaction.involvedDrugs?.join(' + ')}
                  </h5>
                  <p className="text-xs opacity-90 mb-2 leading-relaxed">{interaction.mechanism}</p>

                  <div className="bg-white/80 p-2.5 rounded-xl border border-black/5 text-[11px] font-bold">
                    <span className="text-[9px] uppercase font-black text-slate-500 block mb-0.5">
                      Recommandation :
                    </span>
                    {interaction.recommendation}
                  </div>
                </div>
              ))}
            </div>
          ) : prescription.length >= 2 ? (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-2.5 text-emerald-800 text-xs font-bold">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Aucune interaction majeure détectée entre ces molécules.</span>
            </div>
          ) : null}

          {/* AI Extra Interactions if generated */}
          {aiInteractions.length > 0 && (
            <div className="space-y-3 pt-2">
              <h5 className="text-[10px] font-black uppercase tracking-widest text-blue-600 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Complément IA
              </h5>
              {aiInteractions.map((inter, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-blue-50/80 border border-blue-200 rounded-2xl text-xs space-y-1"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-black text-blue-900 uppercase text-[9px]">
                      {inter.type}
                    </span>
                    <span className="font-black text-red-600 uppercase text-[9px]">
                      {inter.severity}
                    </span>
                  </div>
                  <p className="font-bold text-slate-800">{inter.mechanism}</p>
                  <p className="text-slate-600 bg-white p-2 rounded-lg">{inter.recommendation}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
