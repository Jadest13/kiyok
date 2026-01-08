import { ClipboardList, PlusCircle } from 'lucide-react';
import React from 'react';
import * as styles from './main.css';

interface EmptyStateProps {
  onCreate: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ onCreate }) => {
  return (
    <div className={styles.emptyState}>
      <ClipboardList className={styles.emptyIcon} />
      <div>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>
          새로운 체크리스트를 만들어보세요
        </h2>
        <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>아직 작성된 체크리스트가 없습니다.</p>
      </div>
      <button
        className={`${styles.button} ${styles.primaryButton}`}
        style={{ width: 'auto', padding: '0.75rem 1.5rem', marginTop: '1rem' }}
        onClick={onCreate}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <PlusCircle size={20} />
          <span>첫 체크리스트 작성하기</span>
        </div>
      </button>
    </div>
  );
};
