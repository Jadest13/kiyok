import React, { useState } from 'react';
import { ChecklistCard } from './ChecklistCard';
import * as styles from './main.css';
import type { Checklist } from './types';

interface ChecklistListProps {
  checklists: Checklist[];
  sortBy: string;
  onSelect: (id: string) => void;
  onDuplicate: (id: string) => void;
  onHideToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const ChecklistList: React.FC<ChecklistListProps> = ({
  checklists,
  sortBy,
  onSelect,
  onDuplicate,
  onHideToggle,
  onDelete,
}) => {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  return (
    <div className={styles.listContainer}>
      {checklists.map((checklist) => (
        <ChecklistCard
          key={checklist.id}
          checklist={checklist}
          sortBy={sortBy}
          isMenuOpen={openMenuId === checklist.id}
          onMenuToggle={() => setOpenMenuId(openMenuId === checklist.id ? null : checklist.id)}
          onMenuClose={() => setOpenMenuId(null)}
          onSelect={onSelect}
          onDuplicate={onDuplicate}
          onHideToggle={onHideToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};
