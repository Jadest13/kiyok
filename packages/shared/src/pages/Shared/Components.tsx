import { Search, X } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import * as styles from './shared.css';

// Form Section
export const FormSection: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div className={styles.section}>
    <label className={styles.label}>{label}</label>
    {children}
  </div>
);

// Autocomplete Input
interface AutocompleteInputProps {
  value: string;
  onChange: (val: string) => void;
  suggestions: string[];
  placeholder?: string;
  required?: boolean;
}

export const AutocompleteInput: React.FC<AutocompleteInputProps> = ({
  value,
  onChange,
  suggestions,
  placeholder,
  required,
}) => {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [hoverIndex, setHoverIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  const filtered = suggestions.filter((s) => s.toLowerCase().includes(value.toLowerCase()) && s !== value).slice(0, 5);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      setHoverIndex((prev) => Math.min(prev + 1, filtered.length - 1));
    } else if (e.key === 'ArrowUp') {
      setHoverIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === 'Enter' && hoverIndex >= 0) {
      e.preventDefault();
      onChange(filtered[hoverIndex]);
      setShowSuggestions(false);
    }
  };

  return (
    <div className={styles.autocompleteContainer} ref={containerRef}>
      <input
        className={styles.input}
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
          setShowSuggestions(true);
        }}
        onFocus={() => setShowSuggestions(true)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        required={required}
      />
      {showSuggestions && filtered.length > 0 && (
        <div className={styles.autocompleteList}>
          {filtered.map((suggestion, index) => (
            <div
              key={suggestion}
              className={`${styles.autocompleteItem} ${index === hoverIndex ? 'selected' : ''}`}
              onClick={() => {
                onChange(suggestion);
                setShowSuggestions(false);
              }}
            >
              {suggestion}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Exit Confirmation Modal
interface ExitConfirmationModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ExitConfirmationModal: React.FC<ExitConfirmationModalProps> = ({ isOpen, onConfirm, onCancel }) => {
  if (!isOpen) return null;
  return (
    <div className={styles.modalOverlay} onClick={onCancel}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>페이지에서 나갈까요?</h3>
        <p style={{ color: '#64748b' }}>작성 중인 내용은 저장되지 않습니다.</p>
        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
          <button className={`${styles.button} ${styles.secondaryButton}`} onClick={onCancel}>
            취소
          </button>
          <button
            className={`${styles.button} ${styles.primaryButton}`}
            style={{ backgroundColor: '#ef4444' }}
            onClick={onConfirm}
          >
            나가기
          </button>
        </div>
      </div>
    </div>
  );
};

// Suggestion Modal (for when frequently duplicated)
interface SuggestionModalProps {
  isOpen: boolean;
  title: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export const SuggestionModal: React.FC<SuggestionModalProps> = ({ isOpen, title, onConfirm, onCancel }) => {
  if (!isOpen) return null;
  return (
    <div className={styles.modalOverlay} onClick={onCancel}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>이 체크리스트를 템플릿으로?</h3>
        <p style={{ color: '#64748b' }}>
          "{title}" 체크리스트를 자주 만드시는 것 같아요. 템플릿으로 저장해서 편하게 사용해보세요!
        </p>
        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
          <button className={`${styles.button} ${styles.secondaryButton}`} onClick={onCancel}>
            나중에
          </button>
          <button className={`${styles.button} ${styles.primaryButton}`} onClick={onConfirm}>
            템플릿으로 저장
          </button>
        </div>
      </div>
    </div>
  );
};

// Confirm Modal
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
        <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>{title}</h3>
        <p style={{ color: '#64748b', fontSize: '1rem', lineHeight: 1.5 }}>{message}</p>
        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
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
