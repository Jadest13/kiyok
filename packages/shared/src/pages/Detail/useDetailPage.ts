import { useCallback, useEffect, useState } from 'react';
import type { Checklist } from '../Shared/models';
import { storage } from '../Shared/storage';

export const useDetailPage = (id: string | undefined) => {
  const [checklist, setChecklist] = useState<Checklist | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (!id) return;
    const all = storage.getChecklists();
    const found = all.find((c) => c.id === id);
    setChecklist(found || null);
    setIsLoaded(true);
  }, [id]);

  const toggleItem = useCallback(
    (itemId: string) => {
      if (!checklist) return;

      const updatedItems = checklist.items.map((i) => (i.id === itemId ? { ...i, checked: !i.checked } : i));

      const updatedChecklist = {
        ...checklist,
        items: updatedItems,
        updatedAt: Date.now(),
      };

      setChecklist(updatedChecklist);

      // Save
      const all = storage.getChecklists();
      storage.saveChecklists(all.map((c) => (c.id === checklist.id ? updatedChecklist : c)));
    },
    [checklist],
  );

  return {
    checklist,
    isLoaded,
    toggleItem,
  };
};
