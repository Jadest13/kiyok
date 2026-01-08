import { ChevronRight, Edit2, Trash2 } from 'lucide-react';
import React from 'react';
import * as styles from '../styles/dashboard.css';
import type { Checklist } from '../types/checklist';

interface ChecklistCardProps {
  checklist: Checklist;
  onEdit: (checklist: Checklist) => void;
  onDelete: (id: string) => void;
  onSelect: (id: string) => void;
}

export const ChecklistCard: React.FC<ChecklistCardProps> = ({ checklist, onEdit, onDelete, onSelect }) => {
  const completedCount = checklist.items.filter((item) => item.checked).length;
  const totalCount = checklist.items.length;
  const progress = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  return (
    <div className={styles.card} onClick={() => onSelect(checklist.id)}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <h3 className={styles.cardTitle}>{checklist.title}</h3>
        <ChevronRight size={20} color="#94a3b8" />
      </div>

      <div style={{ fontSize: '0.875rem', color: '#64748b' }}>
        {completedCount} / {totalCount} 항목 완료 ({progress}%)
      </div>

      <div className={styles.cardFooter}>
        <span className={styles.cardDate}>{new Date(checklist.updatedAt).toLocaleDateString()}</span>
        <div className={styles.cardActions} onClick={(e) => e.stopPropagation()}>
          <button className={styles.iconButton} onClick={() => onEdit(checklist)} title="Edit">
            <Edit2 size={16} />
          </button>
          <button
            className={`${styles.iconButton} ${styles.deleteButton}`}
            onClick={() => onDelete(checklist.id)}
            title="Delete"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
