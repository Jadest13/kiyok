import { Calendar, Check, Hash } from 'lucide-react';
import React, { useState } from 'react';
import * as styles from '../Shared/shared.css';

// 1. Duplicate Title Recommendation Modal
interface DuplicateTitleModalProps {
  isOpen: boolean;
  originalTitle: string;
  onSelect: (newTitle: string) => void;
  onCancel: () => void;
}

export const DuplicateTitleModal: React.FC<DuplicateTitleModalProps> = ({
  isOpen,
  originalTitle,
  onSelect,
  onCancel,
}) => {
  if (!isOpen) return null;

  const today = new Date().toISOString().split('T')[0];
  const optionA = `${originalTitle}_001`;
  const optionB = `${originalTitle}_${today}`;

  return (
    <div className={styles.modalOverlay} onClick={onCancel}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>제목이 중복되었습니다</h3>
        <p style={{ color: '#64748b', fontSize: '0.95rem' }}>다른 이름으로 저장하시겠습니까?</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.5rem' }}>
          <button
            className={styles.button}
            style={{ border: '1px solid #e2e8f0', justifyContent: 'flex-start' }}
            onClick={() => onSelect(optionA)}
          >
            <Hash size={18} color="#94a3b8" />
            <span>{optionA}</span>
          </button>
          <button
            className={styles.button}
            style={{ border: '1px solid #e2e8f0', justifyContent: 'flex-start' }}
            onClick={() => onSelect(optionB)}
          >
            <Calendar size={18} color="#94a3b8" />
            <span>{optionB}</span>
          </button>
        </div>

        <button
          className={`${styles.button} ${styles.primaryButton}`}
          style={{ marginTop: '1rem' }}
          onClick={() => onSelect(optionA)}
        >
          권장 이름으로 자동 저장
        </button>
      </div>
    </div>
  );
};

// 2. Completion Modal with Template Checkbox
interface CompletionModalProps {
  isOpen: boolean;
  onConfirm: (saveAsTemplate: boolean) => void;
  onCancel: () => void;
}

export const CompletionModal: React.FC<CompletionModalProps> = ({ isOpen, onConfirm, onCancel }) => {
  const [saveAsTemplate, setSaveAsTemplate] = useState(false);
  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay} onClick={onCancel}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>체크리스트 생성</h3>
        <p style={{ color: '#64748b' }}>이 체크리스트를 생성하시겠습니까?</p>

        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', padding: '0.5rem 0' }}>
          <input
            type="checkbox"
            checked={saveAsTemplate}
            onChange={(e) => setSaveAsTemplate(e.target.checked)}
            style={{ width: 18, height: 18 }}
          />
          <span style={{ fontSize: '0.95rem', fontWeight: 500 }}>이 내용을 템플릿으로도 저장하기</span>
        </label>

        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
          <button className={`${styles.button} ${styles.secondaryButton}`} onClick={onCancel}>
            취소
          </button>
          <button className={`${styles.button} ${styles.primaryButton}`} onClick={() => onConfirm(saveAsTemplate)}>
            생성 완료
          </button>
        </div>
      </div>
    </div>
  );
};
