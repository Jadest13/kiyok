import { LogIn, Settings, X } from 'lucide-react';
import React from 'react';
import * as styles from './main.css';

interface MenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSettings: () => void;
  onOpenLogin: () => void;
}

export const MenuDrawer: React.FC<MenuDrawerProps> = ({ isOpen, onClose, onOpenSettings, onOpenLogin }) => {
  return (
    <>
      <div className={`${styles.drawerOverlay} ${isOpen ? 'open' : ''}`} onClick={onClose} />
      <div className={`${styles.drawer} ${isOpen ? 'open' : ''}`}>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
          <button className={styles.iconButton} onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div
          className={styles.drawerItem}
          onClick={() => {
            onOpenSettings();
            onClose();
          }}
        >
          <Settings size={20} />
          <span>환경설정</span>
        </div>

        <div
          className={styles.drawerItem}
          onClick={() => {
            onOpenLogin();
            onClose();
          }}
        >
          <LogIn size={20} />
          <span>로그인</span>
        </div>
      </div>
    </>
  );
};
