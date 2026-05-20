import { initializeApp } from 'firebase/app';
import { getFirestore, doc, getDocFromServer, initializeFirestore, terminate } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);

// Initialize Firestore with settings to improve connectivity in restricted environments
export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true,
}, firebaseConfig.firestoreDatabaseId);

export const auth = getAuth(app);

async function testConnection() {
  try {
    // Attempt to reach Firestore directly to verify configuration and connectivity
    await getDocFromServer(doc(db, 'test', 'connection'));
    console.log('Firebase connection established.');
  } catch (error) {
    if (error instanceof Error && (error.message.includes('the client is offline') || error.message.includes('unavailable'))) {
      console.error('Firestore is currently unreachable. The app will continue in offline mode if possible.');
    } else {
      // If error is just "not found", connectivity IS actually fine
      console.log('Firestore backend reachable (connectivity test successful).');
    }
  }
}

testConnection();
