import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  FileText,
  ExternalLink,
  X,
  RefreshCw,
  AlertCircle,
  ShieldCheck,
  Search,
  ChevronDown,
  List,
  Zap,
  Pill,
  AlertTriangle,
  ShieldAlert,
  Activity,
  Heart,
  Layers,
  Compass,
  ArrowUp,
  ArrowDown,
  Sparkles,
  Check
} from "lucide-react";

export interface DocModalData {
  open: boolean;
  type: "R" | "N";
  cis: string;
  medName: string;
  loading: boolean;
  error?: string;
  html?: string;
  officialUrl: string;
}

interface RcpViewerModalProps {
  docModal: DocModalData | null;
  onClose: () => void;
}

interface TocItem {
  id: string;
  title: string;
  type: "titre1" | "titre2" | "titre3";
}

const SHORTCUTS = [
  {
    id: "effets",
    label: "Effets indésirables",
    icon: Zap,
    color: "bg-rose-50 border-rose-200 text-rose-700 hover:bg-rose-100 hover:border-rose-300",
    keywords: [
      "effets indésirables",
      "effet indésirable",
      "réactions indésirables",
      "effets secondaires",
      "effets indésirables éventuels"
    ]
  },
  {
    id: "posologie",
    label: "Posologie & Mode d'emploi",
    icon: Pill,
    color: "bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100 hover:border-blue-300",
    keywords: [
      "posologie et mode d'administration",
      "comment prendre",
      "posologie",
      "doses",
      "mode d'administration"
    ]
  },
  {
    id: "interactions",
    label: "Interactions",
    icon: RefreshCw,
    color: "bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100 hover:border-amber-300",
    keywords: [
      "interactions avec d'autres",
      "interactions médicamenteuses",
      "autres médicaments",
      "interagir"
    ]
  },
  {
    id: "contre_indications",
    label: "Contre-indications",
    icon: AlertTriangle,
    color: "bg-red-50 border-red-200 text-red-700 hover:bg-red-100 hover:border-red-300",
    keywords: [
      "contre-indications",
      "ne prenez jamais",
      "ne pas utiliser"
    ]
  },
  {
    id: "mises_en_garde",
    label: "Mises en garde & Précautions",
    icon: ShieldAlert,
    color: "bg-orange-50 border-orange-200 text-orange-700 hover:bg-orange-100 hover:border-orange-300",
    keywords: [
      "mises en garde spéciales",
      "précautions d'emploi",
      "faites attention",
      "avertissements"
    ]
  },
  {
    id: "surdosage",
    label: "Surdosage",
    icon: Activity,
    color: "bg-purple-50 border-purple-200 text-purple-700 hover:bg-purple-100 hover:border-purple-300",
    keywords: [
      "surdosage",
      "si vous avez pris plus",
      "dose excessive"
    ]
  },
  {
    id: "grossesse",
    label: "Grossesse & Allaitement",
    icon: Heart,
    color: "bg-pink-50 border-pink-200 text-pink-700 hover:bg-pink-100 hover:border-pink-300",
    keywords: [
      "grossesse",
      "allaitement",
      "fertilité"
    ]
  },
  {
    id: "composition",
    label: "Composition",
    icon: Layers,
    color: "bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100 hover:border-emerald-300",
    keywords: [
      "composition qualitative",
      "que contient",
      "substance active"
    ]
  },
  {
    id: "pharmacologie",
    label: "Pharmacologie",
    icon: Compass,
    color: "bg-cyan-50 border-cyan-200 text-cyan-700 hover:bg-cyan-100 hover:border-cyan-300",
    keywords: [
      "propriétés pharmacodynamiques",
      "pharmacocinétiques",
      "propriétés pharmacologiques"
    ]
  }
];

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

export const RcpViewerModal: React.FC<RcpViewerModalProps> = ({ docModal, onClose }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const bodyScrollRef = useRef<HTMLDivElement>(null);

  // States
  const [viewMode, setViewMode] = useState<"html" | "iframe">("html");
  const [toc, setToc] = useState<TocItem[]>([]);
  const [showTocDropdown, setShowTocDropdown] = useState(false);
  const [activeShortcut, setActiveShortcut] = useState<string | null>(null);

  // Document internal search state
  const [searchTerm, setSearchTerm] = useState("");
  const [matchesCount, setMatchesCount] = useState(0);
  const [currentMatchIdx, setCurrentMatchIdx] = useState(0);
  const [matchElements, setMatchElements] = useState<Element[]>([]);

  // Toast feedback for navigation
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2500);
  };

  // 1. Build Table of Contents dynamically when HTML is loaded
  useEffect(() => {
    if (!docModal?.html || !containerRef.current) return;

    const container = containerRef.current;
    // Find all section title elements
    const headingEls = container.querySelectorAll(
      ".AmmAnnexeTitre1, .AmmNoticeTitre1, .AmmAnnexeTitre2, .AmmNoticeTitre2, .AmmAnnexeTitre3, h1, h2, h3"
    );

    const items: TocItem[] = [];
    headingEls.forEach((el, index) => {
      const title = el.textContent?.trim();
      if (title && title.length > 2) {
        const id = `toc-section-${index}`;
        el.setAttribute("id", id);

        let type: "titre1" | "titre2" | "titre3" = "titre1";
        if (el.classList.contains("AmmAnnexeTitre2") || el.classList.contains("AmmNoticeTitre2") || el.tagName === "H2") {
          type = "titre2";
        } else if (el.classList.contains("AmmAnnexeTitre3") || el.tagName === "H3") {
          type = "titre3";
        }

        items.push({ id, title, type });
      }
    });

    setToc(items);
  }, [docModal?.html]);

  // 2. Jump to specific TOC item
  const jumpToToc = (id: string, title: string) => {
    setShowTocDropdown(false);
    if (!containerRef.current) return;

    const el = containerRef.current.querySelector(`#${id}`);
    if (el) {
      highlightAndScroll(el);
      showToast(`Rubrique : "${title}"`);
    }
  };

  // 3. Jump to shortcut category
  const jumpToShortcut = (shortcutId: string, keywords: string[], label: string) => {
    setActiveShortcut(shortcutId);
    if (!containerRef.current) return;

    const container = containerRef.current;
    const allEls = Array.from(
      container.querySelectorAll("p, div, span, h1, h2, h3, a, td, th")
    ) as Element[];

    const normKeywords = keywords.map(normalizeText);

    let targetEl: Element | null = null;

    // Search for element with matching keyword
    for (const kw of normKeywords) {
      const match = allEls.find(el => {
        const text = normalizeText(el.textContent || "");
        return text.includes(kw) && text.length < 300; // Prefer heading or focused block
      });
      if (match) {
        targetEl = match;
        break;
      }
    }

    if (targetEl) {
      highlightAndScroll(targetEl);
      showToast(`Navigué vers : ${label}`);
    } else {
      showToast(`Section "${label}" non trouvée spécifiquement dans ce document.`);
    }
  };

  // 4. Highlight and scroll helper
  const highlightAndScroll = (targetEl: Element) => {
    targetEl.scrollIntoView({ behavior: "smooth", block: "center" });

    // Highlight effect
    targetEl.classList.add("ring-4", "ring-teal-400", "bg-amber-100", "rounded-md", "transition-all", "duration-300");
    setTimeout(() => {
      targetEl.classList.remove("ring-4", "ring-teal-400", "bg-amber-100");
    }, 2500);
  };

  // 5. In-Document Search logic
  useEffect(() => {
    if (!searchTerm.trim() || !containerRef.current) {
      setMatchesCount(0);
      setMatchElements([]);
      setCurrentMatchIdx(0);
      return;
    }

    const normQuery = normalizeText(searchTerm);
    const container = containerRef.current;
    const elements = Array.from(container.querySelectorAll("p, td, li, span, h1, h2, h3")) as Element[];

    const matched: Element[] = [];
    elements.forEach(el => {
      const text = normalizeText(el.textContent || "");
      if (text.includes(normQuery) && el.children.length === 0) {
        matched.push(el);
      }
    });

    setMatchElements(matched);
    setMatchesCount(matched.length);
    setCurrentMatchIdx(0);

    if (matched.length > 0) {
      highlightAndScroll(matched[0]);
    }
  }, [searchTerm]);

  const handleNextMatch = () => {
    if (matchElements.length === 0) return;
    const nextIdx = (currentMatchIdx + 1) % matchElements.length;
    setCurrentMatchIdx(nextIdx);
    highlightAndScroll(matchElements[nextIdx]);
  };

  const handlePrevMatch = () => {
    if (matchElements.length === 0) return;
    const prevIdx = (currentMatchIdx - 1 + matchElements.length) % matchElements.length;
    setCurrentMatchIdx(prevIdx);
    highlightAndScroll(matchElements[prevIdx]);
  };

  if (!docModal || !docModal.open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-slate-900/60 backdrop-blur-xs overflow-hidden">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 15 }}
        transition={{ duration: 0.2 }}
        className="bg-white w-full max-w-5xl h-[92vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-slate-200"
      >
        {/* Modal Top Bar */}
        <div className="px-4 sm:px-5 py-3 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-2 shrink-0 border-b border-slate-800">
          <div className="flex items-center gap-3 min-w-0">
            <div className={`p-2 rounded-xl shrink-0 ${docModal.type === "R" ? "bg-blue-600 shadow-md shadow-blue-900/50" : "bg-emerald-600 shadow-md shadow-emerald-900/50"}`}>
              <FileText className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[10px] sm:text-xs uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-white/15 text-white backdrop-blur-xs">
                  {docModal.type === "R" ? "RCP Officiel (ANSM)" : "Notice Patient Officielle"}
                </span>
                <span className="text-[11px] font-mono text-slate-300 hidden sm:inline">CIS: {docModal.cis}</span>
              </div>
              <h3 className="text-xs sm:text-sm md:text-base font-bold text-white truncate mt-0.5">
                {docModal.medName}
              </h3>
            </div>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
            {/* View Mode Toggle Switch */}
            <div className="bg-slate-800/80 p-0.5 rounded-lg border border-slate-700/60 flex items-center gap-0.5 text-xs">
              <button
                type="button"
                onClick={() => setViewMode("html")}
                className={`px-2.5 py-1 rounded-md font-medium text-[11px] transition-all cursor-pointer ${
                  viewMode === "html" ? "bg-teal-600 text-white shadow-xs font-bold" : "text-slate-300 hover:text-white"
                }`}
              >
                Vue Adaptée
              </button>
              <button
                type="button"
                onClick={() => setViewMode("iframe")}
                className={`px-2.5 py-1 rounded-md font-medium text-[11px] transition-all cursor-pointer ${
                  viewMode === "iframe" ? "bg-teal-600 text-white shadow-xs font-bold" : "text-slate-300 hover:text-white"
                }`}
              >
                Web Iframe
              </button>
            </div>

            <a
              href={docModal.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold rounded-lg flex items-center gap-1 transition-colors"
              title="Ouvrir sur le site officiel gouv.fr dans un nouvel onglet"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Ouvrir gouv.fr</span>
            </a>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
              title="Fermer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Interactive Navigation Toolbar (Quick Jump Shortcuts + Search) */}
        {!docModal.loading && viewMode === "html" && docModal.html && (
          <div className="bg-slate-100/90 border-b border-slate-200 px-4 py-2.5 flex flex-col gap-2 shrink-0">
            {/* Search Input + TOC Dropdown row */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              {/* In-Document Search Bar */}
              <div className="relative flex-1 min-w-[240px] max-w-md flex items-center">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Rechercher un mot (ex: somnolence, foie, 500mg, alcool)..."
                  className="w-full pl-9 pr-20 py-1.5 bg-white border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-teal-500 focus:outline-none placeholder:text-slate-400"
                />
                {matchesCount > 0 && (
                  <div className="absolute right-2 flex items-center gap-1 text-[11px] text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">
                    <span>
                      {currentMatchIdx + 1}/{matchesCount}
                    </span>
                    <button
                      onClick={handlePrevMatch}
                      className="p-0.5 hover:text-slate-900 rounded cursor-pointer"
                      title="Précédent"
                    >
                      <ArrowUp className="w-3 h-3" />
                    </button>
                    <button
                      onClick={handleNextMatch}
                      className="p-0.5 hover:text-slate-900 rounded cursor-pointer"
                      title="Suivant"
                    >
                      <ArrowDown className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>

              {/* Dynamic TOC Dropdown Button */}
              {toc.length > 0 && (
                <div className="relative">
                  <button
                    onClick={() => setShowTocDropdown(!showTocDropdown)}
                    className="px-3 py-1.5 bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 text-xs font-semibold rounded-lg flex items-center gap-2 transition-colors cursor-pointer shadow-2xs"
                  >
                    <List className="w-4 h-4 text-teal-600" />
                    <span>Sommaire complet ({toc.length})</span>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                  </button>

                  <AnimatePresence>
                    {showTocDropdown && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 5 }}
                        className="absolute right-0 mt-1.5 w-80 max-h-80 overflow-y-auto bg-white border border-slate-200 rounded-xl shadow-xl z-30 p-2 text-xs space-y-1"
                      >
                        <div className="px-2 py-1.5 font-bold text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-100 flex items-center justify-between">
                          <span>Rubriques du document</span>
                          <span>{toc.length} sections</span>
                        </div>
                        {toc.map((item) => (
                          <button
                            key={item.id}
                            onClick={() => jumpToToc(item.id, item.title)}
                            className={`w-full text-left px-2.5 py-1.5 rounded-lg transition-colors text-slate-700 hover:bg-teal-50 hover:text-teal-900 truncate block cursor-pointer ${
                              item.type === "titre1" ? "font-bold text-slate-900" : item.type === "titre2" ? "pl-5 font-medium" : "pl-8 text-slate-500"
                            }`}
                          >
                            {item.title}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Quick Navigation Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar pt-1 border-t border-slate-200/60">
              <span className="text-[11px] font-bold text-slate-400 whitespace-nowrap shrink-0 mr-1 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-500" />
                Accès rapide :
              </span>
              {SHORTCUTS.map((sc) => {
                const Icon = sc.icon;
                const isSelected = activeShortcut === sc.id;
                return (
                  <button
                    key={sc.id}
                    onClick={() => jumpToShortcut(sc.id, sc.keywords, sc.label)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold border flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-2xs ${
                      sc.color
                    } ${isSelected ? "ring-2 ring-teal-500 font-bold" : ""}`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{sc.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Modal Body */}
        <div ref={bodyScrollRef} className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-50 text-slate-800 relative">
          {/* Toast Notification */}
          <AnimatePresence>
            {toastMsg && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="sticky top-2 z-20 mx-auto max-w-md bg-slate-900 text-white text-xs font-medium px-4 py-2 rounded-xl shadow-lg flex items-center gap-2 justify-center"
              >
                <Check className="w-4 h-4 text-emerald-400" />
                <span>{toastMsg}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {docModal.loading ? (
            <div className="py-24 flex flex-col items-center justify-center text-slate-400">
              <RefreshCw className="w-8 h-8 animate-spin text-teal-600 mb-3" />
              <span className="text-sm font-medium text-slate-600">Chargement du document officiel...</span>
              <span className="text-xs text-slate-400 mt-1">Interrogation de la Base Publique des Médicaments (gouv.fr)</span>
            </div>
          ) : viewMode === "iframe" ? (
            <div className="w-full h-full min-h-[450px] flex flex-col bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
              <div className="bg-slate-100 px-4 py-2 text-xs text-slate-600 border-b border-slate-200 flex items-center justify-between shrink-0">
                <span>Page officielle intégrée : <strong>{docModal.officialUrl}</strong></span>
                <a
                  href={docModal.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-700 hover:underline font-semibold flex items-center gap-1"
                >
                  Plein écran <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <iframe
                src={docModal.officialUrl}
                className="w-full flex-1 min-h-[400px] border-0"
                title={`Document Officiel ${docModal.medName}`}
              />
            </div>
          ) : docModal.error ? (
            <div className="py-12 px-6 bg-white rounded-xl border border-slate-200 text-center max-w-xl mx-auto shadow-xs">
              <AlertCircle className="w-10 h-10 text-amber-500 mx-auto mb-3" />
              <h4 className="text-base font-bold text-slate-900 mb-2">Aperçu du document</h4>
              <p className="text-xs text-slate-600 leading-relaxed mb-6">
                {docModal.error}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setViewMode("iframe")}
                  className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors w-full sm:w-auto cursor-pointer"
                >
                  Charger la page web intégrée (Iframe)
                </button>
                <a
                  href={docModal.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors w-full sm:w-auto"
                >
                  Ouvrir sur gouv.fr <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          ) : docModal.html ? (
            <div ref={containerRef} className="bg-white rounded-xl p-4 sm:p-8 border border-slate-200 shadow-xs max-w-none text-slate-800">
              <div
                dangerouslySetInnerHTML={{ __html: docModal.html }}
                className="rcp-content font-sans text-xs sm:text-sm space-y-4"
              />
            </div>
          ) : (
            <div className="py-12 text-center text-slate-400 text-xs">
              Aucun contenu trouvé.
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-5 py-3 bg-white border-t border-slate-200 text-slate-400 text-xs flex items-center justify-between shrink-0">
          <span className="flex items-center gap-1.5 text-[11px] text-slate-600">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Base de données publique des médicaments — Ministère de la Santé & ANSM</span>
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-lg transition-colors cursor-pointer"
          >
            Fermer
          </button>
        </div>
      </motion.div>
    </div>
  );
};
