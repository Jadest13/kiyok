import { ListFilter, Search } from 'lucide-react';
import React from 'react';
import { FilterDropdown } from './FilterDropdown';
import * as styles from './main.css';
import type { FilterState } from './types';

interface MainTitleProps {
  count: number;
  onSearchClick: () => void;
  filters: FilterState;
  groups: string[];
  onFilterChange: (updates: Partial<FilterState>) => void;
  isFilterOpen: boolean;
  setIsFilterOpen: (open: boolean) => void;
}

export const MainTitle: React.FC<MainTitleProps> = ({
  count,
  onSearchClick,
  filters,
  groups,
  onFilterChange,
  isFilterOpen,
  setIsFilterOpen,
}) => {
  return (
    <section className={styles.titleSection}>
      <div className={styles.titleRow}>
        <div>
          <h1 className={styles.mainTitle}>내 체크리스트</h1>
          <div className={styles.countBadge}>총 {count}개</div>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', position: 'relative' }}>
          <button className={styles.iconButton} onClick={onSearchClick}>
            <Search size={22} />
          </button>
          <button
            className={`${styles.iconButton} ${isFilterOpen ? 'active' : ''}`}
            onClick={() => setIsFilterOpen(!isFilterOpen)}
          >
            <ListFilter size={22} />
          </button>

          <FilterDropdown
            isOpen={isFilterOpen}
            filters={filters}
            groups={groups}
            onChange={onFilterChange}
            onClose={() => setIsFilterOpen(false)}
          />
        </div>
      </div>
    </section>
  );
};
