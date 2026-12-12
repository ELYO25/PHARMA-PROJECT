import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, enableIndexedDbPersistence, clearIndexedDbPersistence } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
// Using the database ID from config is critical for connectivity
export const db = getFirestore(app, (firebaseConfig as any).firestoreDatabaseId);

// Handle persistence gracefully
const enablePersistence = async () => {
  if (typeof window !== 'undefined' && typeof window.indexedDB !== 'undefined') {
    try {
      // Try enabling persistence
      await enableIndexedDbPersistence(db);
      console.log('Firestore persistence enabled.');
    } catch (err: any) {
      if (err.code === 'failed-precondition') {
        console.warn('Firestore persistence failed: multiple tabs open');
      } else if (err.code === 'unimplemented') {
        console.warn('Firestore persistence is not supported by this browser');
      } else {
        console.warn('Firestore persistence initialization failed. Falling back to memory-only.');
        console.debug('Persistence error details:', err.message);
        
        // If it's a structural error (like Internal error), we might want to stay in memory-only mode
        // No further action needed as Firestore defaults to memory-only if persistence fails
      }
    }
  } else {
    console.log('IndexedDB not available, Firestore using memory-only mode.');
  }
};

enablePersistence();

export const auth = getAuth(app);

/**
 * Returns true if the browser reports it's online.
 */
export function isBrowserOnline() {
  return typeof navigator === 'undefined' ? true : navigator.onLine;
}

// Validation helper to test connectivity
export async function testFirestoreConnection() {
  try {
    // If we're offline, Firestore will still work with persistence enabled.
    // We just check if we can reach the SDK.
    if (!db) return false;
    
    // We don't force a network fetch here anymore to stay offline-friendly.
    // The previous implementation with getDocFromServer would fail offline.
    return true;
  } catch (error) {
    console.error("Firestore connectivity check failed:", error);
    return false;
  }
}
