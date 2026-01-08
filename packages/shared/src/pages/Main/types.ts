export interface ChecklistItem {
  id: string;
  name: string;
  checked: boolean;
}

export interface Checklist {
  id: string;
  title: string;
  items: ChecklistItem[];
  group?: string;
  isActive?: boolean;
  createdAt: number;
  updatedAt: number;
}

export type SortCriteria = 'updatedAt' | 'createdAt' | 'title';
export type SortDirection = 'asc' | 'desc';

export interface FilterState {
  group: string; // 'all' or specific group name
  sortBy: SortCriteria;
  sortOrder: SortDirection;
  showHidden: boolean;
}
