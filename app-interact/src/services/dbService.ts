import { collection, getDocs, doc, setDoc, query, limit, getDocsFromCache, writeBatch } from 'firebase/firestore';
import { db, isBrowserOnline, auth } from '../lib/firebase';
import { handleFirestoreError, OperationType } from '../lib/firestoreErrorHandler';
import { MOCK_DRUGS } from '../data/mockDrugs';
import { ANSM_RULES } from '../data/ansmRules';
import { Drug } from '../types';

export const fetchDrugs = async () => {
  try {
    let drugsData: Drug[] = [];
    if (!isBrowserOnline()) {
      const cacheSnapshot = await getDocsFromCache(collection(db, 'drugs'));
      drugsData = cacheSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Drug[];
    } else {
      const querySnapshot = await getDocs(collection(db, 'drugs'));
      drugsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Drug[];
    }

    // Merge both to avoid losing any offline or newly created Admin drugs!
    const mergedMap = new Map<string, Drug>();
    MOCK_DRUGS.forEach(d => mergedMap.set(d.id, d));
    drugsData.forEach(d => mergedMap.set(d.id, d));
    return Array.from(mergedMap.values());
  } catch (error) {
    console.warn('Fetch drugs failed, returning local data.', error);
    return MOCK_DRUGS;
  }
};

export const fetchRules = async () => {
  try {
    let rulesData: any[] = [];
    if (!isBrowserOnline()) {
      const cacheSnapshot = await getDocsFromCache(collection(db, 'rules'));
      rulesData = cacheSnapshot.docs.map(doc => doc.data());
    } else {
      const querySnapshot = await getDocs(collection(db, 'rules'));
      rulesData = querySnapshot.docs.map(doc => doc.data());
    }

    // Merge by computing a unique key for each rule (e.g., targetA + '-' + targetB + '-' + level)
    const mergedMap = new Map<string, any>();
    ANSM_RULES.forEach(r => {
      const key = `${r.targetA}-${r.targetB}-${r.level}`.toUpperCase();
      mergedMap.set(key, r);
    });
    rulesData.forEach(r => {
      const key = `${r.targetA || r.tA}-${r.targetB || r.tB}-${r.level}`.toUpperCase();
      mergedMap.set(key, r);
    });
    return Array.from(mergedMap.values());
  } catch (error) {
    console.warn('Fetch rules failed, returning local data.', error);
    return ANSM_RULES;
  }
};

/**
 * Seeds the database with mock data using batches.
 * @param force If true, it will seed regardless of existing data count.
 */
export const seedDatabase = async (force = false) => {
  try {
    const drugsRef = collection(db, 'drugs');
    const isUserAdmin = auth.currentUser?.email ? ['tendryglita@gmail.com'].includes(auth.currentUser.email) : false;
    
    if (!force) {
      const existingDrugs = await getDocs(collection(db, 'drugs'));
      if (!existingDrugs.empty && existingDrugs.size >= MOCK_DRUGS.length) {
        return true;
      }
      
      // If we need to seed but are not an admin, skip writing to avoid permission crash
      if (!isUserAdmin) {
        console.log("Seeding skipped: cloud database is empty or outdated, but current user is not an administrator. Falling back to local data.");
        return true;
      }
      console.log(`Cloud data outdated (${existingDrugs.size} vs ${MOCK_DRUGS.length}). Re-seeding...`);
    } else {
      if (!isUserAdmin) {
        console.warn("Seeding aborted: force-seeding is restricted to administrators.");
        return false;
      }
    }
    
    console.log(`Starting batched seeding process (Drugs: ${MOCK_DRUGS.length}, Rules: ${ANSM_RULES.length})...`);
    
    // Batch helper function
    const runInBatches = async (items: any[], collectionName: string, idPrefix = '') => {
      const BATCH_SIZE = 400; // Keep it under 500
      for (let i = 0; i < items.length; i += BATCH_SIZE) {
        const batch = writeBatch(db);
        const chunk = items.slice(i, i + BATCH_SIZE);
        
        chunk.forEach((item, index) => {
          const docId = idPrefix ? `${idPrefix}${i + index}` : (item.id || `item_${i + index}`);
          const docRef = doc(db, collectionName, String(docId));
          batch.set(docRef, item);
        });
        
        await batch.commit();
        console.log(`Committed batch for ${collectionName}: ${i} to ${i + chunk.length}`);
      }
    };

    // Run drugs seeding
    await runInBatches(MOCK_DRUGS, 'drugs');
    
    // Run rules seeding
    await runInBatches(ANSM_RULES, 'rules', 'rule_');
    
    console.log('✅ Batched seeding completed successfully.');
    return true;
  } catch (error) {
    console.error('❌ Seeding process failed:', error);
    return false;
  }
};

export const saveDrug = async (drug: Drug) => {
  try {
    await setDoc(doc(db, 'drugs', drug.id), drug);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `drugs/${drug.id}`);
    return false;
  }
};

export const saveRule = async (rule: any) => {
  try {
    const id = rule.id || `rule_custom_${Date.now()}`;
    await setDoc(doc(db, 'rules', id), { ...rule, id });
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `rules/${rule.id || 'custom'}`);
    return false;
  }
};
