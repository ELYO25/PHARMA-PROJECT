import { useState, useMemo, useCallback } from 'react';
import { Drug, InteractionResult } from '../types';
import { analyzeInteractions } from '../services/cypEngine';
import { analyzeInteractionsWithAI } from '../services/geminiService';
import {
  applyRenalClearanceInteractions,
  buildPrescriptionReportText,
  isDrugInPrescription,
} from '../utils/clinicalUtils';

export interface ToastNotification {
  name: string;
  id: string;
  action: 'added' | 'already';
}

export function usePrescription(
  drugs: Drug[],
  rules: any[],
  cgClearance: number | null,
  isOnline: boolean
) {
  const [prescription, setPrescription] = useState<Drug[]>([]);
  const [aiInteractions, setAiInteractions] = useState<InteractionResult[]>([]);
  const [isAnalyzingAI, setIsAnalyzingAI] = useState(false);
  const [addedToast, setAddedToast] = useState<ToastNotification | null>(null);
  const [highlightPrescription, setHighlightPrescription] = useState(false);

  const interactions = useMemo(() => {
    const baseInteractions = analyzeInteractions(prescription, rules);
    return applyRenalClearanceInteractions(baseInteractions, prescription, cgClearance);
  }, [prescription, rules, cgClearance]);

  const activeRedundancies = useMemo(() => {
    const classGroups: Record<string, string[]> = {};
    prescription.forEach((drug) => {
      drug.classes.forEach((cls) => {
        if (!classGroups[cls]) classGroups[cls] = [];
        classGroups[cls].push(drug.name);
      });
    });
    return Object.entries(classGroups).filter(([, list]) => list.length > 1);
  }, [prescription]);

  const addToPrescription = useCallback((drug: Drug) => {
    setPrescription((prev) => {
      const alreadyIn = isDrugInPrescription(prev, drug);
      if (!alreadyIn) {
        if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
          try {
            navigator.vibrate([30, 40, 30]);
          } catch {
            // ignore vibration failure
          }
        }
        setAddedToast({ name: drug.name, id: drug.id, action: 'added' });
        setHighlightPrescription(true);
        setTimeout(() => setHighlightPrescription(false), 1500);
        setTimeout(() => setAddedToast(null), 3500);
        return [...prev, drug];
      }

      if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        try {
          navigator.vibrate(20);
        } catch {
          // ignore vibration failure
        }
      }
      setAddedToast({ name: drug.name, id: drug.id, action: 'already' });
      setTimeout(() => setAddedToast(null), 2500);
      return prev;
    });
  }, []);

  const removeFromPrescription = useCallback((drugId: string) => {
    setPrescription((prev) => prev.filter((d) => d.id !== drugId));
  }, []);

  const clearPrescription = useCallback(() => {
    setPrescription([]);
  }, []);

  const loadExamplePrescription = useCallback(() => {
    const aspirine = drugs.find(
      (d) => d.id === 'aspirine' || d.name.toLowerCase().includes('aspirine')
    );
    const apixaban = drugs.find(
      (d) => d.id === 'apixaban' || d.name.toLowerCase().includes('apixaban')
    );
    if (aspirine && apixaban) {
      setPrescription([aspirine, apixaban]);
    }
  }, [drugs]);

  const handleAIAnalysis = useCallback(async () => {
    if (prescription.length < 2) return;
    if (!isOnline) {
      alert("L'analyse approfondie IA nécessite une connexion internet.");
      return;
    }
    setIsAnalyzingAI(true);
    try {
      const results = await analyzeInteractionsWithAI(prescription);
      if (results && results.length > 0) {
        setAiInteractions(results);
      } else {
        alert("L'analyse IA n'a détecté aucune interaction supplémentaire notable.");
      }
    } catch (err: any) {
      console.error('AI Analysis error:', err);
      alert(`Erreur lors de l'analyse IA : ${err.message || 'Problème technique'}`);
    } finally {
      setIsAnalyzingAI(false);
    }
  }, [prescription, isOnline]);

  const handleCopyReport = useCallback(() => {
    if (prescription.length === 0) return;
    const reportText = buildPrescriptionReportText(
      prescription,
      activeRedundancies,
      interactions,
      true
    );
    navigator.clipboard.writeText(reportText).catch((err) => {
      console.error('Clipboard copy failed:', err);
    });
  }, [prescription, activeRedundancies, interactions]);

  const handleDownloadReport = useCallback(() => {
    if (prescription.length === 0) return;
    const reportText = buildPrescriptionReportText(
      prescription,
      activeRedundancies,
      interactions,
      false
    );
    const blob = new Blob([reportText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `compte_rendu_ordonnance_${new Date().toISOString().substring(0, 10)}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  }, [prescription, activeRedundancies, interactions]);

  return {
    prescription,
    setPrescription,
    interactions,
    activeRedundancies,
    aiInteractions,
    isAnalyzingAI,
    addedToast,
    setAddedToast,
    highlightPrescription,
    addToPrescription,
    removeFromPrescription,
    clearPrescription,
    loadExamplePrescription,
    handleAIAnalysis,
    handleCopyReport,
    handleDownloadReport,
  };
}
