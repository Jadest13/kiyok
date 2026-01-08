export interface Item {
  id: string;
  name: string;
  isDefault?: boolean;
}

// Checklist is now defined in types/checklist.ts
// export interface Checklist {
//   id: string;
//   title: string;
//   description?: string;
//   items: Item[];
// }

export interface ChecklistRun {
  id: string;
  checklistId: string;
  startedAt: string; // ISO Date string
  completedAt?: string; // ISO Date string
  checkedItemIds: string[];
}
