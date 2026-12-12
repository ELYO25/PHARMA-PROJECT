import { ConstraintLevel, Drug, InteractionResult, Severity } from '../types';

export interface SearchableEntity {
  id: string;
  name: string;
  classes: string[];
  interactions: Drug['interactions'];
  normalizedName: string;
  normalizedClasses: string[];
  entityType: 'drug' | 'category';
}

export function normalizeUpper(value: string): string {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().trim();
}

export function normalizeLower(value: string): string {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

export function isDrugInPrescription(prescription: Drug[], drug: { id: string; name: string }): boolean {
  const targetName = normalizeLower(drug.name);
  return prescription.some(
    (item) => item.id === drug.id || normalizeLower(item.name) === targetName
  );
}

export function findDrugsMatchingClass(drugs: Drug[], className: string): Drug[] {
  const target = normalizeUpper(className);
  const targetWords = target.split(/\s+/).filter((w) => w.length >= 2);

  return drugs.filter((drug) =>
    drug.classes.some((cls) => {
      const current = normalizeUpper(cls);
      if (current === target) return true;

      const currentWords = current.split(/\s+/).filter((w) => w.length >= 2);
      if (targetWords.length === 0) {
        return current.includes(target) || target.includes(current);
      }

      return targetWords.every((tw) =>
        currentWords.some((cw) => {
          if (cw === tw) return true;
          if (cw.length >= 3 && tw.length >= 3) {
            return cw.startsWith(tw) || tw.startsWith(cw) || cw.endsWith(tw) || tw.endsWith(cw);
          }
          return false;
        })
      );
    })
  );
}

export function findDrugsMatchingRuleTarget(drugs: Drug[], target: string): Drug[] {
  const nt = normalizeUpper(target);
  const tWords = nt.split(/\s+/).filter((w) => w.length >= 2);

  return drugs.filter((drug) => {
    if (normalizeUpper(drug.name) === nt) return true;
    return drug.classes.some((cls) => {
      const nc = normalizeUpper(cls);
      if (nc === nt) return true;
      const cWords = nc.split(/\s+/).filter((w) => w.length >= 2);
      if (tWords.length === 0) return nc.includes(nt);
      return tWords.every((tw) => cWords.some((cw) => cw.startsWith(tw) || tw.startsWith(cw)));
    });
  });
}

export function computeCockcroftGault(
  ageStr: string,
  weightStr: string,
  creatinineStr: string,
  gender: 'male' | 'female'
): number | null {
  const age = parseFloat(ageStr);
  const weight = parseFloat(weightStr);
  const creatinine = parseFloat(creatinineStr);
  if (isNaN(age) || isNaN(weight) || isNaN(creatinine) || creatinine <= 0) return null;

  const multiplier = gender === 'male' ? 1.23 : 1.04;
  return Math.round((((140 - age) * weight * multiplier) / creatinine) * 10) / 10;
}

export function applyRenalClearanceInteractions(
  baseInteractions: InteractionResult[],
  prescription: Drug[],
  cgClearance: number | null
): InteractionResult[] {
  if (cgClearance === null) return baseInteractions;

  const results = [...baseInteractions];

  prescription.forEach((drug) => {
    const dName = normalizeUpper(drug.name);
    const dClasses = drug.classes.map(normalizeUpper);

    if (dName.includes('METFORMINE')) {
      if (cgClearance < 30) {
        results.push({
          severity: Severity.HIGH,
          constraintLevel: ConstraintLevel.CI,
          mechanism: `Clairance rénale sévère (${cgClearance} mL/min). Risque majeur d'acidose lactique grave par accumulation de metformine.`,
          recommendation:
            "L'administration de metformine est contre-indiquée en dessous de 30 mL/min de clairance. Arrêter et substituer immédiatement.",
          type: 'pharmacocinétique',
          involvedDrugs: [drug.name],
          cypName: 'Clairance Rénale' as any,
        });
      } else if (cgClearance < 45) {
        results.push({
          severity: Severity.HIGH,
          constraintLevel: ConstraintLevel.ASDEC,
          mechanism: `Insuffisance rénale modérée à sévère (ClCr ${cgClearance} mL/min). Risque accru d'acidose lactique par accumulation de metformine.`,
          recommendation:
            'Réduire la posologie de metformine de 50%. Ne pas dépasser une dose totale de 1000 mg/jour. Surveiller étroitement la fonction rénale.',
          type: 'pharmacocinétique',
          involvedDrugs: [drug.name],
          cypName: 'Clairance Rénale' as any,
        });
      } else if (cgClearance < 60) {
        results.push({
          severity: Severity.MODERATE,
          constraintLevel: ConstraintLevel.ASDEC,
          mechanism: `Insuffisance rénale légère à modérée (ClCr ${cgClearance} mL/min). Début de baisse de l'épuration rénale de la metformine.`,
          recommendation:
            'Adapter la posologie selon le RCP (dose maximale recommandée de 1500 mg/jour). Contrôler la créatininémie au moins une fois par an.',
          type: 'pharmacocinétique',
          involvedDrugs: [drug.name],
          cypName: 'Clairance Rénale' as any,
        });
      }
    }

    if (dName.includes('DABIGATRAN')) {
      if (cgClearance < 30) {
        results.push({
          severity: Severity.HIGH,
          constraintLevel: ConstraintLevel.CI,
          mechanism: `Insuffisance rénale sévère (ClCr ${cgClearance} mL/min). Le dabigatran étant éliminé à 80% par voie rénale, sa clairance effondrée entraîne un surdosage majeur et un risque hémorragique vital.`,
          recommendation:
            "Contre-indication absolue du dabigatran. Substituer immédiatement par une autre alternative thérapeutique (HBPM à dose adaptée ou AVK sous contrôle de l'INR).",
          type: 'pharmacocinétique',
          involvedDrugs: [drug.name],
          cypName: 'Clairance Rénale' as any,
        });
      } else if (cgClearance < 50) {
        results.push({
          severity: Severity.MODERATE,
          constraintLevel: ConstraintLevel.ASDEC,
          mechanism: `Insuffisance rénale modérée (ClCr ${cgClearance} mL/min). Accumulation significative et diminution de l'épuration du dabigatran.`,
          recommendation:
            'Réduire impérativement la dose à 110 mg deux fois par jour (au lieu de 150 mg deux fois par jour).',
          type: 'pharmacocinétique',
          involvedDrugs: [drug.name],
          cypName: 'Clairance Rénale' as any,
        });
      }
    }

    if (dName.includes('APIXABAN') || dName.includes('RIVAROXABAN')) {
      if (cgClearance < 15) {
        results.push({
          severity: Severity.HIGH,
          constraintLevel: ConstraintLevel.CI,
          mechanism: `Insuffisance rénale terminale (ClCr ${cgClearance} mL/min). Bioaccumulation extrêmement élevée d'anticoagulant oral direct (AOD) exposant à des hémorragies sévères.`,
          recommendation:
            'Contre-indication formelle des AOD à ce stade. Utiliser une autre méthode anticoagulante et contrôler cliniquement.',
          type: 'pharmacocinétique',
          involvedDrugs: [drug.name],
          cypName: 'Clairance Rénale' as any,
        });
      } else if (cgClearance < 30) {
        results.push({
          severity: Severity.HIGH,
          constraintLevel: ConstraintLevel.ASDEC,
          mechanism: `Insuffisance rénale sévère (ClCr ${cgClearance} mL/min). Augmentation notable des concentrations plasmatiques de l'anticoagulant oral.`,
          recommendation:
            "Réduire obligatoirement la posologie. Pour l'Apixaban: passer à 2.5 mg deux fois par jour (si un autre critère tel que l'âge >= 80 ans ou poids <= 60 kg est présent). Pour le Rivaroxaban: réduire à 15 mg une fois par jour (au lieu de 20 mg).",
          type: 'pharmacocinétique',
          involvedDrugs: [drug.name],
          cypName: 'Clairance Rénale' as any,
        });
      }
    }

    if (dName.includes('COLCHICINE')) {
      if (cgClearance < 30) {
        results.push({
          severity: Severity.HIGH,
          constraintLevel: ConstraintLevel.CI,
          mechanism: `Insuffisance rénale sévère (ClCr ${cgClearance} mL/min). Risque de toxicité systémique cumulative mortelle (neuromyopathie, aplasie médullaire) par surdosage en colchicine.`,
          recommendation:
            "Contre-indication relative ou absolue. Si l'administration est indispensable, diminuer drastiquement les posologies (ex: 0.5 mg par jour ou tous les 2 jours) et proscrire absolument toute autre molécule inhibitrice du CYP3A4 ou de la Pgp.",
          type: 'pharmacocinétique',
          involvedDrugs: [drug.name],
          cypName: 'Clairance Rénale' as any,
        });
      } else if (cgClearance < 60) {
        results.push({
          severity: Severity.MODERATE,
          constraintLevel: ConstraintLevel.ASDEC,
          mechanism: `Insuffisance rénale modérée (ClCr ${cgClearance} mL/min). L'élimination rénale de la colchicine est diminuée, augmentant sa demi-vie d'élimination.`,
          recommendation:
            "Réduire les doses maximales autorisées (ex: ne pas dépasser 0.5 mg à 1 mg par jour) et espacer les prises. Surveiller l'apparition de diarrhées, signes avant-coureurs de surdosage.",
          type: 'pharmacocinétique',
          involvedDrugs: [drug.name],
          cypName: 'Clairance Rénale' as any,
        });
      }
    }

    if (dName.includes('SPIRONOLACTONE') && cgClearance < 30) {
      results.push({
        severity: Severity.HIGH,
        constraintLevel: ConstraintLevel.CI,
        mechanism: `Insuffisance rénale sévère (ClCr ${cgClearance} mL/min). Accumulation d'un diurétique épargneur de potassium, entraînant de graves troubles du rythme cardiaque par hyperkaliémie sévère et soudaine.`,
        recommendation:
          "Contre-indication formelle. Arrêt complet et dosage d'urgence du potassium sérique (kaliémie).",
        type: 'pharmacocinétique',
        involvedDrugs: [drug.name],
        cypName: 'Clairance Rénale' as any,
      });
    }

    if (dName.includes('LITHIUM')) {
      if (cgClearance < 30) {
        results.push({
          severity: Severity.HIGH,
          constraintLevel: ConstraintLevel.CI,
          mechanism: `Insuffisance rénale sévère (ClCr ${cgClearance} mL/min). Le lithium est exclusivement filtré par les glomérules, menant à une intoxication rapide par surdosage aigu (troubles neurologiques graves, coma).`,
          recommendation:
            'Contre-indiqué ou réduction drastique de dosage sous contrôle rigoureux de la lithémie quotidiennement. Substitution recommandée.',
          type: 'pharmacocinétique',
          involvedDrugs: [drug.name],
          cypName: 'Clairance Rénale' as any,
        });
      } else if (cgClearance < 60) {
        results.push({
          severity: Severity.HIGH,
          constraintLevel: ConstraintLevel.ASDEC,
          mechanism: `Insuffisance rénale modérée (ClCr ${cgClearance} mL/min). Diminution de l'épuration glomérulaire du lithium augmentant le risque d'intoxication chronique.`,
          recommendation:
            'Mesurer la lithémie fréquemment. Ajuster précisément la dose pour maintenir un taux plasmatique efficace mais sûr. Assurer un apport hydrosodé régulier.',
          type: 'pharmacocinétique',
          involvedDrugs: [drug.name],
          cypName: 'Clairance Rénale' as any,
        });
      }
    }

    if (dName.includes('ENOXAPARINE') && cgClearance < 30) {
      results.push({
        severity: Severity.HIGH,
        constraintLevel: ConstraintLevel.ASDEC,
        mechanism: `Insuffisance rénale sévère (ClCr ${cgClearance} mL/min). Risque élevé d'accumulation de cette héparine de bas poids moléculaire (HBPM) à dose curative, menant à des accidents hémorragiques majeurs.`,
        recommendation:
          "Dans le cadre d'un traitement curatif, réduire la dose de 25% ou préférer le relais par une héparine non fractionnée (HNF) monitorée par TCA/héparinémie. Contrôler régulièrement l'activité anti-Xa.",
        type: 'pharmacocinétique',
        involvedDrugs: [drug.name],
        cypName: 'Clairance Rénale' as any,
      });
    }

    if (dClasses.includes('AINS') || dName.includes('ASPIRINE') || dName.includes('IBUPROFENE')) {
      if (cgClearance < 30) {
        results.push({
          severity: Severity.HIGH,
          constraintLevel: ConstraintLevel.CI,
          mechanism: `Insuffisance rénale sévère (ClCr ${cgClearance} mL/min). L'inhibition des prostaglandines rénales vasodilatatrices par un anti-inflammatoire non stéroïdien (AINS) provoque une vasoconstriction de l'artériole afférente glomérulaire, précipitant une insuffisance rénale aiguë et une rétention hydrosodée.`,
          recommendation:
            'Contre-indication formelle. Remplacer impérativement par des antalgiques non néphrotoxiques comme le paracétamol.',
          type: 'pharmacodynamique',
          involvedDrugs: [drug.name],
          cypName: 'Clairance Rénale' as any,
        });
      } else if (cgClearance < 60) {
        results.push({
          severity: Severity.MODERATE,
          constraintLevel: ConstraintLevel.ASDEC,
          mechanism: `Insuffisance rénale modérée (ClCr ${cgClearance} mL/min). Risque élevé de néphrotoxicité aiguë et de majoration d'une hypertension ou d'insuffisance cardiaque.`,
          recommendation:
            "Éviter l'utilisation prolongée d'AINS. Si indispensable, restreindre la durée au strict minimum et surveiller étroitement la créatininémie et la kaliémie.",
          type: 'pharmacodynamique',
          involvedDrugs: [drug.name],
          cypName: 'Clairance Rénale' as any,
        });
      }
    }
  });

  return results;
}

export function buildPrescriptionReportText(
  prescription: Drug[],
  activeRedundancies: [string, string[]][],
  interactions: InteractionResult[],
  includeTime = false
): string {
  const dateStr = includeTime
    ? `${new Date().toLocaleDateString('fr-FR')} à ${new Date().toLocaleTimeString('fr-FR')}`
    : new Date().toLocaleDateString('fr-FR');

  let reportText = `==================================================\n`;
  reportText += `   COMPTE-RENDU COMPATIBILITÉ ORDONNANCE (ANSM)   \n`;
  reportText += `   Généré le : ${dateStr}   \n`;
  reportText += `==================================================\n\n`;

  reportText += `MOLÉCULES PRESCRITES (${prescription.length}) :\n`;
  prescription.forEach((d) => {
    reportText += `- ${d.name} [Classe(s) : ${d.classes.join(', ')}]\n`;
  });
  reportText += `\n`;

  if (activeRedundancies.length > 0) {
    reportText += `DOUBLONS THÉRAPEUTIQUES DÉTECTÉS :\n`;
    activeRedundancies.forEach(([cls, list]) => {
      reportText += `⚠️ Classe [${cls}] : ${list.join(' + ')}\n`;
    });
    reportText += `\n`;
  }

  reportText += `ALERTES INTERACTIONS DETECTÉES (${interactions.length}) :\n`;
  if (interactions.length === 0) {
    reportText += `✅ Aucune interaction majeure signalée dans le référentiel.\n`;
  } else {
    interactions.forEach((inter, idx) => {
      reportText += `[Alerte #${idx + 1}] : ${inter.involvedDrugs?.join(' + ')} [Niveau : ${inter.constraintLevel || inter.severity}]\n`;
      reportText += `  - Type d'effet : ${inter.type || 'Inconnu'}\n`;
      if (inter.cypName) reportText += `  - Voie impliquée : ${inter.cypName}\n`;
      reportText += `  - Mécanisme : ${inter.mechanism}\n`;
      reportText += `  - Conseil patient : ${inter.recommendation}\n\n`;
    });
  }

  reportText += `--------------------------------------------------\n`;
  reportText += `L'absence d'alerte ne dispense pas d'une validation clinique par un pharmacien ou médecin référent.\n`;
  reportText += `==================================================\n`;

  return reportText;
}
