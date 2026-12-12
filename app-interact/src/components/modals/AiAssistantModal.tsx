import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Activity, ChevronRight, Copy, Sparkles, X, Zap } from 'lucide-react';
import { Drug } from '../../types';
import { askAiPharmacist } from '../../services/geminiService';

const QUICK_AI_PROMPTS = [
  "Analyse des risques de l'ordonnance en cours",
  "Existe-t-il un risque d'allongement du QT ?",
  "Adaptation posologique en cas d'insuffisance rénale ?",
  'Substrats et inhibiteurs majeurs du CYP3A4 ?',
];

interface AiAssistantModalProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  prescription: Drug[];
}

export function AiAssistantModal({
  isOpen,
  onOpen,
  onClose,
  prescription,
}: AiAssistantModalProps) {
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiAnswer, setAiAnswer] = useState('');
  const [isAiQuestionLoading, setIsAiQuestionLoading] = useState(false);

  const handleAskAi = async (presetQuestion?: string) => {
    const questionToAsk = presetQuestion || aiQuestion;
    if (!questionToAsk.trim() || isAiQuestionLoading) return;
    if (presetQuestion) setAiQuestion(presetQuestion);
    setIsAiQuestionLoading(true);
    setAiAnswer('');
    try {
      const ans = await askAiPharmacist(questionToAsk, prescription);
      setAiAnswer(ans);
    } catch (err: any) {
      setAiAnswer(
        `Désolé, une erreur s'est produite lors de la consultation de l'IA : ${
          err.message || 'Problème réseau'
        }`
      );
    } finally {
      setIsAiQuestionLoading(false);
    }
  };

  return (
    <>
      {/* Floating AI Clinical Assistant Button */}
      <button
        onClick={onOpen}
        className="fixed bottom-24 sm:bottom-28 right-4 z-[70] bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white p-3.5 rounded-2xl shadow-xl border border-indigo-400/30 flex items-center gap-2 transition-all active:scale-95 group touch-manipulation"
        title="Ouvrir l'Assistant IA Pharmaceutique"
      >
        <Sparkles className="w-5 h-5 text-indigo-200 group-hover:rotate-12 transition-transform" />
        <span className="text-xs font-black uppercase tracking-wider hidden sm:inline">
          Assistant IA
        </span>
      </button>

      {/* AI CLINICAL ASSISTANT MODAL */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 100 }}
              className="bg-white w-full max-w-2xl rounded-t-3xl sm:rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh] sm:max-h-[85vh]"
            >
              {/* Header */}
              <div className="bg-slate-900 text-white p-4 sm:p-5 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-indigo-400">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base flex items-center gap-2">
                      <span>Assistant IA Pharmaceutique</span>
                      <span className="text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md bg-indigo-500/30 text-indigo-200 border border-indigo-400/20">
                        Gemini 3.6 Flash
                      </span>
                    </h3>
                    <p className="text-[11px] text-slate-300 font-medium">
                      {prescription.length > 0
                        ? `Contexte actif : ${prescription.length} molécule(s) dans l'ordonnance`
                        : 'Conseil & décision clinique basée sur ANSM / HUG'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800 hover:bg-slate-700 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body */}
              <div className="p-4 sm:p-6 overflow-y-auto space-y-4 flex-1">
                {prescription.length > 0 && (
                  <div className="bg-indigo-50/60 p-3 rounded-2xl border border-indigo-100/80">
                    <p className="text-[10px] font-black uppercase tracking-wider text-indigo-700 mb-1.5 flex items-center gap-1.5">
                      <Activity className="w-3.5 h-3.5" />
                      Ordonnance prise en compte
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {prescription.map((p) => (
                        <span
                          key={p.id}
                          className="text-[10px] font-bold px-2 py-1 rounded-lg bg-white border border-indigo-200 text-indigo-900 shadow-2xs"
                        >
                          {p.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Questions fréquentes :
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {QUICK_AI_PROMPTS.map((promptText, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleAskAi(promptText)}
                        disabled={isAiQuestionLoading}
                        className="text-left text-xs font-semibold p-2.5 rounded-xl bg-slate-50 hover:bg-blue-50 hover:text-blue-700 border border-slate-200 transition-colors flex items-center justify-between group active:scale-[0.99] disabled:opacity-50"
                      >
                        <span className="truncate">{promptText}</span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>

                {isAiQuestionLoading ? (
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 text-center space-y-3">
                    <div className="w-8 h-8 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto" />
                    <p className="text-xs font-bold text-slate-600">
                      Consultation de Gemini 3.6 Flash en cours...
                    </p>
                    <p className="text-[10px] text-slate-400">
                      Analyse pharmacologique selon les référentiels ANSM & HUG
                    </p>
                  </div>
                ) : aiAnswer ? (
                  <div className="bg-slate-900 text-slate-100 p-5 rounded-2xl border border-slate-800 space-y-3 shadow-inner">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                      <span className="text-[10px] font-black uppercase tracking-widest text-indigo-400 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" /> Réponse Clinique IA
                      </span>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(aiAnswer);
                          alert('Réponse copiée dans le presse-papier');
                        }}
                        className="text-[10px] text-slate-400 hover:text-white flex items-center gap-1 font-bold"
                      >
                        <Copy className="w-3 h-3" /> Copier
                      </button>
                    </div>
                    <div className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap font-sans text-slate-200">
                      {aiAnswer}
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Input Footer */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleAskAi();
                }}
                className="p-4 bg-slate-50 border-t border-slate-200 flex items-center gap-2 shrink-0"
              >
                <input
                  type="text"
                  value={aiQuestion}
                  onChange={(e) => setAiQuestion(e.target.value)}
                  placeholder="Posez votre question pharmaceutique ou posologique..."
                  className="flex-1 bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-slate-900 placeholder-slate-400"
                  disabled={isAiQuestionLoading}
                />
                <button
                  type="submit"
                  disabled={!aiQuestion.trim() || isAiQuestionLoading}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all disabled:opacity-50 active:scale-95 shrink-0"
                >
                  <span>Consulter</span>
                  <Zap className="w-3.5 h-3.5" />
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
