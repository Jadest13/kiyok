import React, { useState } from 'react';
import { webPath } from '../../router';
import useRouter from '../../router/useRouter';
import { SuggestionModal } from '../Shared/Components';
import { Checklist, Template } from '../Shared/models';
import { storage } from '../Shared/storage';
import { ChecklistList } from './ChecklistList';
import { ConfirmModal } from './ConfirmModal';
import { EmptyState } from './EmptyState';
import { FAB } from './FAB';
import { MainHeader } from './MainHeader';
import { MainTitle } from './MainTitle';
import { MenuDrawer } from './MenuDrawer';
import * as styles from './main.css';
import { FilterState } from './types';
import { useChecklists } from './useChecklists';

const MainPage: React.FC = () => {
  const { toDetail, toCreate, toSetting, toLogin, toSearch } = useRouter();

  // UI State
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    group: 'all',
    sortBy: 'updatedAt',
    sortOrder: 'desc',
    showHidden: false,
  });

  // Data
  const { checklists, groups, toggleHideChecklist, deleteChecklist, isLoaded } = useChecklists(filters);

  // Modals
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [suggestingChecklist, setSuggestingChecklist] = useState<Checklist | null>(null);

  // Actions
  const selectChecklist = (id: string) => {
    toDetail({ uuid: id });
  };
  const openCreateChecklist = () => {
    toCreate();
  };

  const handleDuplicate = (id: string) => {
    const checklist = checklists.find((c) => c.id === id);
    if (!checklist) return;

    const count = storage.trackDuplicate(id);
    if (count && count >= 3) {
      setSuggestingChecklist(checklist);
    } else {
      toCreate(id);
    }
  };

  const handleDeleteClick = (id: string) => {
    setDeletingId(id);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (deletingId) {
      deleteChecklist(deletingId);
      setIsDeleteModalOpen(false);
      setDeletingId(null);
    }
  };

  const saveAsTemplate = () => {
    if (suggestingChecklist) {
      const templateList: Template = {
        id: crypto.randomUUID(),
        title: suggestingChecklist.title,
        group: suggestingChecklist.group,
        items: suggestingChecklist.items.map((i) => ({ id: i.id, name: i.name })),
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      storage.saveTemplate(templateList);
      const nextId = suggestingChecklist.id;
      setSuggestingChecklist(null);
      toCreate(nextId);
    }
  };

  if (!isLoaded) return null;

  return (
    <div className={styles.container}>
      <MainHeader onMenuOpen={() => setIsMenuOpen(true)} />

      <MenuDrawer
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onOpenSettings={toSetting}
        onOpenLogin={toLogin}
      />

      <main>
        <MainTitle
          count={checklists.length}
          onSearchClick={toSearch}
          filters={filters}
          groups={groups}
          onFilterChange={(updates) => setFilters((prev) => ({ ...prev, ...updates }))}
          isFilterOpen={isFilterOpen}
          setIsFilterOpen={setIsFilterOpen}
        />

        {checklists.length === 0 ? (
          <EmptyState onCreate={openCreateChecklist} />
        ) : (
          <ChecklistList
            checklists={checklists}
            sortBy={filters.sortBy}
            onSelect={selectChecklist}
            onDuplicate={handleDuplicate}
            onHideToggle={toggleHideChecklist}
            onDelete={handleDeleteClick}
          />
        )}
      </main>

      <FAB onClick={openCreateChecklist} />

      <ConfirmModal
        isOpen={isDeleteModalOpen}
        title="체크리스트 삭제"
        message="정말로 이 체크리스트를 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다."
        confirmLabel="삭제"
        onConfirm={confirmDelete}
        onCancel={() => setIsDeleteModalOpen(false)}
      />

      <SuggestionModal
        isOpen={!!suggestingChecklist}
        title={suggestingChecklist?.title || ''}
        onConfirm={saveAsTemplate}
        onCancel={() => {
          const id = suggestingChecklist?.id;
          if (id) {
            storage.resetDuplicateCount(id);
          }
          setSuggestingChecklist(null);
          if (id) toCreate(id);
        }}
      />
    </div>
  );
};

export default MainPage;
