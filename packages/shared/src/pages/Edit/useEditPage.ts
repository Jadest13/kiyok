import { useCallback, useEffect, useMemo, useState } from 'react';
import useRouter from '../../router/useRouter';
import type { Checklist, ChecklistItem } from '../Shared/models';
import { storage } from '../Shared/storage';

export const useEditPage = (id: string | undefined) => {
  const { toBack } = useRouter();

  const [title, setTitle] = useState('');
  const [group, setGroup] = useState('');
  const [items, setItems] = useState<ChecklistItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isDirty, setIsDirty] = useState(false);

  const allChecklists = useMemo(() => storage.getChecklists(), []);

  useEffect(() => {
    if (!id) return;
    const found = allChecklists.find((c) => c.id === id);
    if (found) {
      setTitle(found.title);
      setGroup(found.group || '');
      setItems(found.items);
    }
    setIsLoaded(true);
  }, [id, allChecklists]);

  const nameSuggestions = useMemo(() => {
    const names = new Set<string>();
    allChecklists.forEach((c) => {
      c.items.forEach((item) => {
        if (item.name.trim()) names.add(item.name.trim());
      });
    });
    return Array.from(names);
  }, [allChecklists]);

  const checkDuplicate = useCallback(
    (checkTitle: string) => {
      // Exclude current checklist from duplicate check
      return allChecklists.some((c) => c.id !== id && c.title.trim() === checkTitle.trim() && c.isActive !== false);
    },
    [allChecklists, id],
  );

  const addItem = () => {
    setItems((prev) => [...prev, { id: crypto.randomUUID(), name: '', checked: false }]);
    setIsDirty(true);
  };

  const updateItem = (itemId: string, name: string) => {
    setItems((prev) => prev.map((i) => (i.id === itemId ? { ...i, name } : i)));
    setIsDirty(true);
  };

  const toggleItem = (itemId: string) => {
    setItems((prev) => prev.map((i) => (i.id === itemId ? { ...i, checked: !i.checked } : i)));
    setIsDirty(true);
  };

  const removeItem = (itemId: string) => {
    setItems((prev) => prev.filter((i) => i.id !== itemId));
    setIsDirty(true);
  };

  const save = (finalTitle: string) => {
    if (!id) return;
    const updatedChecklist: Checklist = {
      ...allChecklists.find((c) => c.id === id)!,
      title: finalTitle,
      group,
      items: items.filter((i) => i.name.trim()),
      updatedAt: Date.now(),
    };

    storage.saveChecklists(allChecklists.map((c) => (c.id === id ? updatedChecklist : c)));
    setIsDirty(false);
    toBack();
  };

  return {
    isLoaded,
    title,
    setTitle,
    group,
    setGroup,
    items,
    addItem,
    updateItem,
    toggleItem,
    removeItem,
    save,
    checkDuplicate,
    nameSuggestions,
    isDirty,
  };
};
