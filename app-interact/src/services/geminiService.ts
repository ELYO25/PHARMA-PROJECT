import { Drug, InteractionResult } from "../types";

export async function checkAiAvailability(): Promise<boolean> {
  try {
    const res = await fetch("/api/ai/health");
    if (!res.ok) return false;
    const data = await res.json();
    return !!data.hasKey;
  } catch {
    return false;
  }
}

/**
 * Fetches the metabolic profile (CYP450) of a drug using the server AI API.
 */
export async function discoverDrugProfile(drugName: string): Promise<Partial<Drug> | null> {
  if (!drugName) return null;

  try {
    const response = await fetch("/api/ai/discover", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ drugName }),
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error || "Impossible d'analyser cette molécule via l'IA.");
    }

    return await response.json();
  } catch (error: any) {
    console.error("AI discovery error:", error);
    throw error;
  }
}

/**
 * Uses the server AI API to analyze interactions for a set of drugs.
 */
export async function analyzeInteractionsWithAI(drugs: Drug[]): Promise<InteractionResult[]> {
  if (drugs.length < 2) return [];

  try {
    const response = await fetch("/api/ai/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ drugs }),
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error || "Erreur lors de l'analyse d'interactions par l'IA.");
    }

    const data = await response.json();
    return data.interactions || [];
  } catch (error: any) {
    console.error("AI interaction analysis error:", error);
    return [];
  }
}

/**
 * Uses the server AI API to scan / extract drug names from a photograph of a prescription or drug box.
 */
export async function extractDrugsFromImage(base64Image: string, availableDrugs: string[]): Promise<string[]> {
  try {
    const response = await fetch("/api/ai/ocr", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ base64Image, availableDrugs }),
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error || "Erreur lors de la lecture d'image par l'IA.");
    }

    const data = await response.json();
    return data.molecules || [];
  } catch (error: any) {
    console.error("AI image OCR error:", error);
    return [];
  }
}

/**
 * Consults the Gemini AI Clinical Assistant with custom questions.
 */
export async function askAiPharmacist(question: string, prescription: Drug[] = []): Promise<string> {
  try {
    const response = await fetch("/api/ai/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, prescription }),
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error || "Erreur lors de la consultation de l'assistant IA.");
    }

    const data = await response.json();
    return data.answer || "";
  } catch (error: any) {
    console.error("AI Assistant error:", error);
    throw error;
  }
}


