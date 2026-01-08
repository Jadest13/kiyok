import React from 'react';
import * as styles from '../styles/dashboard.css';
import type { Checklist } from '../types/checklist';
import { ChecklistCard } from './ChecklistCard';

interface ChecklistListProps {
  checklists: Checklist[];
  onEdit: (checklist: Checklist) => void;
  onDelete: (id: string) => void;
  onSelect: (id: string) => void;
}

export const ChecklistList: React.FC<ChecklistListProps> = ({ checklists, onEdit, onDelete, onSelect }) => {
  if (checklists.length === 0) {
    return (
      <div className={styles.emptyState}>
        <h3 style={{ marginBottom: '0.5rem' }}>작성된 체크리스트가 없습니다.</h3>
        <p style={{ color: '#64748b' }}>새로운 체크리스트를 추가해서 시작해보세요!</p>
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {checklists.map((checklist) => (
        <ChecklistCard
          key={checklist.id}
          checklist={checklist}
          onEdit={onEdit}
          onDelete={onDelete}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
};
