import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { SearchFilters } from './components/SearchFilters';
import { MediaCard } from './components/MediaCard';
import { MediaModal } from './components/MediaModal';
import { Statistics } from './components/Statistics';
import { useMediaManager } from './hooks/useMediaManager';
import { useLocalStorage } from './hooks/useLocalStorage';
import { MediaItem } from './types';

function App() {
  const {
    mediaItems,
    filteredItems,
    filterState,
    setFilterState,
    addMediaItem,
    updateMediaItem,
    deleteMediaItem,
    exportData
  } = useMediaManager();

  const [viewMode, setViewMode] = useLocalStorage<'grid' | 'list'>('viewMode', 'grid');
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('theme', 'light');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MediaItem | null>(null);

  // Apply theme to document
  React.useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const genres = useMemo(() => {
    const allGenres = mediaItems.flatMap(item => 
      item.genre.split(',').map(g => g.trim())
    );
    return [...new Set(allGenres)].sort();
  }, [mediaItems]);

  const handleAddMedia = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleEditMedia = (item: MediaItem) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleSaveMedia = (itemData: Omit<MediaItem, 'id' | 'dateAdded'>) => {
    if (editingItem) {
      updateMediaItem(editingItem.id, itemData);
    } else {
      addMediaItem(itemData);
    }
    setIsModalOpen(false);
    setEditingItem(null);
  };

  const handleDeleteMedia = (id: string) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      deleteMediaItem(id);
    }
  };

  const handleToggleFavorite = (id: string) => {
    const item = mediaItems.find(item => item.id === id);
    if (item) {
      updateMediaItem(id, { isFavorite: !item.isFavorite });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-purple-900 dark:to-indigo-950 transition-colors duration-300">
      <Header
        onAddClick={handleAddMedia}
        onExport={exportData}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        theme={theme}
        onThemeToggle={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        totalItems={mediaItems.length}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Statistics mediaItems={mediaItems} />

        <div className="mb-8">
          <SearchFilters
            filterState={filterState}
            onFilterChange={(updates) => setFilterState({ ...filterState, ...updates })}
            genres={genres}
          />
        </div>

        {filteredItems.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🎬</div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              {mediaItems.length === 0 ? 'No media added yet' : 'No items match your filters'}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              {mediaItems.length === 0 
                ? 'Start building your collection by adding your favorite movies and TV shows!'
                : 'Try adjusting your search or filter criteria to find what you\'re looking for.'
              }
            </p>
            {mediaItems.length === 0 && (
              <button
                onClick={handleAddMedia}
                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Add Your First Media
              </button>
            )}
          </div>
        ) : (
          <div className={`grid gap-6 ${
            viewMode === 'grid'
              ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'
              : 'grid-cols-1'
          }`}>
            {filteredItems.map(item => (
              <MediaCard
                key={item.id}
                item={item}
                onEdit={handleEditMedia}
                onDelete={handleDeleteMedia}
                onToggleFavorite={handleToggleFavorite}
                viewMode={viewMode}
              />
            ))}
          </div>
        )}
      </main>

      <MediaModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveMedia}
        editingItem={editingItem}
      />
    </div>
  );
}

export default App;