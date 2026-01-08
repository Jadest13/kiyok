import React, { useEffect, useRef } from 'react';
import * as styles from './main.css';
import { FilterState, SortCriteria, SortDirection } from './types';

interface FilterDropdownProps {
  isOpen: boolean;
  filters: FilterState;
  groups: string[];
  onChange: (updates: Partial<FilterState>) => void;
  onClose: () => void;
}

export const FilterDropdown: React.FC<FilterDropdownProps> = ({ isOpen, filters, groups, onChange, onClose }) => {
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className={styles.popover} ref={dropdownRef}>
      <div className={styles.filterGroup}>
        <label className={styles.filterLabel}>그룹</label>
        <select
          className={styles.filterSelect}
          value={filters.group}
          onChange={(e) => onChange({ group: e.target.value })}
        >
          <option value="all">전체</option>
          {groups.map((group) => (
            <option key={group} value={group}>
              {group}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.filterGroup}>
        <label className={styles.filterLabel}>정렬 기준</label>
        <select
          className={styles.filterSelect}
          value={filters.sortBy}
          onChange={(e) => onChange({ sortBy: e.target.value as SortCriteria })}
        >
          <option value="updatedAt">최신 수정순</option>
          <option value="createdAt">생성순</option>
          <option value="title">제목순</option>
        </select>
      </div>

      <div className={styles.filterGroup}>
        <label className={styles.filterLabel}>순서</label>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            className={`${styles.button} ${filters.sortOrder === 'asc' ? styles.primaryButton : styles.secondaryButton}`}
            style={{ fontSize: '0.75rem', padding: '0.4rem' }}
            onClick={() => onChange({ sortOrder: 'asc' })}
          >
            오름차순
          </button>
          <button
            className={`${styles.button} ${filters.sortOrder === 'desc' ? styles.primaryButton : styles.secondaryButton}`}
            style={{ fontSize: '0.75rem', padding: '0.4rem' }}
            onClick={() => onChange({ sortOrder: 'desc' })}
          >
            내림차순
          </button>
        </div>
      </div>

      <div
        className={styles.filterGroup}
        style={{ borderTop: '1px solid #f1f5f9', paddingTop: '0.75rem', marginTop: '0.25rem' }}
      >
        <label
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.875rem' }}
        >
          <input
            type="checkbox"
            checked={filters.showHidden}
            onChange={(e) => onChange({ showHidden: e.target.checked })}
          />
          숨긴 체크리스트 보기
        </label>
      </div>
    </div>
  );
};
