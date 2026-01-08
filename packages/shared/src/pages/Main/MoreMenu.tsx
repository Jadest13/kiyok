import React, { useEffect, useRef } from 'react';
import * as styles from './main.css';

interface MoreMenuProps {
  isOpen: boolean;
  isActive: boolean;
  onClose: () => void;
  onDuplicate: () => void;
  onHideToggle: () => void;
  onDelete: () => void;
}

export const MoreMenu: React.FC<MoreMenuProps> = ({
  isOpen,
  isActive,
  onClose,
  onDuplicate,
  onHideToggle,
  onDelete,
}) => {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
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
    <div className={styles.moreMenuContainer} ref={menuRef} onClick={(e) => e.stopPropagation()}>
      <div
        className={styles.moreMenuItem}
        onClick={() => {
          onDuplicate();
          onClose();
        }}
      >
        복제
      </div>
      <div
        className={styles.moreMenuItem}
        onClick={() => {
          onHideToggle();
          onClose();
        }}
      >
        {isActive ? '숨기기' : '다시 보여주기'}
      </div>
      <div
        className={`${styles.moreMenuItem} ${styles.deleteItem}`}
        onClick={() => {
          onDelete();
          onClose();
        }}
      >
        삭제
      </div>
    </div>
  );
};
