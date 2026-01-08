import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Checklist, FilterState } from './types';

const STORAGE_KEY = 'kiyok_checklists_v2';

const isBrowser = typeof window !== 'undefined';

const getStoredChecklists = (): Checklist[] => {
  if (!isBrowser) return [];
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return [];
  try {
    return JSON.parse(stored);
  } catch (e) {
    console.error('Failed to parse checklists', e);
    return [];
  }
};

const setStoredChecklists = (data: Checklist[]) => {
  if (isBrowser) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }
};

export const useChecklists = (filters: FilterState) => {
  const [checklists, setChecklists] = useState<Checklist[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setChecklists(getStoredChecklists());
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      setStoredChecklists(checklists);
    }
  }, [checklists, isLoaded]);

  const addChecklist = useCallback((checklist: Checklist) => {
    setChecklists((prev) => [checklist, ...prev]);
  }, []);

  const duplicateChecklist = useCallback((id: string) => {
    setChecklists((prev) => {
      const target = prev.find((c) => c.id === id);
      if (!target) return prev;
      const copy: Checklist = {
        ...target,
        id: crypto.randomUUID(),
        title: `${target.title} (복사본)`,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      return [copy, ...prev];
    });
  }, []);

  const toggleHideChecklist = useCallback((id: string) => {
    setChecklists((prev) => prev.map((c) => (c.id === id ? { ...c, isActive: !c.isActive } : c)));
  }, []);

  const deleteChecklist = useCallback((id: string) => {
    setChecklists((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const groups = useMemo(() => {
    const list = checklists.map((c) => c.group).filter((g): g is string => !!g);
    return Array.from(new Set(list));
  }, [checklists]);

  const filteredAndSorted = useMemo(() => {
    // Filter by isActive and Group
    let result = checklists.filter((c) => {
      // isActive 필터링: showHidden이 false면 isActive가 true인 것만 표시
      if (!filters.showHidden && !c.isActive) return false;

      const groupMatch = filters.group === 'all' || c.group === filters.group;
      return groupMatch;
    });

    // Sort
    result.sort((a, b) => {
      let valA = a[filters.sortBy] ?? 0;
      let valB = b[filters.sortBy] ?? 0;

      if (filters.sortBy === 'title') {
        valA = (a.title || '').toLowerCase();
        valB = (b.title || '').toLowerCase();
      }

      if (valA < valB) return filters.sortOrder === 'asc' ? -1 : 1;
      if (valA > valB) return filters.sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [checklists, filters]);

  return {
    checklists: filteredAndSorted,
    allChecklists: checklists,
    groups,
    isLoaded,
    duplicateChecklist,
    toggleHideChecklist,
    deleteChecklist,
    addChecklist,
  };
};
