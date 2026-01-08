import type { Checklist, DuplicateActivity, Template } from './models';

const STORAGE_KEYS = {
  CHECKLISTS: 'kiyok_checklists_v2',
  TEMPLATES: 'kiyok_templates_v1',
  DUPLICATE_ACTIVITY: 'kiyok_duplicate_activity_v1',
};

const isBrowser = typeof window !== 'undefined';

export const storage = {
  getChecklists(): Checklist[] {
    if (!isBrowser) return [];
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.CHECKLISTS) || '[]');
    } catch {
      return [];
    }
  },
  saveChecklists(data: Checklist[]) {
    if (isBrowser) {
      localStorage.setItem(STORAGE_KEYS.CHECKLISTS, JSON.stringify(data));
    }
  },
  getTemplates(): Template[] {
    if (!isBrowser) return [];
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.TEMPLATES) || '[]');
    } catch {
      return [];
    }
  },
  saveTemplate(template: Template) {
    if (isBrowser) {
      const existing = this.getTemplates();
      this.saveTemplates([...existing, template]);
    }
  },
  saveTemplates(data: Template[]) {
    if (isBrowser) {
      localStorage.setItem(STORAGE_KEYS.TEMPLATES, JSON.stringify(data));
    }
  },
  trackDuplicate(id: string) {
    if (!isBrowser) return;
    const activity: DuplicateActivity[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.DUPLICATE_ACTIVITY) || '[]');
    const index = activity.findIndex((a) => a.id === id);
    if (index > -1) {
      activity[index].count += 1;
    } else {
      activity.push({ id, count: 1 });
    }
    localStorage.setItem(STORAGE_KEYS.DUPLICATE_ACTIVITY, JSON.stringify(activity));
    return activity.find((a) => a.id === id)?.count;
  },
  resetDuplicateCount(id: string) {
    if (!isBrowser) return;
    const activity: DuplicateActivity[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.DUPLICATE_ACTIVITY) || '[]');
    const updated = activity.filter((a) => a.id !== id);
    localStorage.setItem(STORAGE_KEYS.DUPLICATE_ACTIVITY, JSON.stringify(updated));
  },
};
