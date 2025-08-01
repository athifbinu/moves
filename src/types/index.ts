export interface MediaItem {
  id: string;
  title: string;
  type: 'movie' | 'tv';
  genre: string;
  rating: number;
  releaseYear: number;
  poster?: string;
  description?: string;
  notes?: string;
  dateAdded: string;
  isFavorite: boolean;
}

export interface FilterState {
  search: string;
  type: 'all' | 'movie' | 'tv';
  genre: string;
  rating: number;
  sortBy: 'title' | 'rating' | 'releaseYear' | 'dateAdded';
  sortOrder: 'asc' | 'desc';
}

export interface AppState {
  mediaItems: MediaItem[];
  filteredItems: MediaItem[];
  filterState: FilterState;
  viewMode: 'grid' | 'list';
  theme: 'light' | 'dark';
  isAddModalOpen: boolean;
  editingItem: MediaItem | null;
}