import { Menu } from 'lucide-react';
import React from 'react';
import * as styles from './main.css';

interface MainHeaderProps {
  onMenuOpen: () => void;
}

export const MainHeader: React.FC<MainHeaderProps> = ({ onMenuOpen }) => {
  return (
    <header className={styles.header}>
      <button className={styles.iconButton} onClick={onMenuOpen}>
        <Menu size={24} />
      </button>
      <div className={styles.logo}>KIYOK</div>
      <div style={{ width: 40 }} />
    </header>
  );
};
