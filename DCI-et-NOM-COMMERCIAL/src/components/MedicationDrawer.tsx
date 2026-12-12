import React, { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  FileText, 
  Info, 
  Activity, 
  TrendingDown, 
  Layers, 
  CheckCircle2, 
  RefreshCw, 
  Building2, 
  ShieldCheck, 
  Pill,
  ExternalLink,
  ChevronRight,
  ChevronDown,
  Image as ImageIcon,
  ZoomIn
} from "lucide-react";
import { MadagascarMedicament } from "../data/madagascarMedicaments";
import { getMedicamentPhotos, MedicamentPhoto } from "../data/medicamentImages";

interface Composition {
  designation_element_pharmaceutique?: string;
  denomination_substance?: string;
  substance?: string;
  substance_active?: string;
  dosage_substance?: string;
  dosage?: string;
}

interface Presentation {
  cip?: string;
  cip13?: string;
  libelle?: string;
  prix?: number | string;
  taux_remboursement?: number | string | null;
  taux?: number | string | null;
}

interface Medicament {
  cis: string;
  denomination: string;
  groupe_generique_id?: number | null;
  compositions?: Composition[];
  presentations?: Presentation[];
  voies_administration?: string[];
  etat_commercialisation?: string;
}

interface MedicationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedMed: Medicament | null;
  selectedMadaMed: MadagascarMedicament | null;
  groupAlternatives: Medicament[];
  loadingGroup: boolean;
  onSelectAlternative: (med: Medicament) => void;
  onOpenDoc: (cis: string, medName: string, type: "R" | "N") => void;
  onOpenDocMada: (madaMed: MadagascarMedicament, type: "R" | "N") => void;
  onRunAiSearch?: (term: string) => void;
}

export function MedicationDrawer({
  isOpen,
  onClose,
  selectedMed,
  selectedMadaMed,
  groupAlternatives,
  loadingGroup,
  onSelectAlternative,
  onOpenDoc,
  onOpenDocMada,
  onRunAiSearch
}: MedicationDrawerProps) {
  const [isPhotosOpen, setIsPhotosOpen] = React.useState(false);
  const [previewPhoto, setPreviewPhoto] = React.useState<MedicamentPhoto | null>(null);

  // Reset dropdown & preview state when switching medications or closing drawer
  useEffect(() => {
    setIsPhotosOpen(false);
    setPreviewPhoto(null);
  }, [selectedMed?.cis, selectedMadaMed?.codeProduit, isOpen]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Handle escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (previewPhoto) {
          setPreviewPhoto(null);
        } else if (isOpen) {
          onClose();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, previewPhoto]);

  if (!isOpen || (!selectedMed && !selectedMadaMed)) return null;

  const isMada = Boolean(selectedMadaMed);
  const productPhotos = getMedicamentPhotos({
    codeProduit: selectedMadaMed?.codeProduit,
    name: selectedMadaMed?.nomCommercial ?? selectedMed?.denomination,
  });

  // Helper to test generic keywords
  const isLikelyGeneric = (name: string) => {
    const lower = name.toLowerCase();
    const labKeywords = ["biogaran", "eg", "sandoz", "mylan", "teva", "zentiva", "arrow", "cristers", "viatris"];
    return labKeywords.some(k => lower.includes(k)) || lower.includes("générique") || lower.includes("generique");
  };

  const getSubstancesString = (med: Medicament) => {
    if (!med.compositions || med.compositions.length === 0) return "Non communiquée";
    return med.compositions.map(c => {
      const name = c.denomination_substance || c.substance || c.substance_active || "Substance";
      const dosage = c.dosage_substance || c.dosage || "";
      return dosage ? `${name} (${dosage})` : name;
    }).join(", ");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" id="medication-drawer-container">
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity"
            id="drawer-backdrop"
          />

          {/* Drawer Slide-Over Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className={`relative w-full max-w-xl bg-white h-full shadow-2xl flex flex-col z-10 overflow-hidden ${
              isMada 
                ? "border-l-4 border-l-emerald-500" 
                : "border-l-4 border-l-sky-500"
            }`}
            id="drawer-panel"
          >
            {/* Header */}
            <div className={`p-4 sm:p-5 text-white flex items-start justify-between gap-3 shadow-xs shrink-0 ${
              isMada 
                ? "bg-gradient-to-r from-emerald-600 to-teal-600" 
                : "bg-gradient-to-r from-sky-500 via-teal-600 to-emerald-600"
            }`}>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border shadow-2xs ${
                    isMada 
                      ? "bg-white/20 text-emerald-50 border-white/30" 
                      : "bg-white/20 text-sky-50 border-white/30"
                  }`}>
                    {isMada ? "🇲🇬 Registre Madagascar" : "🇫🇷 ANSM France"}
                  </span>
                  {selectedMed && (
                    <span className="text-[10px] font-mono text-sky-100">
                      CIS : {selectedMed.cis}
                    </span>
                  )}
                </div>
                <h2 className="text-base sm:text-lg font-bold text-white leading-snug break-words">
                  {isMada ? selectedMadaMed?.nomCommercial : selectedMed?.denomination}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer shrink-0 mt-0.5"
                title="Fermer le panneau"
                id="close-drawer-button"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Content Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 bg-slate-50/50">
              {/* PRODUCT PHOTOS DROPDOWN (when available) */}
              {productPhotos.length > 0 && (
                <div className="bg-white rounded-2xl border border-emerald-200/90 shadow-2xs overflow-hidden" id="product-photos-dropdown">
                  <button
                    type="button"
                    onClick={() => setIsPhotosOpen(prev => !prev)}
                    aria-expanded={isPhotosOpen}
                    className="w-full px-4 py-3 flex items-center justify-between gap-3 bg-emerald-50/60 hover:bg-emerald-50 transition-colors cursor-pointer text-left"
                    id="product-photos-toggle"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-emerald-100 border border-emerald-200 flex items-center justify-center shrink-0">
                        <ImageIcon className="w-4 h-4 text-emerald-700" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-xs font-bold text-slate-900 block">
                          Photos du produit ({productPhotos.length})
                        </span>
                        <span className="text-[11px] text-slate-500 block truncate">
                          {isPhotosOpen ? "Cliquer pour replier les photos" : "Cliquer pour afficher les photos originales"}
                        </span>
                      </div>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-emerald-700 shrink-0 transition-transform duration-200 ${
                        isPhotosOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isPhotosOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden border-t border-emerald-100"
                      >
                        <div className="p-4 space-y-4 bg-white">
                          {productPhotos.map((photo, idx) => (
                            <div
                              key={photo.label}
                              className="rounded-xl border border-slate-200 bg-slate-50/60 overflow-hidden"
                            >
                              <div className="relative bg-white p-2 flex items-center justify-center">
                                <img
                                  src={photo.src}
                                  alt={photo.alt}
                                  className="max-w-full max-h-80 w-auto h-auto object-contain block mx-auto"
                                />
                                <button
                                  type="button"
                                  onClick={() => setPreviewPhoto(photo)}
                                  className="absolute top-2 right-2 p-1.5 rounded-lg bg-slate-900/70 hover:bg-slate-900 text-white shadow-xs transition-colors cursor-pointer"
                                  title="Afficher l'image originale en grand"
                                >
                                  <ZoomIn className="w-4 h-4" />
                                </button>
                              </div>
                              <div className="px-3 py-2 border-t border-slate-200/80 flex items-center justify-between gap-2 text-[11px] text-slate-600">
                                <span className="font-medium truncate">{photo.label}</span>
                                <button
                                  type="button"
                                  onClick={() => setPreviewPhoto(photo)}
                                  className="text-emerald-700 hover:text-emerald-800 font-semibold shrink-0 cursor-pointer"
                                >
                                  Original #{idx + 1}
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {/* MADAGASCAR DETAILS */}
              {selectedMadaMed && (
                <div className="space-y-5">
                  {/* Summary Card */}
                  <div className="bg-white p-4 rounded-2xl border border-emerald-200 shadow-2xs space-y-3">
                    <div className="flex items-center gap-2 text-emerald-900 font-bold text-xs uppercase tracking-wider">
                      <Pill className="w-4 h-4 text-emerald-600" />
                      Informations Clés
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="bg-emerald-50/60 p-3 rounded-xl border border-emerald-100">
                        <span className="text-[11px] font-semibold text-emerald-800 block mb-0.5">DCI (Principe Actif)</span>
                        <span className="text-xs font-bold text-slate-900">{selectedMadaMed.dci}</span>
                      </div>
                      <div className="bg-emerald-50/60 p-3 rounded-xl border border-emerald-100">
                        <span className="text-[11px] font-semibold text-emerald-800 block mb-0.5">Présentation</span>
                        <span className="text-xs font-bold text-slate-900">{selectedMadaMed.presentation}</span>
                      </div>
                    </div>
                  </div>

                  {/* Laboratory & Authorization Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs">
                      <span className="text-[11px] font-semibold text-slate-400 block mb-1 flex items-center gap-1">
                        <Building2 className="w-3.5 h-3.5 text-slate-500" /> Laboratoire / Fabriquant
                      </span>
                      <span className="font-bold text-slate-900 block">{selectedMadaMed.laboratoire}</span>
                      {selectedMadaMed.fabriquant && (
                        <span className="text-[11px] text-slate-500 block mt-0.5">Fabriquant : {selectedMadaMed.fabriquant}</span>
                      )}
                    </div>

                    <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs">
                      <span className="text-[11px] font-semibold text-slate-400 block mb-1 flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Référencement National
                      </span>
                      <span className="inline-block px-2 py-0.5 rounded-md text-[11px] font-bold bg-emerald-100 text-emerald-900 border border-emerald-300 mb-1">
                        Référencé — Madagascar
                      </span>
                      <span className="text-[11px] text-slate-600 block">Direction de la Pharmacie et du Médicament</span>
                    </div>
                  </div>

                  {/* Document Action Box */}
                  <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
                    <span className="text-xs font-bold text-slate-800 block">Notices & Fiches Techniques Homologuées</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenDocMada(selectedMadaMed, "R")}
                        className="w-full py-2.5 px-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-xs font-semibold rounded-xl shadow-2xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <FileText className="w-4 h-4" />
                        <span>Fiche RCP Officielle</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenDocMada(selectedMadaMed, "N")}
                        className="w-full py-2.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl border border-slate-200 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Info className="w-4 h-4 text-slate-500" />
                        <span>Notice Patient</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* ANSM FRANCE DETAILS */}
              {selectedMed && (
                <div className="space-y-5">
                  {/* General Status Bar */}
                  <div className="bg-white p-4 rounded-2xl border border-sky-200 shadow-2xs flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-lg font-bold bg-slate-100 text-slate-800 font-mono">
                        CIS {selectedMed.cis}
                      </span>
                      {selectedMed.etat_commercialisation && (
                        <span className="px-2.5 py-1 rounded-lg font-bold bg-sky-100 text-sky-900 border border-sky-200">
                          {selectedMed.etat_commercialisation}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                      <button
                        type="button"
                        onClick={() => onOpenDoc(selectedMed.cis, selectedMed.denomination, "R")}
                        className="px-3 py-1.5 bg-sky-500 hover:bg-sky-600 text-white text-xs font-semibold rounded-xl shadow-2xs transition-all flex items-center gap-1.5 cursor-pointer"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Fiche RCP</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenDoc(selectedMed.cis, selectedMed.denomination, "N")}
                        className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl border border-slate-200 transition-colors flex items-center gap-1.5 cursor-pointer"
                      >
                        <Info className="w-3.5 h-3.5 text-slate-500" />
                        <span>Notice</span>
                      </button>
                    </div>
                  </div>

                  {/* Active Substances & Compositions */}
                  <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-sky-900 flex items-center gap-1.5">
                      <Activity className="w-4 h-4 text-sky-500" />
                      Substances Actives & Compositions
                    </h3>
                    {selectedMed.compositions && selectedMed.compositions.length > 0 ? (
                      <div className="divide-y divide-slate-100 bg-slate-50/70 rounded-xl border border-slate-200/80 p-3 space-y-2">
                        {selectedMed.compositions.map((comp, compIdx) => (
                          <div key={compIdx} className="pt-2 first:pt-0 flex justify-between items-center gap-3 text-xs">
                            <div>
                              <span className="font-bold text-slate-900 block">
                                {comp.denomination_substance || comp.substance || comp.substance_active || "Substance"}
                              </span>
                              {comp.designation_element_pharmaceutique && (
                                <span className="text-[11px] text-slate-500 block">
                                  {comp.designation_element_pharmaceutique}
                                </span>
                              )}
                            </div>
                            <span className="font-semibold text-sky-900 bg-sky-100 border border-sky-200 px-2 py-0.5 rounded-md shrink-0 text-[11px]">
                              {comp.dosage_substance || comp.dosage || "Non précisé"}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-slate-500 italic bg-slate-50 p-3 rounded-xl border border-slate-200">
                        Information sur les substances non précisée.
                      </p>
                    )}
                  </div>

                  {/* Presentations & Prices */}
                  <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-sky-900 flex items-center gap-1.5">
                      <TrendingDown className="w-4 h-4 text-sky-500" />
                      Présentations & Tarification
                    </h3>
                    {selectedMed.presentations && selectedMed.presentations.length > 0 ? (
                      <div className="space-y-2">
                        {selectedMed.presentations.map((pres, presIdx) => {
                          const taux = pres.taux_remboursement || pres.taux;
                          return (
                            <div key={presIdx} className="bg-slate-50/70 border border-slate-200 rounded-xl p-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs">
                              <div className="min-w-0">
                                <p className="font-semibold text-slate-800 leading-snug">
                                  {pres.libelle || "Présentation officielle"}
                                </p>
                                {(pres.cip || pres.cip13) && (
                                  <span className="text-[10px] font-mono text-slate-400 block mt-0.5">
                                    CIP13 : {pres.cip13 || pres.cip}
                                  </span>
                                )}
                              </div>
                              <div className="flex items-center gap-2 shrink-0">
                                {pres.prix ? (
                                  <span className="font-bold text-slate-900 bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                                    {pres.prix} €
                                  </span>
                                ) : (
                                  <span className="text-[11px] text-slate-500 bg-white px-2 py-1 rounded-lg border border-slate-200">
                                    Prix libre
                                  </span>
                                )}
                                {taux ? (
                                  <span className="font-bold text-blue-900 bg-blue-100 border border-blue-200 px-2 py-1 rounded-lg text-[11px]">
                                    Remb. {taux}%
                                  </span>
                                ) : (
                                  <span className="text-[11px] text-slate-500 bg-white border border-slate-200 px-2 py-1 rounded-lg">
                                    Non remboursé
                                  </span>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <p className="text-xs text-slate-500 italic bg-slate-50 p-3 rounded-xl border border-slate-200">
                        Information tarifaire non spécifiée.
                      </p>
                    )}
                  </div>

                  {/* Generic Substitutes Group Section */}
                  <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-purple-900 flex items-center gap-1.5">
                      <Layers className="w-4 h-4 text-purple-600" />
                      Groupe Générique
                    </h3>

                    {selectedMed.groupe_generique_id ? (
                      <div className="bg-purple-50/40 border border-purple-200 rounded-xl p-3.5 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-purple-900">
                            Groupe N° {selectedMed.groupe_generique_id}
                          </span>
                          {loadingGroup && (
                            <span className="text-[11px] text-purple-600 font-medium flex items-center gap-1">
                              <RefreshCw className="w-3 h-3 animate-spin" /> Chargement...
                            </span>
                          )}
                        </div>

                        {groupAlternatives.length > 0 ? (
                          <div className="space-y-1.5 max-h-[220px] overflow-y-auto pr-1">
                            {groupAlternatives.map((alt, altIdx) => {
                              const isCurrent = alt.cis === selectedMed.cis;
                              const isGen = isLikelyGeneric(alt.denomination);
                              return (
                                <button
                                  key={`alt-${alt.cis}-${altIdx}`}
                                  type="button"
                                  onClick={() => onSelectAlternative(alt)}
                                  className={`w-full text-left p-2.5 rounded-xl border text-xs transition-all flex items-center justify-between gap-2 cursor-pointer ${
                                    isCurrent
                                      ? "bg-purple-100/80 border-purple-300 font-bold text-purple-950"
                                      : "bg-white hover:bg-purple-50/80 border-slate-200 text-slate-800"
                                  }`}
                                >
                                  <div className="min-w-0 flex-1 truncate">
                                    <span className="truncate block font-semibold">
                                      {alt.denomination}
                                    </span>
                                    {isGen ? (
                                      <span className="text-[10px] text-purple-700 font-medium">Générique</span>
                                    ) : (
                                      <span className="text-[10px] text-blue-700 font-medium">Princeps</span>
                                    )}
                                  </div>
                                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                </button>
                              );
                            })}
                          </div>
                        ) : (
                          !loadingGroup && (
                            <p className="text-xs text-slate-500 italic">
                              Aucune alternative équivalente répertoriée dans ce groupe.
                            </p>
                          )
                        )}
                      </div>
                    ) : (
                      <p className="text-xs text-slate-500 italic bg-slate-50 p-3 rounded-xl border border-slate-200">
                        Ce médicament n'appartient à aucun groupe générique identifié.
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Fixed Drawer Footer */}
            <div className="p-4 bg-white border-t border-slate-200 flex items-center justify-between gap-3 shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 px-4 bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer text-center"
              >
                Fermer la fiche
              </button>
            </div>
          </motion.div>

          {/* Original Full-Size Image Lightbox */}
          {previewPhoto && (
            <div
              className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-4"
              onClick={() => setPreviewPhoto(null)}
              id="photo-lightbox-overlay"
            >
              <div
                className="relative max-w-4xl max-h-[90vh] bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="px-4 py-2.5 bg-slate-900 text-white flex items-center justify-between gap-3 text-xs">
                  <span className="font-medium truncate">{previewPhoto.label}</span>
                  <button
                    type="button"
                    onClick={() => setPreviewPhoto(null)}
                    className="p-1 rounded-lg bg-white/15 hover:bg-white/25 text-white cursor-pointer"
                    title="Fermer l'aperçu"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="p-3 bg-white overflow-auto flex items-center justify-center">
                  <img
                    src={previewPhoto.src}
                    alt={previewPhoto.alt}
                    className="max-w-full max-h-[80vh] w-auto h-auto object-contain block"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </AnimatePresence>
  );
}
