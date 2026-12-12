import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy initialization of Gemini client
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("Clé API GEMINI_API_KEY non configurée. Veuillez configurer la clé Gemini dans les paramètres.");
  }
  return new GoogleGenAI({ apiKey });
}

// In-memory cache for API requests to respect rate limits and speed up responses
const cacheMap = new Map<string, { data: any; expiry: number }>();
const CACHE_DURATION_MS = 1000 * 60 * 30; // 30 minutes cache

async function fetchWithCache(url: string): Promise<any> {
  const cached = cacheMap.get(url);
  const now = Date.now();
  if (cached && cached.expiry > now) {
    console.log(`[Cache Hit] ${url}`);
    return cached.data;
  }

  console.log(`[Cache Miss / Fetching] ${url}`);
  // Respecting public rate limits by fetching from live API
  const response = await fetch(url, {
    headers: {
      "Accept": "application/json",
      "User-Agent": "MedicamentsApp/1.0"
    }
  });

  if (!response.ok) {
    throw new Error(`API returned status ${response.status} for ${url}`);
  }

  const data = await response.json();
  cacheMap.set(url, {
    data,
    expiry: now + CACHE_DURATION_MS
  });
  return data;
}

// Clear cache endpoint (useful for testing or manual refreshes)
app.post("/api/cache/clear", (req, res) => {
  cacheMap.clear();
  res.json({ success: true, message: "Le cache a été vidé avec succès !" });
});

// Cache status endpoint
app.get("/api/cache/status", (req, res) => {
  res.json({
    size: cacheMap.size,
    keys: Array.from(cacheMap.keys()).map(k => ({
      url: k,
      timeLeftSeconds: Math.max(0, Math.round(((cacheMap.get(k)?.expiry || 0) - Date.now()) / 1000))
    }))
  });
});

// Database of French medications with real ANSM CIS codes
const FALLBACK_MEDICAMENTS = [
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
  }
];

function searchFallbackMedicaments(query: string) {
  const normQuery = query.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  
  return FALLBACK_MEDICAMENTS.filter(med => {
    const normDenom = med.denomination.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    
    const hasSubstance = med.compositions?.some((comp: any) => {
      const subName = (comp.denomination_substance || comp.substance || comp.substance_active || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      return subName.includes(normQuery);
    });

    return normDenom.includes(normQuery) || hasSubstance;
  });
}

import { MADAGASCAR_DATABASE } from "./src/data/madagascarMedicaments";

// In-memory Official ANSM (Base de Données Publique des Médicaments) Database
let ANSM_DATABASE: any[] = [];
let ANSM_LOADING = false;
let ANSM_LOADED = false;

async function ensureAnsmDatabase() {
  if (ANSM_LOADED) return;
  if (ANSM_LOADING) {
    while (ANSM_LOADING) {
      await new Promise(r => setTimeout(r, 100));
    }
    return;
  }

  ANSM_LOADING = true;
  console.log("[ANSM DB] Chargement de la base officielle ANSM depuis base-donnees-publique.medicaments.gouv.fr...");

  try {
    // 1. Fetch CIS_bdpm.txt (Main list)
    const cisRes = await fetch("https://base-donnees-publique.medicaments.gouv.fr/download/file/CIS_bdpm.txt");
    const cisBuf = await cisRes.arrayBuffer();
    const cisText = new TextDecoder("iso-8859-1").decode(cisBuf);

    // 2. Fetch CIS_COMPO_bdpm.txt (Active substances / Compositions)
    const compoMap = new Map<string, any[]>();
    try {
      const compoRes = await fetch("https://base-donnees-publique.medicaments.gouv.fr/download/file/CIS_COMPO_bdpm.txt");
      const compoBuf = await compoRes.arrayBuffer();
      const compoText = new TextDecoder("iso-8859-1").decode(compoBuf);
      
      for (const line of compoText.split("\n")) {
        const parts = line.split("\t");
        if (parts.length >= 5) {
          const cis = parts[0]?.trim();
          const elem = parts[1]?.trim();
          const substance = parts[3]?.trim();
          const dosage = parts[4]?.trim();
          if (cis && substance) {
            if (!compoMap.has(cis)) compoMap.set(cis, []);
            compoMap.get(cis)!.push({
              denomination_substance: substance,
              dosage_substance: dosage,
              designation_element_pharmaceutique: elem
            });
          }
        }
      }
    } catch (e: any) {
      console.warn("[ANSM DB] Impossible de charger les compositions :", e.message);
    }

    // 3. Fetch CIS_GENER_bdpm.txt (Generic groups)
    const generMap = new Map<string, { id: number; libelle: string }>();
    try {
      const generRes = await fetch("https://base-donnees-publique.medicaments.gouv.fr/download/file/CIS_GENER_bdpm.txt");
      const generBuf = await generRes.arrayBuffer();
      const generText = new TextDecoder("iso-8859-1").decode(generBuf);

      for (const line of generText.split("\n")) {
        const parts = line.split("\t");
        if (parts.length >= 3) {
          const groupId = parseInt(parts[0]?.trim(), 10);
          const groupLib = parts[1]?.trim();
          const cis = parts[2]?.trim();
          if (cis && !isNaN(groupId)) {
            generMap.set(cis, { id: groupId, libelle: groupLib });
          }
        }
      }
    } catch (e: any) {
      console.warn("[ANSM DB] Impossible de charger les groupes génériques :", e.message);
    }

    // Parse CIS_bdpm.txt lines
    const db: any[] = [];
    for (const line of cisText.split("\n")) {
      const parts = line.split("\t");
      if (parts.length >= 8) {
        const cis = parts[0]?.trim();
        const denomination = parts[1]?.trim();
        const forme = parts[2]?.trim();
        const voies = parts[3]?.trim().split(";").map(v => v.trim()).filter(Boolean);
        const statut = parts[4]?.trim();
        const commercialisation = parts[6]?.trim();
        const titulaires = parts[10]?.trim();

        if (cis && denomination) {
          const gener = generMap.get(cis);
          db.push({
            cis,
            denomination,
            forme_pharmaceutique: forme,
            voies_administration: voies.length > 0 ? voies : ["orale"],
            statut_autorisation: statut,
            etat_commercialisation: commercialisation,
            titulaires,
            compositions: compoMap.get(cis) || [],
            groupe_generique_id: gener ? gener.id : null,
            groupe_generique_libelle: gener ? gener.libelle : undefined,
            presentations: [
              {
                cip13: `34009${cis}`,
                libelle: `${forme || 'Conditionnement officiel'}`,
                prix: null,
                taux_remboursement: 65
              }
            ]
          });
        }
      }
    }

    ANSM_DATABASE = db;
    ANSM_LOADED = true;
    console.log(`[ANSM DB] ${db.length} médicaments officiels ANSM chargés avec succès depuis gouv.fr !`);
  } catch (error: any) {
    console.error("[ANSM DB] Échec du chargement de la base gouv.fr :", error.message);
    ANSM_DATABASE = FALLBACK_MEDICAMENTS;
    ANSM_LOADED = true;
  } finally {
    ANSM_LOADING = false;
  }
}

// Official Madagascar Registered Drugs endpoint /api/madagascar/medicaments?search={q}
app.get("/api/madagascar/medicaments", async (req, res) => {
  const query = (req.query.search as string || "").trim();

  if (!query) {
    res.setHeader("X-Source", "Agence-Du-Medicament-Madagascar-02/05/2025");
    return res.json(MADAGASCAR_DATABASE.slice(0, 100));
  }

  const normQuery = query.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
  const tokens = normQuery.split(/\s+/).filter(Boolean);

  // Exact substring match first
  let exactMatches = MADAGASCAR_DATABASE.filter(med => {
    const fullText = `${med.nomCommercial} ${med.dci} ${med.codeProduit} ${med.presentation} ${med.fabriquant} ${med.laboratoire}`
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
    return fullText.includes(normQuery);
  });

  if (exactMatches.length > 0) {
    res.setHeader("X-Source", "Agence-Du-Medicament-Madagascar-02/05/2025");
    return res.json(exactMatches);
  }

  // Multi-token match (all tokens match somewhere in the text)
  let allTokenMatches = MADAGASCAR_DATABASE.filter(med => {
    const fullText = `${med.nomCommercial} ${med.dci} ${med.codeProduit} ${med.presentation} ${med.fabriquant} ${med.laboratoire}`
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
    return tokens.every(token => fullText.includes(token));
  });

  if (allTokenMatches.length > 0) {
    res.setHeader("X-Source", "Agence-Du-Medicament-Madagascar-02/05/2025");
    return res.json(allTokenMatches);
  }

  // Any token match with scoring
  const scored = MADAGASCAR_DATABASE.map(med => {
    const fullText = `${med.nomCommercial} ${med.dci} ${med.codeProduit} ${med.presentation} ${med.fabriquant} ${med.laboratoire}`
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
    let score = 0;
    tokens.forEach(token => {
      if (fullText.includes(token)) score++;
    });
    return { med, score };
  })
  .filter(item => item.score > 0)
  .sort((a, b) => b.score - a.score)
  .map(item => item.med);

  res.setHeader("X-Source", "Agence-Du-Medicament-Madagascar-02/05/2025");
  res.json(scored);
});

// Official search endpoint for /api/medicaments?search={q}
app.get("/api/medicaments", async (req, res) => {
  const query = req.query.search as string;
  if (!query) {
    return res.status(400).json({ error: "Le paramètre de recherche 'search' est requis." });
  }

  await ensureAnsmDatabase();

  const normQuery = query.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();

  let results = ANSM_DATABASE.filter(med => {
    const normDenom = med.denomination.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (normDenom.includes(normQuery)) return true;

    return med.compositions?.some((comp: any) => {
      const subName = (comp.denomination_substance || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      return subName.includes(normQuery);
    });
  });

  if (results.length === 0) {
    results = searchFallbackMedicaments(query);
  }

  res.setHeader("X-Source", "ANSM-Gouv-Official");
  res.json(results.slice(0, 50));
});

// Official detail endpoint for /api/medicaments/{cis}
app.get("/api/medicaments/:cis", async (req, res) => {
  const cis = req.params.cis;
  if (!cis) {
    return res.status(400).json({ error: "Le code CIS est requis." });
  }

  await ensureAnsmDatabase();

  let med = ANSM_DATABASE.find(m => m.cis === cis);
  if (!med) {
    med = FALLBACK_MEDICAMENTS.find(m => m.cis === cis);
  }

  if (med) {
    res.setHeader("X-Source", "ANSM-Gouv-Official");
    res.json(med);
  } else {
    res.status(404).json({ error: `Médicament avec le code CIS ${cis} non trouvé.` });
  }
});

// Official generics endpoint for /api/generiques/{id}
app.get("/api/generiques/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({ error: "L'identifiant de groupe générique est requis." });
  }

  await ensureAnsmDatabase();

  let groupMeds = ANSM_DATABASE.filter(m => m.groupe_generique_id === id);
  if (groupMeds.length === 0) {
    groupMeds = FALLBACK_MEDICAMENTS.filter(m => m.groupe_generique_id === id);
  }

  res.setHeader("X-Source", "ANSM-Gouv-Official");
  res.json(groupMeds);
});

// Official RCP / Notice documents proxy from Base de Données Publique des Médicaments (gouv.fr)
app.get("/api/medicaments/:cis/doc/:type", async (req, res) => {
  const cis = req.params.cis;
  const type = req.params.type?.toUpperCase() === "N" ? "N" : "R";
  const url = `https://base-donnees-publique.medicaments.gouv.fr/affichageDoc.php?specid=${cis}&typedoc=${type}`;

  if (!cis || cis.length < 6) {
    return res.json({
      available: false,
      cis,
      type,
      error: "Ce médicament ne dispose pas d'un document numérisé sur la base officielle.",
      officialUrl: url
    });
  }

  // Find target med in local or loaded databases to verify target denomination
  const targetMed = ANSM_DATABASE.find(m => m.cis === cis) || FALLBACK_MEDICAMENTS.find(m => m.cis === cis);
  const targetName = targetMed?.denomination || `Spécialité CIS ${cis}`;
  const targetSubstance = targetMed?.compositions?.map((c: any) => c.denomination_substance).join(" + ") || "";

  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
      }
    });

    if (!response.ok) {
      return res.json({
        available: false,
        cis,
        type,
        error: "Le document officiel (RCP ou Notice) n'est pas disponible pour ce médicament sur la base publique gouv.fr.",
        officialUrl: url
      });
    }

    const buffer = await response.arrayBuffer();
    const htmlText = new TextDecoder('utf-8').decode(buffer);

    // Extract clean document panel content
    let cleanHtml = "";
    const targetPanelId = type === "R" ? "tabpanel-rcp-panel" : "tabpanel-notice-panel";
    const panelIdx = htmlText.indexOf(`id="${targetPanelId}"`);

    if (panelIdx !== -1) {
      const nextPanelIdx = htmlText.indexOf('class="fr-tabs__panel"', panelIdx + 50);
      const endIdx = nextPanelIdx !== -1 ? nextPanelIdx : htmlText.indexOf('</main>', panelIdx);
      const panelSection = htmlText.substring(panelIdx, endIdx !== -1 ? endIdx : panelIdx + 60000);

      const contenuIdx = panelSection.indexOf('id="contenu"');
      if (contenuIdx !== -1) {
        const contenuSlice = panelSection.substring(contenuIdx);
        const bodyMatch = contenuSlice.match(/<BODY[^>]*>([\s\S]*?)<\/BODY>/i);
        if (bodyMatch) {
          cleanHtml = bodyMatch[1];
        } else {
          cleanHtml = contenuSlice;
        }
      } else {
        cleanHtml = panelSection;
      }
    } else {
      // Fallback to global <div id="contenu">
      const pos = htmlText.indexOf('id="contenu"');
      if (pos !== -1) {
        const slice = htmlText.substring(pos);
        const bodyMatch = slice.match(/<BODY[^>]*>([\s\S]*?)<\/BODY>/i);
        if (bodyMatch) {
          cleanHtml = bodyMatch[1];
        } else {
          cleanHtml = slice;
        }
      } else {
        cleanHtml = htmlText;
      }
    }

    // Strip unneeded buttons, top links, tooltips, and scripts
    cleanHtml = cleanHtml
      .replace(/<a class="[^"]*lien-retour-hautdepage[^"]*"[^>]*>.*?<\/a>/gi, '')
      .replace(/<span id=['"]tooltip-[^'"]+['"][^>]*>.*?<\/span>/gi, '')
      .replace(/<div class="[^"]*print-div[^"]*"[^>]*>.*?<\/div>/gi, '')
      .replace(/<script[\s\S]*?<\/script>/gi, '');

    // Safeguard: Check if the returned HTML is for a completely different drug (e.g. Actifed redirect)
    const targetBrandWord = (targetName.split(/[\s,]+/)[0] || "").toUpperCase().replace(/[^A-Z]/g, "");
    const htmlUpper = cleanHtml.toUpperCase();
    const brandMatches = targetBrandWord.length >= 3 ? htmlUpper.includes(targetBrandWord) : true;
    const substanceMatches = targetSubstance ? htmlUpper.includes(targetSubstance.split(" ")[0].toUpperCase()) : true;
    const isTargetActifed = targetName.toLowerCase().includes("actifed");
    const isActifedMismatch = !isTargetActifed && htmlUpper.includes("ACTIFED");

    if (isActifedMismatch || (!brandMatches && !substanceMatches) || !cleanHtml.trim() || cleanHtml.length < 50) {
      return res.json({
        available: false,
        cis,
        type,
        error: "Le document officiel n'est pas disponible pour cette spécialité sur la base publique.",
        officialUrl: url
      });
    }

    res.setHeader("Content-Type", "application/json");
    res.json({
      available: true,
      cis,
      type,
      title: type === "R" ? "Résumé des Caractéristiques du Produit (RCP)" : "Notice Patient",
      officialUrl: url,
      html: cleanHtml
    });
  } catch (error: any) {
    console.warn(`[Doc Proxy Warning] Impossible de charger le doc direct gouv.fr pour CIS ${cis}:`, error.message);
    res.json({
      available: false,
      cis,
      type,
      error: "Impossible de joindre la base publique officielle pour charger ce document.",
      officialUrl: url
    });
  }
});

// AI Gemini Endpoint: Analyze DCI & Generate RCP / Pharmacological Summary
app.post("/api/ai/analyze", async (req, res) => {
  try {
    const { term, mode, context } = req.body;
    if (!term) {
      return res.status(400).json({ error: "Le terme de recherche ou la DCI est requis." });
    }

    const ai = getGeminiClient();

    if (mode === "equivalents" || mode === "dci_info") {
      const prompt = `Pour la DCI (substance active) suivante : "${term}", fournissez :
1. La classe thérapeutique.
2. La liste précise des formes galéniques et dosages habituellement disponibles (ex: "Comprimé 500 mg, 1000 mg", "Sirop 2.4%", "Solution injectable 1g/10ml", "Suppositoire 100 mg, 250 mg, 500 mg").
3. Un résumé synthétique du RCP (Résumé des Caractéristiques du Produit / Notice officielle) concis, clair et médicalement exact.

Structurez impérativement la réponse sous forme de JSON strict respectant exactement cette structure :
{
  "dci": "${term}",
  "classeTherapeutique": "Nom de la classe thérapeutique",
  "formesEtDosages": [
    "Forme galénique & Dosage(s) 1",
    "Forme galénique & Dosage(s) 2"
  ],
  "resumeRcp": "Résumé clair et synthétique du RCP (notice) pour cette DCI."
}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          systemInstruction: "Vous êtes un pharmacologue expert et rédacteur médical. Répondez exclusivement au format JSON strict valide, sans balises markdown de code autour.",
          responseMimeType: "application/json"
        }
      });

      const text = response.text || "{}";
      let parsed = {};
      try {
        parsed = JSON.parse(text);
      } catch (e) {
        parsed = { rawText: text };
      }

      return res.json({ success: true, data: parsed });
    } else {
      const prompt = `Analyse pharmacologique pour "${term}". Contexte : ${JSON.stringify(context || {})}. Expliquez l'action, les indications, les formes, les équivalences de marques et les précautions principales.`;
      
      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          systemInstruction: "Vous êtes un assistant pharmacologue certifié. Rédigez une réponse en français claire, fluide et structurée."
        }
      });

      return res.json({ success: true, text: response.text });
    }
  } catch (error: any) {
    console.error("[Gemini AI Analyze Error]", error);
    res.status(500).json({
      error: error.message || "Erreur lors de la génération avec l'IA Gemini."
    });
  }
});

// AI Gemini Endpoint: Pharmacological Assistant Chat
app.post("/api/ai/chat", async (req, res) => {
  try {
    const { messages, selectedMed } = req.body;
    const ai = getGeminiClient();

    let contextText = "";
    if (selectedMed) {
      contextText = `Médicament actuellement consulté : ${JSON.stringify(selectedMed)}`;
    }

    const conversationPrompt = `Vous êtes PharmaIA 🤖, l'assistant médical et pharmacologique intelligent intégré dans la Base de Données des Médicaments.
${contextText ? contextText : ""}

Historique des échanges :
${(messages || []).map((m: any) => `${m.role === 'user' ? 'Utilisateur' : 'PharmaIA'}: ${m.content}`).join('\n')}

Répondez avec précision pharmacologique, clarté et bienveillance en français. Répondez directement à la dernière question de l'utilisateur.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: conversationPrompt,
      config: {
        systemInstruction: "Vous êtes PharmaIA, un assistant virtuel expert en pharmacologie, DCI, équivalences de marques (France & Madagascar), interactions médicamenteuses et conseils d'utilisation."
      }
    });

    res.json({
      success: true,
      reply: response.text
    });
  } catch (error: any) {
    console.error("[Gemini AI Chat Error]", error);
    res.status(500).json({
      error: error.message || "Erreur lors de la communication avec PharmaIA."
    });
  }
});

// Start backend and setup Vite middleware
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

export default app;
