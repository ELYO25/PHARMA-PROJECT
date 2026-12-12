/**
 * Local persistence helper for offline usage.
 * Stores searches, viewed medicines, and downloaded RCP/Notice documents
 * in localStorage so the user can use the app without any internet connection.
 */

const STORAGE_KEYS = {
  SEARCH_CACHE: "med_offline_search_cache_v1",
  MEDICAMENTS_CACHE: "med_offline_items_v1",
  DOCS_CACHE: "med_offline_docs_v1",
};

export function saveCachedSearchResults(query: string, results: any[]): void {
  try {
    const norm = query.trim().toLowerCase();
    if (!norm) return;
    const raw = localStorage.getItem(STORAGE_KEYS.SEARCH_CACHE);
    const map = raw ? JSON.parse(raw) : {};
    map[norm] = {
      results,
      savedAt: Date.now()
    };
    // Keep max 50 recent queries to not blow localStorage
    const keys = Object.keys(map);
    if (keys.length > 50) {
      delete map[keys[0]];
    }
    localStorage.setItem(STORAGE_KEYS.SEARCH_CACHE, JSON.stringify(map));
  } catch (e) {
    console.warn("Could not write to offline search cache:", e);
  }
}

export function getCachedSearchResults(query: string): any[] | null {
  try {
    const norm = query.trim().toLowerCase();
    const raw = localStorage.getItem(STORAGE_KEYS.SEARCH_CACHE);
    if (!raw) return null;
    const map = JSON.parse(raw);
    if (map[norm] && Array.isArray(map[norm].results)) {
      return map[norm].results;
    }
  } catch (e) {
    console.warn("Could not read from offline search cache:", e);
  }
  return null;
}

export function saveCachedMedicament(med: any): void {
  try {
    if (!med || !med.cis) return;
    const raw = localStorage.getItem(STORAGE_KEYS.MEDICAMENTS_CACHE);
    const map = raw ? JSON.parse(raw) : {};
    map[med.cis] = med;
    localStorage.setItem(STORAGE_KEYS.MEDICAMENTS_CACHE, JSON.stringify(map));
  } catch (e) {
    console.warn("Could not save medicament offline:", e);
  }
}

export function getCachedMedicament(cis: string): any | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.MEDICAMENTS_CACHE);
    if (!raw) return null;
    const map = JSON.parse(raw);
    return map[cis] || null;
  } catch (e) {
    return null;
  }
}

export function getAllCachedMedicaments(): any[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.MEDICAMENTS_CACHE);
    if (!raw) return [];
    const map = JSON.parse(raw);
    return Object.values(map);
  } catch (e) {
    return [];
  }
}

export function saveCachedDoc(cis: string, type: "R" | "N", docData: any): void {
  try {
    const key = `${cis}_${type}`;
    const raw = localStorage.getItem(STORAGE_KEYS.DOCS_CACHE);
    const map = raw ? JSON.parse(raw) : {};
    map[key] = {
      ...docData,
      cachedOffline: true,
      savedAt: Date.now()
    };
    // Keep max 30 cached full RCP documents
    const keys = Object.keys(map);
    if (keys.length > 30) {
      delete map[keys[0]];
    }
    localStorage.setItem(STORAGE_KEYS.DOCS_CACHE, JSON.stringify(map));
  } catch (e) {
    console.warn("Could not cache document offline:", e);
  }
}

export function getCachedDoc(cis: string, type: "R" | "N"): any | null {
  try {
    const key = `${cis}_${type}`;
    const raw = localStorage.getItem(STORAGE_KEYS.DOCS_CACHE);
    if (!raw) return null;
    const map = JSON.parse(raw);
    return map[key] || null;
  } catch (e) {
    return null;
  }
}
