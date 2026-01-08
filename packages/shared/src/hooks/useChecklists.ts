import { useCallback, useEffect, useState } from 'react';
import type { Checklist, ChecklistItem } from '../types/checklist';

const STORAGE_KEY = 'kiyok_checklists';

const isBrowser = typeof window !== 'undefined';

const getStoredChecklists = (): Checklist[] => {
  if (!isBrowser) return [];
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return [];
  try {
    return JSON.parse(stored);
  } catch (e) {
    console.error('Failed to parse stored checklists', e);
    return [];
  }
};

const setStoredChecklists = (checklists: Checklist[]) => {
  if (!isBrowser) return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(checklists));
};

export const useChecklists = () => {
  const [checklists, setChecklists] = useState<Checklist[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from storage on mount
  useEffect(() => {
    setChecklists(getStoredChecklists());
    setIsLoaded(true);
  }, []);

  // Save to storage when checklists change
  useEffect(() => {
    if (isLoaded) {
      setStoredChecklists(checklists);
    }
  }, [checklists, isLoaded]);

  const addChecklist = useCallback((title: string, items: ChecklistItem[]) => {
    const newChecklist: Checklist = {
      id: crypto.randomUUID(),
      title,
      items,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setChecklists((prev) => [newChecklist, ...prev]);
    return newChecklist;
  }, []);

  const updateChecklist = useCallback((id: string, updates: Partial<Pick<Checklist, 'title' | 'items'>>) => {
    setChecklists((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updates, updatedAt: new Date().toISOString() } : c)),
    );
  }, []);

  const deleteChecklist = useCallback((id: string) => {
    setChecklists((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const toggleItem = useCallback((checklistId: string, itemId: string) => {
    setChecklists((prev) =>
      prev.map((c) => {
        if (c.id === checklistId) {
          return {
            ...c,
            items: c.items.map((item) => (item.id === itemId ? { ...item, checked: !item.checked } : item)),
            updatedAt: new Date().toISOString(),
          };
        }
        return c;
      }),
    );
  }, []);

  return {
    checklists,
    isLoaded,
    addChecklist,
    updateChecklist,
    deleteChecklist,
    toggleItem,
  };
};
