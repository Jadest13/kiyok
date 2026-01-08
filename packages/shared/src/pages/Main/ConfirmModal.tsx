import React from 'react';
import * as styles from './main.css';

interface ConfirmModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  isOpen,
  title,
  message,
  confirmLabel = '확인',
  onConfirm,
  onCancel,
}) => {
  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay} onClick={onCancel}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>{title}</h3>
        <p style={{ color: '#64748b', fontSize: '0.95rem', lineHeight: 1.5 }}>{message}</p>
        <div className={styles.modalActions}>
          <button className={`${styles.button} ${styles.secondaryButton}`} onClick={onCancel}>
            취소
          </button>
          <button
            className={`${styles.button} ${styles.primaryButton}`}
            style={{ backgroundColor: '#ef4444' }}
            onClick={onConfirm}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
