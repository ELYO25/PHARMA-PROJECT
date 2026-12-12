export interface Medicament {
  cis: string;
  denomination: string;
  groupe_generique_id?: number;
  compositions?: {
    denomination_substance: string;
    dosage_substance?: string;
    designation_element_pharmaceutique?: string;
  }[];
  presentations?: {
    cip13: string;
    libelle: string;
    prix?: number | null;
    taux_remboursement?: number | null;
  }[];
  voies_administration?: string[];
  etat_commercialisation?: string;
}

export const FALLBACK_MEDICAMENTS: Medicament[] = [
  {
    cis: "69309629",
    denomination: "DOLIPRANE 1000 mg, gélule",
    groupe_generique_id: 1,
    compositions: [{ denomination_substance: "PARACÉTAMOL", dosage_substance: "1000 mg", designation_element_pharmaceutique: "gélule" }],
    presentations: [{ cip13: "3400935391157", libelle: "Plaquette(s) thermoformée(s) PVC-Aluminium de 8 gélule(s)", prix: 1.16, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "60234100",
    denomination: "DOLIPRANE 1000 mg, comprimé",
    groupe_generique_id: 1,
    compositions: [{ denomination_substance: "PARACÉTAMOL", dosage_substance: "1000 mg", designation_element_pharmaceutique: "comprimé" }],
    presentations: [{ cip13: "3400930012347", libelle: "Boite de 8 comprimés", prix: 1.08, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "63368332",
    denomination: "DOLIPRANE 500 mg, comprimé",
    groupe_generique_id: 2,
    compositions: [{ denomination_substance: "PARACÉTAMOL", dosage_substance: "500 mg", designation_element_pharmaceutique: "comprimé" }],
    presentations: [{ cip13: "3400935391218", libelle: "Plaquette de 16 comprimés", prix: 1.05, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "64539416",
    denomination: "CLAMOXYL 1 g, comprimé dispersible",
    groupe_generique_id: 5,
    compositions: [{ denomination_substance: "AMOXICILLINE ANHYDRE", dosage_substance: "1 g", designation_element_pharmaceutique: "comprimé dispersible" }],
    presentations: [{ cip13: "3400935391348", libelle: "Boite de 14 comprimés", prix: 3.52, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "64911902",
    denomination: "NUROFEN 400 mg, comprimé enrobé",
    groupe_generique_id: 3,
    compositions: [{ denomination_substance: "IBUPROFÈNE", dosage_substance: "400 mg", designation_element_pharmaceutique: "comprimé" }],
    presentations: [{ cip13: "3400935391447", libelle: "Boite de 12 comprimés", prix: 2.90, taux_remboursement: null }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "68081368",
    denomination: "SPASFON, comprimé enrobé",
    groupe_generique_id: 6,
    compositions: [{ denomination_substance: "PHLOROGLUCINOL", dosage_substance: "80 mg", designation_element_pharmaceutique: "comprimé" }],
    presentations: [{ cip13: "3400935391553", libelle: "Boite de 30 comprimés", prix: 3.12, taux_remboursement: 30 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "63636264",
    denomination: "GAVISCON, suspension buvable en flacon",
    groupe_generique_id: 7,
    compositions: [{ denomination_substance: "ALGINATE DE SODIUM", dosage_substance: "500 mg" }, { denomination_substance: "BICARBONATE DE SODIUM", dosage_substance: "267 mg" }],
    presentations: [{ cip13: "3400935391669", libelle: "Flacon de 250 ml", prix: 2.45, taux_remboursement: 15 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "60928110",
    denomination: "VENTOLINE 100 microgrammes/dose, suspension pour inhalation en flacon pressurisé",
    groupe_generique_id: 8,
    compositions: [{ denomination_substance: "SALBUTAMOL", dosage_substance: "100 µg" }],
    presentations: [{ cip13: "3400935391775", libelle: "Flacon de 200 doses", prix: 3.75, taux_remboursement: 65 }],
    voies_administration: ["inhalée"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "61833327",
    denomination: "AERIUS 5 mg, comprimé pelliculé",
    groupe_generique_id: 9,
    compositions: [{ denomination_substance: "DESLORATADINE", dosage_substance: "5 mg" }],
    presentations: [{ cip13: "3400935391881", libelle: "Boite de 30 comprimés", prix: 3.42, taux_remboursement: 35 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "64755969",
    denomination: "KARDEGIC 75 mg, poudre pour solution buvable en sachet-dose",
    groupe_generique_id: 10,
    compositions: [{ denomination_substance: "ACÉTYLSALICYLATE DE DL-LYSINE", dosage_substance: "135 mg", designation_element_pharmaceutique: "Correspondant à de l'acide acétylsalicylique (75 mg)" }],
    presentations: [{ cip13: "3400935391997", libelle: "Boite de 30 sachets", prix: 2.10, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "67143532",
    denomination: "TAHOR 10 mg, comprimé pelliculé",
    groupe_generique_id: 12,
    compositions: [{ denomination_substance: "ATORVASTATINE", dosage_substance: "10 mg" }],
    presentations: [{ cip13: "3400935392000", libelle: "Boite de 28 comprimés", prix: 6.80, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "67058605",
    denomination: "EFFERALGAN 1 g, comprimé effervescent",
    groupe_generique_id: 1,
    compositions: [{ denomination_substance: "PARACÉTAMOL", dosage_substance: "1000 mg", designation_element_pharmaceutique: "comprimé effervescent" }],
    presentations: [{ cip13: "3400935392111", libelle: "Boite de 8 comprimés effervescents", prix: 1.16, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "61208034",
    denomination: "EFFERALGAN 500 mg, comprimé",
    groupe_generique_id: 2,
    compositions: [{ denomination_substance: "PARACÉTAMOL", dosage_substance: "500 mg", designation_element_pharmaceutique: "comprimé" }],
    presentations: [{ cip13: "3400935392122", libelle: "Boite de 16 comprimés", prix: 1.05, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "61994801",
    denomination: "DAFALGAN 1 g, comprimé pelliculé",
    groupe_generique_id: 1,
    compositions: [{ denomination_substance: "PARACÉTAMOL", dosage_substance: "1000 mg" }],
    presentations: [{ cip13: "3400935392133", libelle: "Boite de 8 comprimés", prix: 1.16, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "69260655",
    denomination: "ABILIFY 10 mg (ABLEPT / ARIPIPRAZOLE), comprimé",
    groupe_generique_id: 15,
    compositions: [{ denomination_substance: "ARIPIPRAZOLE", dosage_substance: "10 mg" }],
    presentations: [{ cip13: "3400935392144", libelle: "Boite de 28 comprimés", prix: 32.50, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "66089309",
    denomination: "SYNTOCINON 5 UI/ml (SYXTEN / OXYTOCINE), solution injectable",
    groupe_generique_id: 16,
    compositions: [{ denomination_substance: "OXYTOCINE", dosage_substance: "5 UI" }],
    presentations: [{ cip13: "3400935392155", libelle: "Boite de 5 ampoules de 1 ml", prix: 4.80, taux_remboursement: 65 }],
    voies_administration: ["intraveineuse", "intramusculaire"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "60905141",
    denomination: "ZOVIRAX 200 mg (ACIVIR / ACICLOVIR DENK), comprimé",
    groupe_generique_id: 17,
    compositions: [{ denomination_substance: "ACICLOVIR", dosage_substance: "200 mg" }],
    presentations: [{ cip13: "3400935392166", libelle: "Boite de 25 comprimés", prix: 12.40, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "60228800",
    denomination: "AMOXICILLINE / ACIDE CLAVULANIQUE (AMFOCIN / AUGMENTIN) 1 g / 125 mg, comprimé pelliculé",
    groupe_generique_id: 18,
    compositions: [{ denomination_substance: "AMOXICILLINE TRIHYDRATE", dosage_substance: "1000 mg" }, { denomination_substance: "ACIDE CLAVULANIQUE", dosage_substance: "125 mg" }],
    presentations: [{ cip13: "3400935392177", libelle: "Boite de 16 comprimés pelliculés", prix: 7.20, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "66522511",
    denomination: "AMLODIPINE 5 mg (AMADAY / AMLOGARD / AMLOPRES), comprimé",
    groupe_generique_id: 19,
    compositions: [{ denomination_substance: "AMLODIPINE BESILATE", dosage_substance: "5 mg" }],
    presentations: [{ cip13: "3400935392188", libelle: "Boite de 30 comprimés", prix: 3.80, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "66522528",
    denomination: "AMLODIPINE 10 mg (AMADAY / AMLOGARD / AMLOPRES), comprimé",
    groupe_generique_id: 19,
    compositions: [{ denomination_substance: "AMLODIPINE BESILATE", dosage_substance: "10 mg" }],
    presentations: [{ cip13: "3400935392199", libelle: "Boite de 30 comprimés", prix: 5.10, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "64966601",
    denomination: "ZENTEL 400 mg (ALBENDAZOLE / ALBAZOL), comprimé à croquer",
    groupe_generique_id: 20,
    compositions: [{ denomination_substance: "ALBENDAZOLE", dosage_substance: "400 mg" }],
    presentations: [{ cip13: "3400935392200", libelle: "Boite de 1 comprimé", prix: 2.15, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "60814981",
    denomination: "AMAREL 2 mg (GLIMEPIRIDE DENK), comprimé",
    groupe_generique_id: 21,
    compositions: [{ denomination_substance: "GLIMEPIRIDE", dosage_substance: "2 mg" }],
    presentations: [{ cip13: "3400935392211", libelle: "Boite de 30 comprimés", prix: 4.50, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "60281206",
    denomination: "GLUCOPHAGE 500 mg (METFORMINE DENK), comprimé pelliculé",
    groupe_generique_id: 22,
    compositions: [{ denomination_substance: "METFORMINE CHLORHYDRATE", dosage_substance: "500 mg" }],
    presentations: [{ cip13: "3400935392222", libelle: "Boite de 30 comprimés pelliculés", prix: 2.30, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "60234113",
    denomination: "CEFTRIAXONE 1 g (ROCEPHINE / SHIFA), poudre pour solution injectable (IV/IM)",
    groupe_generique_id: 23,
    compositions: [{ denomination_substance: "CEFTRIAXONE SODIQUE", dosage_substance: "1000 mg" }],
    presentations: [{ cip13: "3400935392233", libelle: "Flacon de 1 g + solvant de 10 ml", prix: 4.20, taux_remboursement: 65 }],
    voies_administration: ["intraveineuse", "intramusculaire"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "60234114",
    denomination: "CIPROFLOXACINE 500 mg (CIFLOX / CIPROBAY), comprimé pelliculé",
    groupe_generique_id: 24,
    compositions: [{ denomination_substance: "CIPROFLOXACINE CHLORHYDRATE", dosage_substance: "500 mg" }],
    presentations: [{ cip13: "3400935392244", libelle: "Boite de 10 comprimés pelliculés", prix: 6.90, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "60234115",
    denomination: "ADRENALINE AGUETTANT 1 mg/ml, solution injectable",
    groupe_generique_id: 25,
    compositions: [{ denomination_substance: "ADRENALINE TARTRATE", dosage_substance: "1 mg" }],
    presentations: [{ cip13: "3400935392255", libelle: "Boite de 10 ampoules de 1 ml", prix: 8.50, taux_remboursement: 65 }],
    voies_administration: ["intraveineuse", "intramusculaire", "sous-cutanée"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "60234116",
    denomination: "ACECLOFENAC 100 mg (ACTINAC / SHIFA), comprimé pelliculé",
    groupe_generique_id: 26,
    compositions: [{ denomination_substance: "ACECLOFENAC", dosage_substance: "100 mg" }],
    presentations: [{ cip13: "3400935392266", libelle: "Boite de 30 comprimés pelliculés", prix: 5.60, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "60234117",
    denomination: "SPIRONOLACTONE 50 mg (ALDACTONE), comprimé sécable",
    groupe_generique_id: 27,
    compositions: [{ denomination_substance: "SPIRONOLACTONE MICRONISEE", dosage_substance: "50 mg" }],
    presentations: [{ cip13: "3400935392277", libelle: "Boite de 20 comprimés sécables", prix: 4.10, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "60234118",
    denomination: "CETIRIZINE 10 mg (ALERID / ALLERZINE), comprimé pelliculé",
    groupe_generique_id: 28,
    compositions: [{ denomination_substance: "CETIRIZINE CHLORHYDRATE", dosage_substance: "10 mg" }],
    presentations: [{ cip13: "3400935392288", libelle: "Boite de 15 comprimés", prix: 2.80, taux_remboursement: 30 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "60234119",
    denomination: "ALFUZOSINE 10 mg (XATRAL LP), comprimé à libération prolongée",
    groupe_generique_id: 29,
    compositions: [{ denomination_substance: "ALFUZOSINE CHLORHYDRATE", dosage_substance: "10 mg" }],
    presentations: [{ cip13: "3400935392299", libelle: "Boite de 30 comprimés", prix: 11.20, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "60234120",
    denomination: "ALLOPURINOL 100 mg (ALLOPURE / ZYLORIC), comprimé",
    groupe_generique_id: 30,
    compositions: [{ denomination_substance: "ALLOPURINOL", dosage_substance: "100 mg" }],
    presentations: [{ cip13: "3400935392300", libelle: "Boite de 28 comprimés", prix: 2.10, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "60234121",
    denomination: "MOPRAL 20 mg (OMÉPRAZOLE), gélule gastro-résistante",
    groupe_generique_id: 31,
    compositions: [{ denomination_substance: "OMÉPRAZOLE", dosage_substance: "20 mg" }],
    presentations: [{ cip13: "3400935392311", libelle: "Boite de 14 gélules", prix: 2.75, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "60234122",
    denomination: "OMÉPRAZOLE BIOGARAN 20 mg, gélule gastro-résistante",
    groupe_generique_id: 31,
    compositions: [{ denomination_substance: "OMÉPRAZOLE", dosage_substance: "20 mg" }],
    presentations: [{ cip13: "3400935392322", libelle: "Boite de 14 gélules", prix: 2.30, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "60234123",
    denomination: "TOPALGIC 50 mg (TRAMADOL), gélule",
    groupe_generique_id: 32,
    compositions: [{ denomination_substance: "TRAMADOL CHLORHYDRATE", dosage_substance: "50 mg" }],
    presentations: [{ cip13: "3400935392333", libelle: "Boite de 30 gélules", prix: 3.20, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "60234124",
    denomination: "LEVOTHYROX 100 microgrammes, comprimé sécable",
    groupe_generique_id: 33,
    compositions: [{ denomination_substance: "LÉVOTHYROXINE SODIQUE", dosage_substance: "100 µg" }],
    presentations: [{ cip13: "3400935392344", libelle: "Boite de 30 comprimés sécables", prix: 2.15, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "60234125",
    denomination: "LEVOTHYROX 50 microgrammes, comprimé sécable",
    groupe_generique_id: 33,
    compositions: [{ denomination_substance: "LÉVOTHYROXINE SODIQUE", dosage_substance: "50 µg" }],
    presentations: [{ cip13: "3400935392355", libelle: "Boite de 30 comprimés sécables", prix: 1.95, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "60234126",
    denomination: "VALIUM 10 mg (DIAZÉPAM), comprimé sécable",
    groupe_generique_id: 34,
    compositions: [{ denomination_substance: "DIAZÉPAM", dosage_substance: "10 mg" }],
    presentations: [{ cip13: "3400935392366", libelle: "Boite de 30 comprimés sécables", prix: 1.80, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "60234127",
    denomination: "XANAX 0,50 mg (ALPRAZOLAM), comprimé sécable",
    groupe_generique_id: 35,
    compositions: [{ denomination_substance: "ALPRAZOLAM", dosage_substance: "0.50 mg" }],
    presentations: [{ cip13: "3400935392377", libelle: "Boite de 30 comprimés sécables", prix: 2.45, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "60234128",
    denomination: "ZITHROMAX 250 mg (AZITHROMYCINE), comprimé pelliculé",
    groupe_generique_id: 36,
    compositions: [{ denomination_substance: "AZITHROMYCINE DIHYDRATE", dosage_substance: "250 mg" }],
    presentations: [{ cip13: "3400935392388", libelle: "Boite de 6 comprimés", prix: 5.10, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "60234129",
    denomination: "SOLUPRED 20 mg (PREDNISOLONE), comprimé orodispersible",
    groupe_generique_id: 37,
    compositions: [{ denomination_substance: "PREDNISOLONE METASULFOBENZOATE SODIQUE", dosage_substance: "20 mg" }],
    presentations: [{ cip13: "3400935392399", libelle: "Boite de 20 comprimés orodispersibles", prix: 3.40, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "60234130",
    denomination: "FLAGYL 500 mg (MÉTRONIDAZOLE), comprimé pelliculé",
    groupe_generique_id: 38,
    compositions: [{ denomination_substance: "MÉTRONIDAZOLE", dosage_substance: "500 mg" }],
    presentations: [{ cip13: "3400935392400", libelle: "Boite de 14 comprimés", prix: 2.80, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "60234131",
    denomination: "CARDENSIEL 5 mg (BISOPROLOL), comprimé pelliculé sécable",
    groupe_generique_id: 39,
    compositions: [{ denomination_substance: "BISOPROLOL FUMARATE", dosage_substance: "5 mg" }],
    presentations: [{ cip13: "3400935392411", libelle: "Boite de 30 comprimés pelliculés sécables", prix: 4.80, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  }
];

export function searchLocalAnsmMedicaments(query: string): Medicament[] {
  const normQuery = query.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
  
  // Combine static fallback database with any cached medicaments from previous online searches
  let combined = [...FALLBACK_MEDICAMENTS];
  try {
    const raw = typeof localStorage !== 'undefined' ? localStorage.getItem("med_offline_items_v1") : null;
    if (raw) {
      const cachedMap = JSON.parse(raw);
      const cachedList: Medicament[] = Object.values(cachedMap);
      for (const item of cachedList) {
        if (!combined.some(m => m.cis === item.cis)) {
          combined.push(item);
        }
      }
    }
  } catch (e) {
    // Ignore storage parse error
  }

  if (!normQuery) return combined;

  const tokens = normQuery.split(/\s+/).filter(Boolean);

  return combined.filter(med => {
    const normDenom = med.denomination.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const subNames = med.compositions?.map(c => 
      (c.denomination_substance || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    ).join(" ") || "";
    
    const fullSearchText = `${normDenom} ${subNames}`;

    return tokens.every(token => fullSearchText.includes(token));
  });
}

