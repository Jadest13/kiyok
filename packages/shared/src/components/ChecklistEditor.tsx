import { Plus, Trash2, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import * as styles from '../styles/dashboard.css';
import type { Checklist, ChecklistItem } from '../types/checklist';

interface ChecklistEditorProps {
  isOpen: boolean;
  initialData?: Checklist | null;
  onSave: (title: string, items: ChecklistItem[]) => void;
  onClose: () => void;
}

export const ChecklistEditor: React.FC<ChecklistEditorProps> = ({ isOpen, initialData, onSave, onClose }) => {
  const [title, setTitle] = useState('');
  const [items, setItems] = useState<ChecklistItem[]>([]);

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setItems(initialData.items);
    } else {
      setTitle('');
      setItems([{ id: crypto.randomUUID(), name: '', checked: false }]);
    }
  }, [initialData, isOpen]);

  const handleAddItem = () => {
    setItems([...items, { id: crypto.randomUUID(), name: '', checked: false }]);
  };

  const handleRemoveItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const handleItemChange = (id: string, name: string) => {
    setItems(items.map((item) => (item.id === id ? { ...item, name } : item)));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSave(
      title,
      items.filter((item) => item.name.trim() !== ''),
    );
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
          <h2>{initialData ? '체크리스트 편집' : '새 체크리스트'}</h2>
          <button className={styles.menuButton} onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className={styles.formField}>
            <label style={{ fontWeight: 600 }}>제목</label>
            <input
              className={styles.input}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="예: 여행 준비물"
              autoFocus
              required
            />
          </div>

          <div className={styles.formField}>
            <label style={{ fontWeight: 600, display: 'flex', justifyContent: 'space-between' }}>
              항목
              <button
                type="button"
                onClick={handleAddItem}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#2563eb',
                  cursor: 'pointer',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                }}
              >
                + 항목 추가
              </button>
            </label>

            <div style={{ marginTop: '0.5rem' }}>
              {items.map((item) => (
                <div key={item.id} className={styles.itemInputRow}>
                  <input
                    className={styles.input}
                    style={{ flex: 1 }}
                    value={item.name}
                    onChange={(e) => handleItemChange(item.id, e.target.value)}
                    placeholder="항목 이름을 입력하세요"
                  />
                  <button
                    type="button"
                    className={styles.iconButton}
                    onClick={() => handleRemoveItem(item.id)}
                    style={{ color: '#ef4444' }}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.dialogActions}>
            <button className={styles.secondaryButton} type="button" onClick={onClose}>
              취소
            </button>
            <button className={styles.addButton} type="submit">
              저장
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
