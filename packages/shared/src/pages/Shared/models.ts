export interface ChecklistItem {
  id: string;
  name: string;
  checked: boolean;
}

export interface Checklist {
  id: string;
  title: string;
  group?: string;
  items: ChecklistItem[];
  isActive?: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface Template {
  id: string;
  title: string;
  group?: string;
  items: { id: string; name: string }[];
  createdAt: number;
  updatedAt: number;
}

export interface DuplicateActivity {
  id: string;
  count: number;
}
