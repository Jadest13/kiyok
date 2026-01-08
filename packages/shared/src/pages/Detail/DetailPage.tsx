import { ArrowLeft, CheckCircle2, Circle, Edit3 } from 'lucide-react';
import React, { useMemo } from 'react';
import useRouter from '../../router/useRouter';
import * as styles from '../Shared/shared.css';
import { useDetailPage } from './useDetailPage';

const DetailPage: React.FC = () => {
  const { toEdit, toBack, getParams } = useRouter();
  const { id } = getParams;

  const { checklist, isLoaded, toggleItem } = useDetailPage(id);

  if (!isLoaded) return null;
  if (!checklist) {
    return (
      <div className={styles.pageContainer}>
        <div className={styles.content}>
          <p>체크리스트를 찾을 수 없습니다.</p>
          <button className={styles.button} onClick={toBack}>
            메인으로
          </button>
        </div>
      </div>
    );
  }

  const completedCount = checklist.items.filter((i) => i.checked).length;
  const totalCount = checklist.items.length;
  const progressPercent = totalCount === 0 ? 0 : Math.floor((completedCount / totalCount) * 100);

  return (
    <div className={styles.pageContainer}>
      <header
        className={styles.footer}
        style={{ top: 0, bottom: 'auto', borderBottom: '1px solid #f1f5f9', borderTop: 'none' }}
      >
        <button className={styles.ghostButton} onClick={toBack}>
          <ArrowLeft size={24} />
        </button>
        <h1
          style={{
            fontSize: '1.25rem',
            fontWeight: 800,
            flex: 1,
            textAlign: 'center',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {checklist.title}
        </h1>
        <button className={styles.ghostButton} onClick={() => toEdit(id)}>
          <Edit3 size={24} color="#2563eb" />
        </button>
      </header>

      <main className={styles.content}>
        <div style={{ marginBottom: '1.5rem' }}>
          {checklist.group && (
            <span
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                color: '#2563eb',
                backgroundColor: '#eff6ff',
                padding: '0.25rem 0.6rem',
                borderRadius: '6px',
                textTransform: 'uppercase',
              }}
            >
              {checklist.group}
            </span>
          )}
          <div style={{ marginTop: '0.75rem' }}>
            <div
              style={{
                fontSize: '0.875rem',
                color: '#64748b',
                marginBottom: '0.5rem',
                display: 'flex',
                justifyContent: 'space-between',
              }}
            >
              <span>진행률</span>
              <span>
                {completedCount} / {totalCount} ({progressPercent}%)
              </span>
            </div>
            <div className={styles.progressBarBg}>
              <div className={styles.progressBarFill} style={{ width: `${progressPercent}%` }} />
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {checklist.items.map((item) => (
            <div
              key={item.id}
              className={styles.itemRow}
              style={{ padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid #f1f5f9', cursor: 'pointer' }}
              onClick={() => toggleItem(item.id)}
            >
              {item.checked ? <CheckCircle2 size={24} color="#10b981" /> : <Circle size={24} color="#d1d5db" />}
              <span
                style={{
                  fontSize: '1rem',
                  textDecoration: item.checked ? 'line-through' : 'none',
                  color: item.checked ? '#94a3b8' : 'inherit',
                  flex: 1,
                }}
              >
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default DetailPage;
