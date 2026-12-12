import { useState } from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, Pill, Settings, Trash2 } from 'lucide-react';
import { ConstraintLevel, CytoType, Drug, Role, Strength } from '../../types';
import { saveDrug, saveRule } from '../../services/dbService';
import { deduplicateRules } from '../../services/cypEngine';

interface AdminPanelProps {
  onDrugSaved: (drug: Drug) => void;
  onRuleSaved: (rule: any, deduplicator: typeof deduplicateRules) => void;
}

export function AdminPanel({ onDrugSaved, onRuleSaved }: AdminPanelProps) {
  const [adminDrugName, setAdminDrugName] = useState('');
  const [adminDrugClasses, setAdminDrugClasses] = useState('');
  const [adminDrugInteractions, setAdminDrugInteractions] = useState<
    { cypName: CytoType; role: Role; strength: Strength }[]
  >([]);
  const [currentCypName, setCurrentCypName] = useState<CytoType>(CytoType.CYP3A4_5);
  const [currentRole, setCurrentRole] = useState<Role>(Role.SUBSTRATE);
  const [currentStrength, setCurrentStrength] = useState<Strength>(Strength.MAJOR);
  const [adminDrugMessage, setAdminDrugMessage] = useState<{
    text: string;
    isError: boolean;
  } | null>(null);

  const [adminRuleTargetA, setAdminRuleTargetA] = useState('');
  const [adminRuleTargetB, setAdminRuleTargetB] = useState('');
  const [adminRuleLevel, setAdminRuleLevel] = useState<ConstraintLevel>(ConstraintLevel.CI);
  const [adminRuleType, setAdminRuleType] = useState<'pharmacocinétique' | 'pharmacodynamique'>(
    'pharmacocinétique'
  );
  const [adminRuleMech, setAdminRuleMech] = useState('');
  const [adminRuleRec, setAdminRuleRec] = useState('');
  const [adminRuleMessage, setAdminRuleMessage] = useState<{
    text: string;
    isError: boolean;
  } | null>(null);

  const handleSaveDrug = async () => {
    if (!adminDrugName.trim()) {
      setAdminDrugMessage({ text: 'Le nom de la molécule est requis.', isError: true });
      return;
    }
    const id = adminDrugName
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]/g, '-')
      .trim();

    const newDrug: Drug = {
      id,
      name: adminDrugName.trim(),
      classes: adminDrugClasses
        .split(',')
        .map((c) => c.trim().toUpperCase())
        .filter(Boolean),
      interactions: adminDrugInteractions,
    };

    setAdminDrugMessage(null);
    const success = await saveDrug(newDrug);
    if (success) {
      onDrugSaved(newDrug);
      setAdminDrugName('');
      setAdminDrugClasses('');
      setAdminDrugInteractions([]);
      setAdminDrugMessage({
        text: `Molécule '${newDrug.name}' sauvegardée avec succès !`,
        isError: false,
      });
    } else {
      setAdminDrugMessage({ text: 'Erreur de communication avec Firestore.', isError: true });
    }
  };

  const handleSaveRule = async () => {
    if (
      !adminRuleTargetA.trim() ||
      !adminRuleTargetB.trim() ||
      !adminRuleMech.trim() ||
      !adminRuleRec.trim()
    ) {
      setAdminRuleMessage({
        text: 'Toutes les informations (*) sont obligatoires.',
        isError: true,
      });
      return;
    }

    const targetA = adminRuleTargetA.toUpperCase().trim();
    const targetB = adminRuleTargetB.toUpperCase().trim();
    const newRule = {
      targetA,
      targetB,
      level: adminRuleLevel,
      type: adminRuleType,
      mechanism: adminRuleMech,
      recommendation: adminRuleRec,
      tA: targetA,
      tB: targetB,
    };

    setAdminRuleMessage(null);
    const success = await saveRule(newRule);
    if (success) {
      onRuleSaved(newRule, deduplicateRules);
      setAdminRuleTargetA('');
      setAdminRuleTargetB('');
      setAdminRuleMech('');
      setAdminRuleRec('');
      setAdminRuleMessage({
        text: `Directives '${targetA} ⇿ ${targetB}' enregistrées !`,
        isError: false,
      });
    } else {
      setAdminRuleMessage({ text: 'Erreur de persistence Firestore.', isError: true });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, height: 0, marginBottom: 0 }}
      animate={{ opacity: 1, height: 'auto', marginBottom: 32 }}
      exit={{ opacity: 0, height: 0, marginBottom: 0 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="bg-slate-900 text-slate-100 p-6 sm:p-8 rounded-[2rem] border border-slate-850 relative overflow-hidden shadow-2xl shadow-slate-900/40 z-20"
    >
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 border-b border-slate-800 pb-4 relative z-10 w-full">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
            <Settings className="w-4.5 h-4.5 text-indigo-400" />
            Console Référentiel Expert
          </h3>
          <p className="text-slate-400 text-[10px] font-semibold mt-0.5">
            Enrichissez la base avec de nouvelles molécules et règles de sécurité en temps réel.
          </p>
        </div>
        <span className="bg-indigo-500/10 text-indigo-400 text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-widest border border-indigo-500/10 shrink-0">
          Mode Administrateur Libre
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
        {/* Formulation Molécules */}
        <div className="bg-slate-950/45 p-5 rounded-2xl border border-slate-800 space-y-4">
          <div className="border-b border-slate-800 pb-2">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] flex items-center gap-2">
              <Pill className="w-4 h-4 text-indigo-400" /> Ajouter une Molécule
            </h4>
            <p className="text-[9px] text-slate-500 font-semibold">
              Créez une molécule thérapeutique dotée d'interactions Cytochrome/Pgp.
            </p>
          </div>

          {adminDrugMessage && (
            <div
              className={`p-4 rounded-xl border text-[11px] font-bold ${
                adminDrugMessage.isError
                  ? 'bg-red-500/10 border-red-500/20 text-red-400'
                  : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
              }`}
            >
              {adminDrugMessage.text}
            </div>
          )}

          <div className="space-y-3">
            <div>
              <label className="block text-[9px] uppercase font-bold tracking-widest text-slate-400 mb-1">
                Nom chimique / Molécule (*)
              </label>
              <input
                type="text"
                placeholder="ex: Régorafénib, Lévothyroxine, Bictégravir..."
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs font-bold focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 text-white"
                value={adminDrugName}
                onChange={(e) => setAdminDrugName(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-[9px] uppercase font-bold tracking-widest text-slate-400 mb-1">
                Classes Thérapeutiques (*)
              </label>
              <input
                type="text"
                placeholder="ex: ANTIVIRAUX, INHIBITEURS DE L'INTÉGRASE (séparées par virgules)"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs font-bold focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 text-white"
                value={adminDrugClasses}
                onChange={(e) => setAdminDrugClasses(e.target.value)}
              />
            </div>

            <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800 space-y-3">
              <label className="block text-[9px] uppercase font-bold tracking-widest text-slate-400 mb-1 border-b border-slate-800 pb-1">
                Interactions Cytochromes & Pgp
              </label>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[8px] uppercase tracking-wider text-slate-500 mb-0.5">
                    Enzyme / Glyco
                  </label>
                  <select
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2 py-1.5 text-[10px] font-semibold text-white focus:outline-none"
                    value={currentCypName}
                    onChange={(e) => setCurrentCypName(e.target.value as CytoType)}
                  >
                    {Object.values(CytoType).map((v) => (
                      <option key={v} value={v}>
                        {v}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[8px] uppercase tracking-wider text-slate-500 mb-0.5">
                    Rôle CYP
                  </label>
                  <select
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2 py-1.5 text-[10px] font-semibold text-white focus:outline-none"
                    value={currentRole}
                    onChange={(e) => setCurrentRole(e.target.value as Role)}
                  >
                    {Object.values(Role).map((v) => (
                      <option key={v} value={v}>
                        {v}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[8px] uppercase tracking-wider text-slate-500 mb-0.5">
                    Force
                  </label>
                  <select
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2 py-1.5 text-[10px] font-semibold text-white focus:outline-none"
                    value={currentStrength}
                    onChange={(e) => setCurrentStrength(e.target.value as Strength)}
                  >
                    {Object.values(Strength).map((v) => (
                      <option key={v} value={v}>
                        {v}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  setAdminDrugInteractions((prev) => [
                    ...prev,
                    { cypName: currentCypName, role: currentRole, strength: currentStrength },
                  ])
                }
                className="w-full py-1.5 bg-slate-800 hover:bg-slate-750 text-indigo-400 rounded-lg text-[9px] font-bold uppercase tracking-widest border border-slate-700 transition"
              >
                + Enregistrer Interaction
              </button>

              {adminDrugInteractions.length > 0 && (
                <div className="space-y-1.5 max-h-24 overflow-y-auto pr-1">
                  {adminDrugInteractions.map((act, iIdx) => (
                    <div
                      key={iIdx}
                      className="flex justify-between items-center bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 text-[9px] font-bold"
                    >
                      <div className="flex gap-2 items-center">
                        <span className="text-white font-mono">{act.cypName}</span>
                        <span className="text-indigo-400 leading-none">{act.role}</span>
                        <span className="text-slate-500 text-[8px] leading-none">
                          ({act.strength})
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setAdminDrugInteractions((prev) => prev.filter((_, idx) => idx !== iIdx))
                        }
                        className="text-red-500 hover:text-red-400"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleSaveDrug}
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest shadow-lg shadow-indigo-600/20 transition duration-150"
            >
              Sauvegarder Molécule
            </button>
          </div>
        </div>

        {/* Formulation Règles ANSM */}
        <div className="bg-slate-950/45 p-5 rounded-2xl border border-slate-800 space-y-4">
          <div className="border-b border-slate-800 pb-2">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-500" /> Ajouter une Directive ANSM
            </h4>
            <p className="text-[9px] text-slate-500 font-semibold">
              Spécifiez une directive de contre-indication, précaution ou alerte clinique.
            </p>
          </div>

          {adminRuleMessage && (
            <div
              className={`p-4 rounded-xl border text-[11px] font-bold ${
                adminRuleMessage.isError
                  ? 'bg-red-500/10 border-red-500/20 text-red-400'
                  : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
              }`}
            >
              {adminRuleMessage.text}
            </div>
          )}

          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[9px] uppercase font-bold tracking-widest text-slate-400 mb-1">
                  Cible Alpha (*)
                </label>
                <input
                  type="text"
                  placeholder="Molécule ou Classe"
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs font-bold focus:outline-none focus:ring-1 focus:ring-indigo-500 text-white uppercase"
                  value={adminRuleTargetA}
                  onChange={(e) => setAdminRuleTargetA(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-[9px] uppercase font-bold tracking-widest text-slate-400 mb-1">
                  Cible Bêta (*)
                </label>
                <input
                  type="text"
                  placeholder="Molécule ou Classe"
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs font-bold focus:outline-none focus:ring-1 focus:ring-indigo-500 text-white uppercase"
                  value={adminRuleTargetB}
                  onChange={(e) => setAdminRuleTargetB(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[9px] uppercase font-bold tracking-widest text-slate-400 mb-1">
                  Niveau d'Alerte
                </label>
                <select
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-xs font-bold text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  value={adminRuleLevel}
                  onChange={(e) => setAdminRuleLevel(e.target.value as ConstraintLevel)}
                >
                  {Object.values(ConstraintLevel).map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[9px] uppercase font-bold tracking-widest text-slate-400 mb-1">
                  Type d'effet
                </label>
                <select
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-xs font-bold text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  value={adminRuleType}
                  onChange={(e) =>
                    setAdminRuleType(e.target.value as 'pharmacocinétique' | 'pharmacodynamique')
                  }
                >
                  <option value="pharmacocinétique">Pharmacocinétique</option>
                  <option value="pharmacodynamique">Pharmacodynamique</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[9px] uppercase font-bold tracking-widest text-slate-400 mb-1">
                Mécanisme Physiopathologique (*)
              </label>
              <textarea
                placeholder="ex: Augmentation des concentrations plasmatiques de la cible et risque majoré de rhabdomyolyse..."
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 text-xs font-bold focus:outline-none focus:ring-1 focus:ring-indigo-500 text-white h-16 resize-none"
                value={adminRuleMech}
                onChange={(e) => setAdminRuleMech(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-[9px] uppercase font-bold tracking-widest text-slate-400 mb-1">
                Recommandation Clinique / Action (*)
              </label>
              <textarea
                placeholder="ex: Contre-indication absolue. Envisager l'interruption temporaire du traitement..."
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 text-xs font-bold focus:outline-none focus:ring-1 focus:ring-indigo-500 text-white h-16 resize-none"
                value={adminRuleRec}
                onChange={(e) => setAdminRuleRec(e.target.value)}
              />
            </div>

            <button
              type="button"
              onClick={handleSaveRule}
              className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-[10px] uppercase tracking-widest shadow-lg shadow-amber-500/25 transition duration-150"
            >
              Sauvegarder la Directive
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
