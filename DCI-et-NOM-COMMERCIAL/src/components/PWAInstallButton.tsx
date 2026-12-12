import React, { useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { Download, Share, PlusSquare, X, CheckCircle2, Smartphone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const PWAInstallButton: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [installSuccess, setInstallSuccess] = useState(false);

  // If already running as an installed PWA, hide the button
  if (isInstalled) {
    return (
      <div 
        id="pwa_installed_badge"
        className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-100 text-xs font-medium border border-emerald-400/30"
        title="Application installée et prête pour une utilisation hors-ligne"
      >
        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
        <span>Installée (Hors-ligne)</span>
      </div>
    );
  }

  const handleInstallClick = async () => {
    const success = await install();
    if (success) {
      setInstallSuccess(true);
      setTimeout(() => setInstallSuccess(false), 4000);
    }
  };

  return (
    <>
      {/* Chromium / Android / Windows / Mac flow */}
      {isInstallable && (
        <button
          id="pwa_install_button"
          onClick={handleInstallClick}
          className={`flex items-center gap-1.5 rounded-xl font-medium transition-all shadow-xs cursor-pointer ${
            compact
              ? "px-2.5 py-1.5 text-xs bg-white text-teal-800 hover:bg-emerald-50 active:scale-95 border border-white/40"
              : "px-3.5 py-1.5 text-xs bg-emerald-700 hover:bg-emerald-800 text-white active:scale-95 border border-emerald-500/50"
          }`}
          title="Installer l'application sur votre appareil pour y accéder hors-ligne sans connexion"
        >
          <Download className="w-3.5 h-3.5 text-emerald-300 animate-bounce" />
          <span>Installer l'app (Hors-ligne)</span>
        </button>
      )}

      {/* iOS Safari flow */}
      {isIOS && (
        <button
          id="pwa_install_ios_button"
          onClick={() => setShowIOSGuide(true)}
          className={`flex items-center gap-1.5 rounded-xl font-medium transition-all shadow-xs cursor-pointer ${
            compact
              ? "px-2.5 py-1.5 text-xs bg-white text-teal-800 hover:bg-emerald-50 active:scale-95 border border-white/40"
              : "px-3 py-1.5 text-xs bg-white/20 hover:bg-white/30 text-white active:scale-95 border border-white/30"
          }`}
          title="Guide d'installation sur iPhone / iPad"
        >
          <Smartphone className="w-3.5 h-3.5 text-teal-100" />
          <span>Installer sur iOS</span>
        </button>
      )}

      {/* Manual option fallback when prompt not yet fired or unsupported browser */}
      {!isInstallable && !isIOS && (
        <button
          id="pwa_install_info_button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-lg bg-white/15 hover:bg-white/25 text-white/90 border border-white/20 cursor-pointer transition-all"
          title="Comment installer l'application pour une utilisation hors ligne"
        >
          <Download className="w-3 h-3 text-emerald-200" />
          <span className="hidden sm:inline">Utiliser hors-ligne</span>
          <span className="sm:hidden">Hors-ligne</span>
        </button>
      )}

      {/* Success Notification */}
      <AnimatePresence>
        {installSuccess && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl bg-emerald-700 text-white px-4 py-3 shadow-xl border border-emerald-600"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-200 shrink-0" />
            <div className="text-xs">
              <p className="font-bold">Application installée avec succès !</p>
              <p className="text-emerald-100">Vous pouvez désormais l'ouvrir et l'utiliser sans internet.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* iOS / General Install Guide Modal */}
      <AnimatePresence>
        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4" id="pwa_install_guide_modal">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-slate-200 text-slate-900"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
                    <Download className="w-4 h-4" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">Installer pour utiliser Hors-ligne</h3>
                </div>
                <button
                  onClick={() => setShowIOSGuide(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-4 space-y-3.5 text-sm text-slate-600">
                <p className="text-xs text-slate-500 leading-relaxed">
                  Cette application fonctionne en <strong className="text-slate-800">Progressive Web App (PWA)</strong> : toutes les données, les notices et les moteurs de recherche sont sauvegardés dans votre appareil pour fonctionner même sans réseau.
                </p>

                <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200/80 space-y-2.5">
                  <p className="text-xs font-semibold text-slate-800">Sur iPhone / iPad (Safari) :</p>
                  <ol className="text-xs space-y-1.5 list-decimal list-inside text-slate-600">
                    <li>
                      Appuyez sur le bouton <strong className="text-slate-800">Partager</strong> (<Share className="w-3 h-3 inline text-sky-600" />) dans la barre Safari.
                    </li>
                    <li>
                      Faites défiler vers le bas et sélectionnez <strong className="text-slate-800">« Sur l'écran d'accueil »</strong> (<PlusSquare className="w-3 h-3 inline text-teal-600" />).
                    </li>
                    <li>Appuyez sur <strong className="text-slate-800">Ajouter</strong> en haut à droite.</li>
                  </ol>
                </div>

                <div className="bg-teal-50/70 rounded-xl p-3.5 border border-teal-200/70 space-y-2">
                  <p className="text-xs font-semibold text-teal-900">Sur Android / Chrome / Ordinateur :</p>
                  <p className="text-xs text-teal-800">
                    Cliquez sur l'icône <strong className="text-teal-900">Installer</strong> dans la barre d'adresse de votre navigateur ou sur les trois points verticaux ⋮ puis <strong className="text-teal-900">« Installer l'application »</strong>.
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full rounded-xl bg-teal-600 hover:bg-teal-700 text-white py-2.5 text-xs font-semibold shadow-xs transition-colors cursor-pointer"
              >
                Compris
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
