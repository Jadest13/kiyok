import { CheckCircle2, Circle, EyeOff, MoreVertical } from 'lucide-react';
import React from 'react';
import { formatRelativeTime } from '../../utils/time';
import { MoreMenu } from './MoreMenu';
import * as styles from './main.css';
import type { Checklist } from './types';

interface ChecklistCardProps {
  checklist: Checklist;
  sortBy: string;
  isMenuOpen: boolean;
  onMenuToggle: () => void;
  onMenuClose: () => void;
  onSelect: (id: string) => void;
  onDuplicate: (id: string) => void;
  onHideToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const ChecklistCard: React.FC<ChecklistCardProps> = ({
  checklist,
  sortBy,
  isMenuOpen,
  onMenuToggle,
  onMenuClose,
  onSelect,
  onDuplicate,
  onHideToggle,
  onDelete,
}) => {
  const completedCount = checklist.items.filter((i) => i.checked).length;
  const totalCount = checklist.items.length;
  const progressPercent = totalCount === 0 ? 0 : Math.floor((completedCount / totalCount) * 100);

  const previewItems = checklist.items.slice(0, 3);
  const hasMore = checklist.items.length > 3;

  const isCreatedSort = sortBy === 'createdAt';
  const dateLabel = isCreatedSort ? '생성 일시' : '최근 수정';
  const displayDate = isCreatedSort ? checklist.createdAt : checklist.updatedAt;

  const isHidden = checklist.isActive === false;

  return (
    <div className={`${styles.card} ${isHidden ? styles.hiddenCard : ''}`} onClick={() => onSelect(checklist.id)}>
      <div className={styles.cardHeader}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <h3 className={styles.cardTitle}>{checklist.title}</h3>
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            {checklist.group && <div className={styles.groupTag}>{checklist.group}</div>}
            {isHidden && (
              <div className={styles.hiddenBadge}>
                <EyeOff size={12} />
                숨김
              </div>
            )}
          </div>
        </div>
        <button
          className={styles.iconButton}
          onClick={(e) => {
            e.stopPropagation();
            onMenuToggle();
          }}
          style={{ width: 32, height: 32 }}
        >
          <MoreVertical size={20} />
        </button>

        <MoreMenu
          isOpen={isMenuOpen}
          isActive={checklist.isActive !== false}
          onClose={onMenuClose}
          onDuplicate={() => onDuplicate(checklist.id)}
          onHideToggle={() => onHideToggle(checklist.id)}
          onDelete={() => onDelete(checklist.id)}
        />
      </div>

      <div className={styles.progressSection}>
        <div className={styles.progressText}>
          {completedCount} / {totalCount} 완료, {progressPercent}%
        </div>
        <div className={styles.progressBarBg}>
          <div className={styles.progressBarFill} style={{ width: `${progressPercent}%` }} />
        </div>
        <div className={styles.cardDate}>
          {dateLabel} : {formatRelativeTime(displayDate)}
        </div>
      </div>

      <div className={styles.previewList}>
        {previewItems.map((item) => (
          <div key={item.id} className={styles.previewItem}>
            {item.checked ? <CheckCircle2 size={16} color="#10b981" /> : <Circle size={16} color="#d1d5db" />}
            <span
              style={{
                textDecoration: item.checked ? 'line-through' : 'none',
                color: item.checked ? '#94a3b8' : 'inherit',
              }}
            >
              {item.name}
            </span>
          </div>
        ))}
        {hasMore && <div className={styles.previewFade} />}
      </div>
    </div>
  );
};
