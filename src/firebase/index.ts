'use client';
import {
  type FirebaseApp,
  type FirebaseOptions,
  initializeApp,
} from 'firebase/app';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { firebaseConfig } from './config';

let firebaseApp: FirebaseApp | null = null;
let firestore: Firestore | null = null;

export function initializeFirebase(options: FirebaseOptions = firebaseConfig) {
  if (typeof window !== 'undefined' && !firebaseApp) {
    firebaseApp = initializeApp(options);
    firestore = getFirestore(firebaseApp);
  }
  return { firebaseApp, auth: null, firestore };
}

export { FirebaseClientProvider } from './client-provider';
export { FirebaseProvider, useFirebase, useFirebaseApp, useFirestore } from './provider';
export { useCollection } from './firestore/use-collection';
export { useDoc } from './firestore/use-doc';
