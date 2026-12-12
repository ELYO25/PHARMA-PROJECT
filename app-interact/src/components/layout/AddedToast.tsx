import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, Check, Info, X } from 'lucide-react';
import { ToastNotification } from '../../hooks/usePrescription';

interface AddedToastProps {
  toast: ToastNotification | null;
  onClose: () => void;
  onViewPrescription: () => void;
}

export function AddedToast({ toast, onClose, onViewPrescription }: AddedToastProps) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: -30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.9 }}
          className="fixed top-5 left-1/2 -translate-x-1/2 z-[100] max-w-sm w-[90%] bg-slate-900/95 text-white backdrop-blur-xl px-4 py-3 rounded-2xl shadow-2xl border border-slate-700/80 flex items-center justify-between gap-3 pointer-events-auto"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border ${
                toast.action === 'added'
                  ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                  : 'bg-amber-500/20 text-amber-400 border-amber-500/30'
              }`}
            >
              {toast.action === 'added' ? (
                <Check className="w-4 h-4 stroke-[3]" />
              ) : (
                <Info className="w-4 h-4" />
              )}
            </div>
            <div className="min-w-0">
              <p className="font-black text-white text-xs truncate flex items-center gap-1.5">
                <span>{toast.name}</span>
                <span
                  className={`text-[8px] font-black px-1.5 py-0.5 rounded-md uppercase tracking-wider ${
                    toast.action === 'added'
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : 'bg-amber-500/20 text-amber-300'
                  }`}
                >
                  {toast.action === 'added' ? 'Ajoutée' : 'Déjà présente'}
                </span>
              </p>
              <p className="text-[10px] text-slate-300 font-medium truncate">
                {toast.action === 'added'
                  ? 'Ajoutée à votre ordonnance active'
                  : 'Molécule déjà dans votre ordonnance'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onClose();
                onViewPrescription();
              }}
              className="bg-emerald-500 hover:bg-emerald-600 text-white text-[10px] font-black px-2.5 py-1.5 rounded-xl transition-all shadow-sm shrink-0 flex items-center gap-1 active:scale-95"
              title="Accéder à l'ordonnance active"
            >
              <span>Voir</span>
              <ArrowDown className="w-3 h-3" />
            </button>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1 rounded-lg"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
