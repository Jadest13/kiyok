import { Menu } from 'lucide-react';
import React from 'react';
import * as styles from '../styles/dashboard.css';

interface AppHeaderProps {
  onMenuClick: () => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({ onMenuClick }) => {
  return (
    <header className={styles.header}>
      <button className={styles.menuButton} onClick={onMenuClick} aria-label="Open menu">
        <Menu size={24} />
      </button>
      <div className={styles.headerTitle}>KIYOK</div>
      <div style={{ width: 40 }} /> {/* Spacer to center title if needed, or for right actions */}
    </header>
  );
};
