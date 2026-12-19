import { AnimatePresence, motion } from 'motion/react';
import { Bell, Copy, Share2, ShieldCheck, X } from 'lucide-react';

export interface AppUpdateItem {
  id: number;
  date: string;
  title: string;
  desc: string;
  type: string;
}

interface AppModalsProps {
  showInstallGuide: boolean;
  onCloseInstallGuide: () => void;
  showUpdates: boolean;
  onCloseUpdates: () => void;
  updates: AppUpdateItem[];
}

export function AppModals({
  showInstallGuide,
  onCloseInstallGuide,
  showUpdates,
  onCloseUpdates,
  updates,
}: AppModalsProps) {
  return (
    <AnimatePresence>
      {showInstallGuide && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="glass-panel bg-white rounded-3xl p-6 sm:p-8 max-w-sm w-full shadow-2xl relative overflow-hidden"
          >
            <button
              onClick={onCloseInstallGuide}
              className="absolute top-4 right-4 p-1 hover:bg-slate-100 rounded-full text-slate-400 z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-2 shadow-lg shadow-blue-600/20">
                <ShieldCheck className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-black text-slate-900">Installer le module</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Pour une expérience optimale et un accès hors ligne, installez ce module sur votre
                écran d'accueil.
              </p>

              <div className="space-y-6 pt-4">
                <div className="flex items-start gap-4 text-left">
                  <div className="w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center text-xs font-bold text-slate-600 shrink-0">
                    1
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-900 uppercase">
                      iPhone / iPad (Safari)
                    </p>
                    <p className="text-[11px] text-slate-500 leading-snug">
                      Appuyez sur le bouton de partage{' '}
                      <Share2 className="inline w-3 h-3 mx-0.5" /> dans le navigateur, puis{' '}
                      <span className="font-semibold text-slate-900">"Sur l'écran d'accueil"</span>.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 text-left border-t border-slate-50 pt-4">
                  <div className="w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center text-xs font-bold text-slate-600 shrink-0">
                    2
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-900 uppercase">
                      Application Native (Android/iOS)
                    </p>
                    <p className="text-[11px] text-slate-500 leading-snug">
                      Ce projet est maintenant configuré avec{' '}
                      <span className="font-semibold text-blue-600">Capacitor</span> pour être
                      transformé en véritable application mobile.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.origin);
                    alert('Lien copié dans le presse-papier !');
                    onCloseInstallGuide();
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white py-3 rounded-2xl text-sm font-bold hover:bg-slate-800 transition-all shadow-lg"
                >
                  <Copy className="w-4 h-4" /> Copier l'URL directe
                </button>
                <p className="text-[10px] text-slate-400 mt-4 uppercase font-bold tracking-widest text-center">
                  Structure Capacitor Native Prête
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {showUpdates && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="glass-panel bg-white rounded-[2.5rem] p-8 max-w-md w-full shadow-2xl relative overflow-hidden border border-slate-100"
          >
            <div className="absolute top-0 right-0 p-6 z-10">
              <button
                onClick={onCloseUpdates}
                className="p-2 bg-slate-50 hover:bg-slate-100 rounded-full text-slate-400 transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col items-center text-center space-y-6">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center">
                <Bell className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-slate-900">Mises à jour</h3>
                <p className="text-slate-500 text-sm mt-1">Nouvelles cliniques et techniques</p>
              </div>

              <div className="w-full space-y-4 pt-2 max-h-[50vh] overflow-y-auto pr-2 scrollbar-hide">
                {updates.map((update) => (
                  <div
                    key={update.id}
                    className="text-left p-4 rounded-2xl border border-slate-100 hover:border-blue-100 transition-all bg-white group shadow-sm"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span
                        className={`text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded ${
                          update.type === 'clinical'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-purple-100 text-purple-700'
                        }`}
                      >
                        {update.type === 'clinical' ? 'Clinique' : 'Système'}
                      </span>
                      <span className="text-[10px] text-slate-400 font-bold">{update.date}</span>
                    </div>
                    <h4 className="font-bold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors uppercase text-xs tracking-tight">
                      {update.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
                      {update.desc}
                    </p>
                  </div>
                ))}
              </div>

              <button
                onClick={onCloseUpdates}
                className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-slate-800 transition-all shadow-lg active:scale-95"
              >
                Fermer la notification
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
