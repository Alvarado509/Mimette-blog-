import { useEffect, useState } from 'react';

const STORAGE_KEY = 'mimette_saved_recipes_v1';

export function useSavedRecipes() {
  const [savedSlugs, setSavedSlugs] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedSlugs));
    } catch {
      // Ignore storage quota or private-mode restrictions
    }
  }, [savedSlugs]);

  const toggleSave = (slug: string) => {
    setSavedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  const isSaved = (slug: string) => savedSlugs.includes(slug);

  const clearSaved = () => setSavedSlugs([]);

  return { savedSlugs, toggleSave, isSaved, clearSaved };
}
