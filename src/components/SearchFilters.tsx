import React from 'react';
import { Search, Filter, Star } from 'lucide-react';
import { FilterState } from '../types';

interface SearchFiltersProps {
  filterState: FilterState;
  onFilterChange: (updates: Partial<FilterState>) => void;
  genres: string[];
}

export function SearchFilters({ filterState, onFilterChange, genres }: SearchFiltersProps) {
  return (
    <div className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-gray-200/50 dark:border-gray-700/50">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <input
            type="text"
            placeholder="Search movies & TV shows..."
            value={filterState.search}
            onChange={(e) => onFilterChange({ search: e.target.value })}
            className="w-full pl-10 pr-4 py-3 bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
          />
        </div>

        {/* Type Filter */}
        <select
          value={filterState.type}
          onChange={(e) => onFilterChange({ type: e.target.value as FilterState['type'] })}
          className="px-4 py-3 bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
        >
          <option value="all">All Types</option>
          <option value="movie">Movies</option>
          <option value="tv">TV Shows</option>
        </select>

        {/* Genre Filter */}
        <select
          value={filterState.genre}
          onChange={(e) => onFilterChange({ genre: e.target.value })}
          className="px-4 py-3 bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
        >
          <option value="">All Genres</option>
          {genres.map(genre => (
            <option key={genre} value={genre}>{genre}</option>
          ))}
        </select>

        {/* Sort By */}
        <div className="flex space-x-2">
          <select
            value={filterState.sortBy}
            onChange={(e) => onFilterChange({ sortBy: e.target.value as FilterState['sortBy'] })}
            className="flex-1 px-4 py-3 bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
          >
            <option value="dateAdded">Date Added</option>
            <option value="title">Title</option>
            <option value="rating">Rating</option>
            <option value="releaseYear">Release Year</option>
          </select>
          <button
            onClick={() => onFilterChange({ 
              sortOrder: filterState.sortOrder === 'asc' ? 'desc' : 'asc' 
            })}
            className="px-4 py-3 bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200"
          >
            {filterState.sortOrder === 'asc' ? '↑' : '↓'}
          </button>
        </div>
      </div>

      {/* Rating Filter */}
      <div className="mt-4 flex items-center space-x-4">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Minimum Rating:</span>
        <div className="flex items-center space-x-1">
          {[1, 2, 3, 4, 5].map(rating => (
            <button
              key={rating}
              onClick={() => onFilterChange({ rating: filterState.rating === rating ? 0 : rating })}
              className={`p-1 transition-all duration-200 ${
                rating <= filterState.rating 
                  ? 'text-yellow-500' 
                  : 'text-gray-300 dark:text-gray-600 hover:text-yellow-300'
              }`}
            >
              <Star className="h-5 w-5 fill-current" />
            </button>
          ))}
          {filterState.rating > 0 && (
            <button
              onClick={() => onFilterChange({ rating: 0 })}
              className="ml-2 text-xs text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              Clear
            </button>
          )}
        </div>
      </div>
    </div>
  );
}