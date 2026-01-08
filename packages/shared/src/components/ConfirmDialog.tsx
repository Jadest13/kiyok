import React from 'react';
import * as styles from '../styles/dashboard.css';

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({ isOpen, title, message, onConfirm, onCancel }) => {
  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay} onClick={onCancel}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <h3 style={{ marginBottom: '1rem' }}>{title}</h3>
        <p style={{ color: '#64748b', marginBottom: '2rem' }}>{message}</p>
        <div className={styles.dialogActions}>
          <button className={styles.secondaryButton} onClick={onCancel}>
            취소
          </button>
          <button className={styles.addButton} style={{ backgroundColor: '#ef4444' }} onClick={onConfirm}>
            삭제
          </button>
        </div>
      </div>
    </div>
  );
};
