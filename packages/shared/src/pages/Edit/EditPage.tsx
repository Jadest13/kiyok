import { ArrowLeft, Check, Plus, Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import useRouter from '../../router/useRouter';
import { DuplicateTitleModal } from '../Create/Components';
import { AutocompleteInput, ExitConfirmationModal, FormSection } from '../Shared/Components';
import * as styles from '../Shared/shared.css';
import { useEditPage } from './useEditPage';

const EditPage: React.FC = () => {
  const { toBack, getParams } = useRouter();
  const { id } = getParams;
  const {
    isLoaded,
    title,
    setTitle,
    group,
    setGroup,
    items,
    addItem,
    updateItem,
    toggleItem,
    removeItem,
    save,
    checkDuplicate,
    nameSuggestions,
    isDirty,
  } = useEditPage(id);

  const [isDuplicateModalOpen, setIsDuplicateModalOpen] = useState(false);
  const [isExitModalOpen, setIsExitModalOpen] = useState(false);

  const handleBack = () => {
    if (isDirty) {
      setIsExitModalOpen(true);
    } else {
      toBack();
    }
  };

  const handleSaveAttempt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (checkDuplicate(title)) {
      setIsDuplicateModalOpen(true);
    } else {
      save(title);
    }
  };

  if (!isLoaded) return null;

  return (
    <div className={styles.pageContainer}>
      <header
        className={styles.footer}
        style={{ top: 0, bottom: 'auto', borderBottom: '1px solid #f1f5f9', borderTop: 'none' }}
      >
        <button className={styles.ghostButton} onClick={handleBack}>
          <ArrowLeft size={24} />
        </button>
        <h1 style={{ fontSize: '1.25rem', fontWeight: 800, flex: 1, textAlign: 'center' }}>체크리스트 편집</h1>
        <div style={{ width: 40 }} />
      </header>

      <main className={styles.content}>
        <form onSubmit={handleSaveAttempt}>
          <FormSection label="제목">
            <input
              className={styles.input}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="예: 여행 준비물"
              required
            />
          </FormSection>

          <FormSection label="그룹 (선택)">
            <input
              className={styles.input}
              value={group}
              onChange={(e) => setGroup(e.target.value)}
              placeholder="예: 개인"
            />
          </FormSection>

          <FormSection label="항목 목록">
            {items.map((item) => (
              <div key={item.id} className={styles.itemRow}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={item.checked}
                  onChange={() => toggleItem(item.id)}
                />
                <AutocompleteInput
                  value={item.name}
                  onChange={(val) => updateItem(item.id, val)}
                  suggestions={nameSuggestions}
                  placeholder="항목 이름을 입력하세요"
                  required
                />
                <button
                  type="button"
                  className={styles.ghostButton}
                  onClick={() => removeItem(item.id)}
                  style={{ padding: '0.4rem' }}
                >
                  <Trash2 size={18} color="#94a3b8" />
                </button>
              </div>
            ))}

            <button
              type="button"
              className={styles.button}
              style={{ border: '1px dashed #cbd5e1', color: '#64748b', fontSize: '0.9rem' }}
              onClick={addItem}
            >
              <Plus size={18} />
              항목 추가
            </button>
          </FormSection>

          <div style={{ height: '100px' }} />

          <div className={styles.footer}>
            <button type="button" className={`${styles.button} ${styles.secondaryButton}`} onClick={handleBack}>
              취소
            </button>
            <button type="submit" className={`${styles.button} ${styles.primaryButton}`} disabled={!title.trim()}>
              <Check size={20} />
              저장 완료
            </button>
          </div>
        </form>
      </main>

      <DuplicateTitleModal
        isOpen={isDuplicateModalOpen}
        originalTitle={title}
        onSelect={(newTitle) => {
          setTitle(newTitle);
          setIsDuplicateModalOpen(false);
          save(newTitle);
        }}
        onCancel={() => setIsDuplicateModalOpen(false)}
      />

      <ExitConfirmationModal isOpen={isExitModalOpen} onConfirm={toBack} onCancel={() => setIsExitModalOpen(false)} />
    </div>
  );
};

export default EditPage;
