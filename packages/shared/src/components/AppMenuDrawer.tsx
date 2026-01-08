import { LogIn, Settings, X } from 'lucide-react';
import React from 'react';
import * as styles from '../styles/dashboard.css';

interface AppMenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSettings: () => void;
  onOpenLogin: () => void;
}

export const AppMenuDrawer: React.FC<AppMenuDrawerProps> = ({ isOpen, onClose, onOpenSettings, onOpenLogin }) => {
  return (
    <>
      <div className={`${styles.drawerOverlay} ${isOpen ? 'open' : ''}`} onClick={onClose} />
      <aside className={`${styles.drawer} ${isOpen ? 'open' : ''}`}>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
          <button className={styles.menuButton} onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <button
          className={styles.drawerItem}
          onClick={() => {
            onOpenSettings();
            onClose();
          }}
        >
          <Settings size={20} />
          <span>환경설정</span>
        </button>

        <button
          className={styles.drawerItem}
          onClick={() => {
            onOpenLogin();
            onClose();
          }}
        >
          <LogIn size={20} />
          <span>로그인</span>
        </button>
      </aside>
    </>
  );
};
