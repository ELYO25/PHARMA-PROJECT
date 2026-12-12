import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import cors from "cors";
import { GoogleGenAI, Type } from "@google/genai";

// Compatibility for ESM and CJS
const getFilename = () => {
  try {
    return fileURLToPath(import.meta.url);
  } catch (e) {
    return __filename;
  }
};
const getDirname = () => {
  try {
    return path.dirname(fileURLToPath(import.meta.url));
  } catch (e) {
    return __dirname;
  }
};

const _filename = getFilename();
const _dirname = getDirname();

let genAI: GoogleGenAI | null = null;
const MODEL_NAME = "gemini-3.6-flash"; 

function getAI() {
  if (!genAI) {
    let apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey.trim() === "" || apiKey === "undefined") {
      console.error("Critical: GEMINI_API_KEY is missing on server.");
      throw new Error("Configuration de l'IA manquante (GEMINI_API_KEY). Veuillez vérifier vos paramètres d'API.");
    }
    const sanitizedKey = apiKey.trim().replace(/^["']|["']$/g, '').trim();
    genAI = new GoogleGenAI({
      apiKey: sanitizedKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return genAI;
}

export const app = express();
app.use(cors()); // Enable CORS for mobile apps

async function createServer() {
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // Health Check
  app.get("/api/health", (req, res) => {
    res.json({ 
      status: "ok", 
      syncStatus: "active",
      sources: ["ANSM Thesaurus 2024", "HUG CYP Table 2025"],
      timestamp: new Date().toISOString() 
    });
  });

  // AI Health Check for Front-end (Checking environment variable only)
  app.get("/api/ai/health", (req, res) => {
    const key = process.env.GEMINI_API_KEY;
    res.json({ 
      hasKey: !!key && key !== "undefined" && key !== "",
      model: MODEL_NAME,
      mode: "server"
    });
  });

  // AI Endpoint: Discover drug metabolic profile
  app.post("/api/ai/discover", async (req, res) => {
    try {
      const { drugName } = req.body;
      if (!drugName || typeof drugName !== "string") {
        return res.status(400).json({ error: "Le nom de la molécule est requis." });
      }
      const ai = getAI();
      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: `Analysez le profil métabolique détaillé du médicament ou de la molécule "${drugName}" selon les référentiels ANSM et HUG. 
        Retournez un objet JSON structuré avec :
        - name: nom propre de la molécule (string)
        - classes: liste des classes thérapeutiques (array of string)
        - interactions: liste d'objets avec :
          - cypName: un des types (1A2, 2B6, 2C8, 2C9, 2C19, 2D6, 2E1, 3A4/5, Pgp)
          - role: substrate, inhibitor ou inducer
          - strength: major, minor, strong ou moderate
          - hasActiveMetabolite: boolean`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              classes: { type: Type.ARRAY, items: { type: Type.STRING } },
              interactions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    cypName: { type: Type.STRING },
                    role: { type: Type.STRING },
                    strength: { type: Type.STRING },
                    hasActiveMetabolite: { type: Type.BOOLEAN }
                  },
                  required: ["cypName", "role", "strength"]
                }
              }
            },
            required: ["name", "classes", "interactions"]
          }
        }
      });

      const text = response.text;
      if (!text) throw new Error("Réponse vide générée par l'IA.");
      const data = JSON.parse(text);
      return res.json({
        id: drugName.toLowerCase().replace(/\s+/g, '_'),
        ...data
      });
    } catch (err: any) {
      console.error("Erreur discovery IA:", err);
      return res.status(500).json({ error: err.message || "Erreur lors de la découverte de la molécule." });
    }
  });

  // AI Endpoint: Deep Interaction Analysis
  app.post("/api/ai/analyze", async (req, res) => {
    try {
      const { drugs } = req.body;
      if (!drugs || !Array.isArray(drugs) || drugs.length < 2) {
        return res.status(400).json({ error: "Au moins 2 molécules sont requises pour l'analyse d'interactions." });
      }
      const ai = getAI();
      const drugNames = drugs.map((d: any) => d.name).join(", ");

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: `En tant qu'expert clinicien, analysez les interactions médicamenteuses potentielles et les risques pharmacologiques entre les molécules suivantes : ${drugNames}.
        Prenez en compte les mécanismes pharmacocinétiques (cytochromes CYP450, transporteurs Pgp) et pharmacodynamiques (synergie de toxicité, allongement du QT, risque hémorragique, etc.).
        Retournez un tableau JSON d'objets avec :
        - type: "pharmacocinétique" ou "pharmacodynamique"
        - severity: "high" ou "moderate" ou "low"
        - mechanism: explication synthétique et précise du risque ou de la compétition enzymatique
        - recommendation: conduite à tenir clinique ou posologique pratique
        - constraintLevel: "CI" (Contre-indication), "ASDEC" (Association déconseillée), "PE" (Précaution d'emploi) ou "APEC" (A prendre en compte)`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                type: { type: Type.STRING },
                severity: { type: Type.STRING },
                mechanism: { type: Type.STRING },
                recommendation: { type: Type.STRING },
                constraintLevel: { type: Type.STRING }
              },
              required: ["severity", "mechanism", "recommendation"]
            }
          }
        }
      });

      const text = response.text;
      const result = text ? JSON.parse(text) : [];
      return res.json({ interactions: result });
    } catch (err: any) {
      console.error("Erreur analyse IA:", err);
      return res.status(500).json({ error: err.message || "Erreur lors de l'analyse d'interactions par l'IA." });
    }
  });

  // AI Endpoint: Prescription & Drug Photo OCR Scanning
  app.post("/api/ai/ocr", async (req, res) => {
    try {
      const { base64Image, availableDrugs = [] } = req.body;
      if (!base64Image) {
        return res.status(400).json({ error: "L'image est requise." });
      }
      const ai = getAI();
      const cleanBase64 = base64Image.split(',')[1] || base64Image;
      const part = {
        inlineData: {
          data: cleanBase64,
          mimeType: "image/jpeg"
        }
      };

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: [
          part,
          `Vous êtes un pharmacien expert en analyse d'ordonnances et de conditionnements pharmaceutiques.
          Analysez cette photo et identifiez TOUTES les molécules actives / DCI répertoriées ou visibles.
          Faites correspondre les éléments trouvés avec les molécules du référentiel si possible :
          ${availableDrugs.join(", ")}
          
          Retournez un tableau JSON uniquement contenant la liste des noms de molécules reconnues (ex: ["Aspirine", "Apixaban"]).`
        ],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        }
      });

      const text = response.text;
      const molecules = text ? JSON.parse(text) : [];
      return res.json({ molecules });
    } catch (err: any) {
      console.error("Erreur OCR IA:", err);
      return res.status(500).json({ error: err.message || "Erreur lors de la lecture d'image par l'IA." });
    }
  });

  // AI Endpoint: Clinical Assistant Chat & Q&A
  app.post("/api/ai/ask", async (req, res) => {
    try {
      const { question, prescription = [] } = req.body;
      if (!question || typeof question !== "string" || !question.trim()) {
        return res.status(400).json({ error: "Une question médicale ou pharmaceutique est requise." });
      }
      const ai = getAI();
      const prescriptionContext = prescription.length > 0
        ? `\nMolécules actuellement dans l'ordonnance active : ${prescription.map((d: any) => d.name).join(", ")}.`
        : "";

      const prompt = `Vous êtes l'Assistant IA Pharmaceutique référent, conçu pour appuyer la décision clinique des professionnels de santé.
Vos réponses sont fondées sur les principes fondamentaux du Thesaurus des interactions médicamenteuses de l'ANSM et des tables pharmacogénomiques HUG.
${prescriptionContext}

Question du professionnel : "${question.trim()}"

Fournissez une réponse structurée, concise et directement exploitable cliniquement. Incluez :
1. Réponse synthétique ou avis clinique direct
2. Mécanisme d'action ou risque pharmacologique sous-jacent
3. Recommandations pratiques, posologiques ou alternatives thérapeutiques si approprié.`;

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt
      });

      return res.json({ answer: response.text || "Aucune réponse générée par l'IA." });
    } catch (err: any) {
      console.error("Erreur consultation IA:", err);
      return res.status(500).json({ error: err.message || "Erreur lors de la consultation de l'assistant IA." });
    }
  });

  app.get("/api/stats", (req, res) => {
    res.json({
      activeUsers: Math.floor(Math.random() * 100),
      sessionDuration: "12m",
      serverVersion: "1.2.0"
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  // Always listen on port 3000 as required by the platform environment
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Serveur démarré sur port ${PORT} (mode: ${process.env.NODE_ENV || 'development'})`);
  });
}

createServer();
