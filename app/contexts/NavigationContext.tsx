// app/contexts/NavigationContext.tsx
"use client";

import { createContext, useContext, useState, ReactNode } from 'react';

interface NavigationContextType {
  previousPage: string;
  setPreviousPage: (path: string) => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [previousPage, setPreviousPage] = useState('/settings');

  return (
    <NavigationContext.Provider value={{ previousPage, setPreviousPage }}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within NavigationProvider');
  }
  return context;
}
