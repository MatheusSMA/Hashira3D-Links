'use client';
import React, { createContext, useContext, useMemo } from 'react';
import { FirebaseApp } from 'firebase/app';
import { Firestore } from 'firebase/firestore';
import { initializeFirebase } from './index';

interface FirebaseContextValue {
  firebaseApp: FirebaseApp | null;
  firestore: Firestore | null;
}

const FirebaseContext = createContext<FirebaseContextValue | null>(null);

export function FirebaseProvider({ children }: { children: React.ReactNode }) {
  const { firebaseApp, firestore } = initializeFirebase();
  const contextValue = useMemo(() => ({ firebaseApp, firestore }), [firebaseApp, firestore]);
  return (
    <FirebaseContext.Provider value={contextValue}>
      {children}
    </FirebaseContext.Provider>
  );
}

export const useFirebase = () => {
  return useContext(FirebaseContext);
};

export const useFirebaseApp = () => {
  return useContext(FirebaseContext)?.firebaseApp ?? null;
};

export const useAuth = () => {
  return null;
};

export const useFirestore = () => {
  return useContext(FirebaseContext)?.firestore ?? null;
};
