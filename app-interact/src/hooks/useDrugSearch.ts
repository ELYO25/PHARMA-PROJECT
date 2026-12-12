import { useState, useMemo, useEffect } from 'react';
import Fuse from 'fuse.js';
import { Drug } from '../types';
import { normalizeLower, SearchableEntity } from '../utils/clinicalUtils';

export function useDrugSearch(
  drugs: Drug[],
  rules: any[],
  activeTab: 'search' | 'glossary' | 'interactions' | 'tools'
) {
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState('');
  const [selectedDrug, setSelectedDrug] = useState<Drug | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearchQuery(searchQuery), 450);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const allSearchableEntities = useMemo<SearchableEntity[]>(() => {
    const namesMap = new Map<string, { formatted: string; type: 'drug' | 'category' }>();

    drugs.forEach((d) => {
      if (d.name && !d.name.toLowerCase().includes('inexistant')) {
        const key = normalizeLower(d.name);
        namesMap.set(key, { formatted: d.name, type: 'drug' });
      }
    });

    rules.forEach((r) => {
      [r.targetA, r.targetB].forEach((name: string) => {
        if (!name || name.toLowerCase().includes('inexistant')) return;
        const key = normalizeLower(name);
        if (namesMap.has(key)) return;
        namesMap.set(key, {
          formatted: name.charAt(0).toUpperCase() + name.slice(1).toLowerCase(),
          type: 'category',
        });
      });
    });

    const drugsMap = new Map<string, Drug>();
    drugs.forEach((d) => drugsMap.set(normalizeLower(d.name), d));

    return Array.from(namesMap.entries()).map(([key, info]) => {
      const existing = drugsMap.get(key);
      const normalized = normalizeLower(info.formatted);

      if (existing) {
        return {
          id: existing.id,
          name: existing.name,
          classes: existing.classes,
          interactions: existing.interactions,
          normalizedName: normalized,
          normalizedClasses: existing.classes.map(normalizeLower),
          entityType: 'drug' as const,
        };
      }

      return {
        id: `gen-${key.replace(/\s+/g, '-')}`,
        name: info.formatted,
        normalizedName: normalized,
        classes: [],
        interactions: [],
        entityType: 'category' as const,
      };
    });
  }, [drugs, rules]);

  const fuse = useMemo(
    () =>
      new Fuse(allSearchableEntities, {
        keys: [
          { name: 'name', weight: 1.0 },
          { name: 'normalizedName', weight: 0.8 },
          { name: 'classes', weight: 0.7 },
          { name: 'normalizedClasses', weight: 0.6 },
        ],
        threshold: 0.35,
        distance: 100,
        minMatchCharLength: 2,
        ignoreLocation: true,
        useExtendedSearch: true,
        includeScore: true,
      }),
    [allSearchableEntities]
  );

  const filteredDrugs = useMemo(() => {
    if (!debouncedSearchQuery.trim()) return [];
    const results = fuse.search(debouncedSearchQuery);

    return results
      .sort((a, b) => {
        const scoreA = a.score || 0;
        const scoreB = b.score || 0;
        if (Math.abs(scoreA - scoreB) < 0.05) {
          const typeA = a.item.entityType;
          const typeB = b.item.entityType;
          if (typeA === 'drug' && typeB !== 'drug') return -1;
          if (typeB === 'drug' && typeA !== 'drug') return 1;
        }
        return scoreA - scoreB;
      })
      .map((r) => r.item)
      .slice(0, 25);
  }, [debouncedSearchQuery, fuse]);

  const drugSuggestions = useMemo(() => drugs.slice(0, 5), [drugs]);

  const rulesFuse = useMemo(
    () =>
      new Fuse(rules, {
        keys: ['targetA', 'targetB', 'type', 'mechanism'],
        threshold: 0.4,
        minMatchCharLength: 2,
        shouldSort: true,
      }),
    [rules]
  );

  const filteredRules = useMemo(() => {
    if (!searchQuery) return rules;
    if (activeTab === 'interactions') {
      return rulesFuse.search(searchQuery).map((r) => r.item);
    }
    return rules;
  }, [searchQuery, rulesFuse, activeTab, rules]);

  return {
    searchQuery,
    setSearchQuery,
    selectedDrug,
    setSelectedDrug,
    filteredDrugs,
    drugSuggestions,
    filteredRules,
  };
}
