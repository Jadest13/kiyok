import { ChevronRight, Copy, FilePlus, Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import { ConfirmModal } from '../Shared/Components';
import type { Template } from '../Shared/models';
import * as styles from '../Shared/shared.css';

interface TemplateSelectorProps {
  templates: Template[];
  onSelect: (template: Template | null) => void;
  onDelete: (id: string) => void;
}

export const TemplateSelector: React.FC<TemplateSelectorProps> = ({ templates, onSelect, onDelete }) => {
  const [tmp, setTmp] = useState('asd');
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDeleteClick = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setDeletingId(id);
  };

  const confirmDelete = () => {
    if (deletingId) {
      onDelete(deletingId);
      setDeletingId(null);
    }
  };

  return (
    <div style={{ padding: '2rem 1rem' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1.5rem' }}>체크리스트 시작하기</h2>

      <div
        className={styles.button}
        style={{
          justifyContent: 'flex-start',
          padding: '1.25rem',
          marginBottom: '2rem',
          border: '1px solid #e2e8f0',
          backgroundColor: '#f8fafc',
        }}
        onClick={() => {
          onSelect(null);
          setTmp('sadff');
        }}
      >
        <FilePlus size={24} color="#2563eb" />
        <div style={{ textAlign: 'left' }}>
          <div style={{ fontWeight: 700 }}>빈 체크리스트로 시작</div>
          <div style={{ fontSize: '0.8rem', color: '#64748b' }}>새로운 항목을 직접 작성합니다.</div>
        </div>
      </div>
      {tmp}

      {templates.length > 0 && (
        <>
          <label className={styles.label}>내 템플릿</label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {templates.map((t) => (
              <div
                key={t.id}
                className={styles.button}
                style={{ justifyContent: 'space-between', padding: '1rem', border: '1px solid #f1f5f9' }}
                onClick={() => onSelect(t)}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1 }}>
                  <Copy size={20} color="#64748b" />
                  <span style={{ fontWeight: 600 }}>{t.title}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <button
                    className={styles.ghostButton}
                    onClick={(e) => handleDeleteClick(e, t.id)}
                    style={{ padding: '0.4rem' }}
                  >
                    <Trash2 size={18} color="#94a3b8" />
                  </button>
                  <ChevronRight size={18} color="#cbd5e1" />
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <ConfirmModal
        isOpen={!!deletingId}
        title="템플릿 삭제"
        message="이 템플릿을 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다."
        confirmLabel="삭제"
        onConfirm={confirmDelete}
        onCancel={() => setDeletingId(null)}
      />
    </div>
  );
};
