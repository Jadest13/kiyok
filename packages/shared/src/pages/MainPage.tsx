import { Plus } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppHeader } from '../components/AppHeader';
import { AppMenuDrawer } from '../components/AppMenuDrawer';
import { ChecklistEditor } from '../components/ChecklistEditor';
import { ChecklistList } from '../components/ChecklistList';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { useChecklists } from '../hooks/useChecklists';
import * as styles from '../styles/dashboard.css';
import type { Checklist, ChecklistItem } from '../types/checklist';

declare global {
  interface Window {
    ReactNativeWebView?: {
      postMessage: (message: string) => void;
    };
  }
}

interface MainPageProps {
  onOpenSettings: () => void;
  onOpenLogin: () => void;
  onSelectChecklist: (id: string) => void;
}

const MainPage: React.FC<MainPageProps> = ({ onOpenSettings, onOpenLogin, onSelectChecklist }) => {
  const { checklists, addChecklist, updateChecklist, deleteChecklist } = useChecklists();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingChecklist, setEditingChecklist] = useState<Checklist | null>(null);

  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const navigate = useNavigate();

  const isWebView = typeof window !== 'undefined' && !!window.ReactNativeWebView;

  const [tmp, setTmp] = useState('none');

  useEffect(() => {
    // window.ReactNativeWebView?.postMessage('Hello from React Native!');

    const messageHandler = (e: MessageEvent) => {
      if (isWebView) {
        console.log(e.data);
        // alert(e.data)
        setTmp(e.data);
      }
    };

    window.addEventListener('message', messageHandler);
    document.addEventListener('message', messageHandler as any);

    return () => {
      window.removeEventListener('message', messageHandler);
      document.removeEventListener('message', messageHandler as any);
    };
  }, []);

  const handleCreateNew = () => {
    setEditingChecklist(null);
    setIsEditorOpen(true);
  };

  const handleEdit = (checklist: Checklist) => {
    setEditingChecklist(checklist);
    setIsEditorOpen(true);
  };

  const handleDeleteClick = (id: string) => {
    setDeletingId(id);
    setIsDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (deletingId) {
      deleteChecklist(deletingId);
      setIsDeleteDialogOpen(false);
      setDeletingId(null);
    }
  };

  const handleSave = (title: string, items: ChecklistItem[]) => {
    if (editingChecklist) {
      updateChecklist(editingChecklist.id, { title, items });
    } else {
      addChecklist(title, items);
    }
  };

  return (
    <div className={styles.dashboardContainer}>
      <AppHeader onMenuClick={() => setIsMenuOpen(true)} />

      <AppMenuDrawer
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onOpenSettings={onOpenSettings}
        onOpenLogin={onOpenLogin}
      />

      <main className={styles.content}>
        <div className={styles.sectionHeader}>
          <h1 className={styles.sectionTitle}>체크리스트</h1>
          <button className={styles.addButton} onClick={handleCreateNew}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Plus size={20} />
              <span>새로 만들기</span>
            </div>
          </button>
        </div>

        <ChecklistList
          checklists={checklists}
          onEdit={handleEdit}
          onDelete={handleDeleteClick}
          onSelect={onSelectChecklist}
        />
      </main>

      <ChecklistEditor
        isOpen={isEditorOpen}
        initialData={editingChecklist}
        onSave={handleSave}
        onClose={() => setIsEditorOpen(false)}
      />

      <ConfirmDialog
        isOpen={isDeleteDialogOpen}
        title="체크리스트 삭제"
        message="이 체크리스트를 정말 삭제하시겠습니까? 삭제된 데이터는 복구할 수 없습니다."
        onConfirm={handleConfirmDelete}
        onCancel={() => setIsDeleteDialogOpen(false)}
      />
    </div>
  );
};

export default MainPage;
