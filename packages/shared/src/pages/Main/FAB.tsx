import { Plus } from 'lucide-react';
import React from 'react';
import * as styles from './main.css';

interface FABProps {
  onClick: () => void;
}

export const FAB: React.FC<FABProps> = ({ onClick }) => {
  return (
    <button className={styles.fab} onClick={onClick} aria-label="Create checklist">
      <Plus size={32} />
    </button>
  );
};
