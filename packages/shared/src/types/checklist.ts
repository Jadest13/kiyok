export interface ChecklistItem {
  id: string;
  name: string;
  checked?: boolean;
}

export interface Checklist {
  id: string;
  title: string;
  description?: string;
  items: ChecklistItem[];
  createdAt: string; // ISO Date string
  updatedAt: string; // ISO Date string
}
