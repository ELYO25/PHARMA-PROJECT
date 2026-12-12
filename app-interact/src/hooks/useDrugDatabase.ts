import { useState, useEffect, useCallback } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { MOCK_DRUGS } from '../data/mockDrugs';
import { ANSM_RULES } from '../data/ansmRules';
import { Drug } from '../types';
import { deduplicateRules } from '../services/cypEngine';
import { fetchDrugs, fetchRules, seedDatabase } from '../services/dbService';
import { testFirestoreConnection, auth } from '../lib/firebase';

const ADMIN_EMAILS = ['tendryglita@gmail.com'];

export type DbStatus = 'connected' | 'error' | 'syncing';

export function useDrugDatabase(isOnline: boolean) {
  const [drugs, setDrugs] = useState<Drug[]>([]);
  const [rules, setRules] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [dbStatus, setDbStatus] = useState<DbStatus>('connected');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  const initDb = useCallback(async (retryCount = 0) => {
    try {
      setDbStatus('syncing');
      setIsLoading(true);

      setDrugs((prev) => (prev.length === 0 ? MOCK_DRUGS : prev));
      setRules((prev) => (prev.length === 0 ? deduplicateRules(ANSM_RULES) : prev));

      const isConnected = await testFirestoreConnection();

      if (!isConnected && retryCount < 1) {
        setTimeout(() => initDb(retryCount + 1), 1000);
        return;
      }

      if (isOnline) {
        await seedDatabase();
      }

      const [cloudDrugs, cloudRules] = await Promise.all([
        fetchDrugs(),
        fetchRules(),
      ]);

      const cleanDrugs = cloudDrugs.filter(
        (d) => d.name && !d.name.toLowerCase().includes('inexistant')
      );
      const cleanRules = (cloudRules as any[])
        .filter(
          (r) =>
            r.targetA &&
            r.targetB &&
            !r.targetA.toLowerCase().includes('inexistant') &&
            !r.targetB.toLowerCase().includes('inexistant')
        )
        .map((r) => ({
          ...r,
          tA: r.targetA.toUpperCase().trim(),
          tB: r.targetB.toUpperCase().trim(),
        }));

      setDrugs(cleanDrugs);
      setRules(deduplicateRules(cleanRules));
      setDbStatus(isOnline ? 'connected' : 'syncing');
    } catch (error) {
      console.error('DB Init error:', error);
      setDbStatus('error');
    } finally {
      setIsLoading(false);
    }
  }, [isOnline]);

  useEffect(() => {
    initDb();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setIsAdmin(user?.email ? ADMIN_EMAILS.includes(user.email) : false);
    });
    return () => unsubscribe();
  }, []);

  return {
    drugs,
    setDrugs,
    rules,
    setRules,
    isLoading,
    dbStatus,
    setDbStatus,
    currentUser,
    isAdmin,
    initDb,
  };
}
