import { useCallback, useEffect, useMemo, useState } from 'react';
import useRouter from '../../router/useRouter';
import uuidv4 from '../../utils/uuidv4';
import type { Checklist, ChecklistItem, Template } from '../Shared/models';
import { storage } from '../Shared/storage';

export const useCreatePage = () => {
  const { toDetail, getParams } = useRouter();

  const [isTemplateMode, setIsTemplateMode] = useState(true);
  const [title, setTitle] = useState('');
  const [group, setGroup] = useState('');
  const [items, setItems] = useState<ChecklistItem[]>([]);
  const [isDirty, setIsDirty] = useState(false);

  const templates = useMemo(() => storage.getTemplates(), []);
  const allChecklists = useMemo(() => storage.getChecklists(), []);

  const deleteTemplate = (id: string) => {
    const updated = templates.filter((t) => t.id !== id);
    storage.saveTemplates(updated);
    window.location.reload(); // Simple way to refresh memoized templates
  };

  // Handle Duplication From URL
  useEffect(() => {
    const { from, id } = getParams;
    if (from === 'duplicate' && id) {
      const parent = allChecklists.find((c) => c.id === id);
      if (parent) {
        let newTitle = `${parent.title} (복사본)`;
        // If copy already exists, add number
        let counter = 1;
        while (allChecklists.some((c) => c.title === newTitle && c.isActive !== false)) {
          newTitle = `${parent.title} (복사본 ${++counter})`;
        }

        setTitle(newTitle);
        setGroup(parent.group || '');
        setItems(parent.items.map((i) => ({ ...i, checked: false })));
        setIsTemplateMode(false);
        setIsDirty(true);
      }
    }
  }, [allChecklists]);

  // Auto-complete source: all unique item names from existing checklists
  const nameSuggestions = useMemo(() => {
    const names = new Set<string>();
    allChecklists.forEach((c) => {
      c.items.forEach((item) => {
        if (item.name.trim()) names.add(item.name.trim());
      });
    });
    return Array.from(names);
  }, [allChecklists]);

  // Handle Duplicate Check
  const checkDuplicate = useCallback(
    (checkTitle: string) => {
      return allChecklists.some((c) => c.title.trim() === checkTitle.trim() && c.isActive !== false);
    },
    [allChecklists],
  );

  // Handle Template Selection
  const applyTemplate = (template: Template | null) => {
    if (template) {
      setTitle(template.title);
      setGroup(template.group || '');
      setItems(template.items.map((i) => ({ ...i, checked: false })));
    } else {
      // Start with empty
      setTitle('');
      setGroup('');
      setItems([{ id: uuidv4(), name: '', checked: false }]);
    }
    setIsTemplateMode(false);
  };

  // Detect change to hide template UI
  useEffect(() => {
    if (isTemplateMode && (title || group || (items.length > 0 && items[0].name))) {
      setIsTemplateMode(false);
    }
  }, [title, group, items]);

  const addItem = () => {
    setItems((prev) => [...prev, { id: uuidv4(), name: '', checked: false }]);
    setIsDirty(true);
  };

  const updateItem = (id: string, name: string) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, name } : i)));
    setIsDirty(true);
  };

  const toggleItem = (id: string) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, checked: !i.checked } : i)));
    setIsDirty(true);
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
    setIsDirty(true);
  };

  const save = (finalTitle: string, saveAsTemplate: boolean) => {
    const newChecklist: Checklist = {
      id: uuidv4(),
      title: finalTitle,
      group,
      items: items.filter((i) => i.name.trim()),
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isActive: true,
    };

    const updated = [newChecklist, ...allChecklists];
    storage.saveChecklists(updated);

    if (saveAsTemplate) {
      const newTemplate: Template = {
        id: uuidv4(),
        title: finalTitle,
        group,
        items: items.filter((i) => i.name.trim()).map((i) => ({ id: i.id, name: i.name })),
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      storage.saveTemplate(newTemplate);
    }

    setIsDirty(false);
    toDetail({ uuid: newChecklist.id, replace: true });
  };

  return {
    isTemplateMode,
    templates,
    title,
    setTitle,
    group,
    setGroup,
    items,
    addItem,
    updateItem,
    toggleItem,
    removeItem,
    applyTemplate,
    save,
    checkDuplicate,
    nameSuggestions,
    isDirty,
    setIsDirty,
    deleteTemplate,
  };
};
