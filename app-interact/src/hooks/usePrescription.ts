import { useState, useMemo, useCallback } from 'react';
import { Drug } from '../types';
import { analyzeInteractions } from '../services/cypEngine';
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
  cgClearance: number | null
) {
  const [prescription, setPrescription] = useState<Drug[]>([]);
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
    addedToast,
    setAddedToast,
    highlightPrescription,
    addToPrescription,
    removeFromPrescription,
    clearPrescription,
    loadExamplePrescription,
    handleCopyReport,
    handleDownloadReport,
  };
}
