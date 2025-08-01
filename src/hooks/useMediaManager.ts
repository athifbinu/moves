import { useState, useEffect, useMemo } from 'react';
import { MediaItem, FilterState } from '../types';
import { useLocalStorage } from './useLocalStorage';

const initialFilterState: FilterState = {
  search: '',
  type: 'all',
  genre: '',
  rating: 0,
  sortBy: 'dateAdded',
  sortOrder: 'desc'
};

export function useMediaManager() {
  const [mediaItems, setMediaItems] = useLocalStorage<MediaItem[]>('mediaItems', []);
  const [filterState, setFilterState] = useState<FilterState>(initialFilterState);

  const filteredItems = useMemo(() => {
    let filtered = mediaItems.filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(filterState.search.toLowerCase()) ||
                           item.genre.toLowerCase().includes(filterState.search.toLowerCase()) ||
                           item.description?.toLowerCase().includes(filterState.search.toLowerCase());
      const matchesType = filterState.type === 'all' || item.type === filterState.type;
      const matchesGenre = !filterState.genre || item.genre.toLowerCase().includes(filterState.genre.toLowerCase());
      const matchesRating = filterState.rating === 0 || item.rating >= filterState.rating;

      return matchesSearch && matchesType && matchesGenre && matchesRating;
    });

    // Sort items
    filtered.sort((a, b) => {
      const multiplier = filterState.sortOrder === 'asc' ? 1 : -1;
      
      switch (filterState.sortBy) {
        case 'title':
          return a.title.localeCompare(b.title) * multiplier;
        case 'rating':
          return (a.rating - b.rating) * multiplier;
        case 'releaseYear':
          return (a.releaseYear - b.releaseYear) * multiplier;
        case 'dateAdded':
          return (new Date(a.dateAdded).getTime() - new Date(b.dateAdded).getTime()) * multiplier;
        default:
          return 0;
      }
    });

    return filtered;
  }, [mediaItems, filterState]);

  const addMediaItem = (item: Omit<MediaItem, 'id' | 'dateAdded'>) => {
    const newItem: MediaItem = {
      ...item,
      id: Date.now().toString(),
      dateAdded: new Date().toISOString()
    };
    setMediaItems(prev => [...prev, newItem]);
  };

  const updateMediaItem = (id: string, updates: Partial<MediaItem>) => {
    setMediaItems(prev => prev.map(item => 
      item.id === id ? { ...item, ...updates } : item
    ));
  };

  const deleteMediaItem = (id: string) => {
    setMediaItems(prev => prev.filter(item => item.id !== id));
  };

  const exportData = () => {
    const dataStr = JSON.stringify(mediaItems, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = 'media-collection.json';
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  return {
    mediaItems,
    filteredItems,
    filterState,
    setFilterState,
    addMediaItem,
    updateMediaItem,
    deleteMediaItem,
    exportData
  };
}