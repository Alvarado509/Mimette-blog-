import React, { createContext, useContext } from 'react';
import { useSavedRecipes } from '../hooks/useSavedRecipes';

interface SavedRecipesContextValue {
  savedSlugs: string[];
  toggleSave: (slug: string) => void;
  isSaved: (slug: string) => boolean;
  clearSaved: () => void;
}

const SavedRecipesContext = createContext<SavedRecipesContextValue | null>(null);

export function SavedRecipesProvider({ children }: { children: React.ReactNode }) {
  const value = useSavedRecipes();
  return <SavedRecipesContext.Provider value={value}>{children}</SavedRecipesContext.Provider>;
}

export function useSavedRecipesContext(): SavedRecipesContextValue {
  const ctx = useContext(SavedRecipesContext);
  if (!ctx) {
    throw new Error('useSavedRecipesContext must be used inside SavedRecipesProvider');
  }
  return ctx;
}
