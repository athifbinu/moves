import React from 'react';
import { Film, Tv, Star, Heart, TrendingUp } from 'lucide-react';
import { MediaItem } from '../types';

interface StatisticsProps {
  mediaItems: MediaItem[];
}

export function Statistics({ mediaItems }: StatisticsProps) {
  const stats = {
    totalItems: mediaItems.length,
    movies: mediaItems.filter(item => item.type === 'movie').length,
    tvShows: mediaItems.filter(item => item.type === 'tv').length,
    favorites: mediaItems.filter(item => item.isFavorite).length,
    averageRating: mediaItems.length > 0 
      ? mediaItems.reduce((sum, item) => sum + item.rating, 0) / mediaItems.length
      : 0,
    topGenres: getTopGenres(mediaItems).slice(0, 3)
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl p-6 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-blue-100 text-sm">Movies</p>
            <p className="text-2xl font-bold">{stats.movies}</p>
          </div>
          <Film className="h-8 w-8 text-blue-200" />
        </div>
      </div>

      <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-2xl p-6 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-green-100 text-sm">TV Shows</p>
            <p className="text-2xl font-bold">{stats.tvShows}</p>
          </div>
          <Tv className="h-8 w-8 text-green-200" />
        </div>
      </div>

      <div className="bg-gradient-to-br from-red-500 to-red-600 text-white rounded-2xl p-6 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-red-100 text-sm">Favorites</p>
            <p className="text-2xl font-bold">{stats.favorites}</p>
          </div>
          <Heart className="h-8 w-8 text-red-200 fill-current" />
        </div>
      </div>

      <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white rounded-2xl p-6 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-yellow-100 text-sm">Avg Rating</p>
            <p className="text-2xl font-bold">{stats.averageRating.toFixed(1)}</p>
          </div>
          <Star className="h-8 w-8 text-yellow-200 fill-current" />
        </div>
      </div>

      <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-2xl p-6 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-purple-100 text-sm">Total Items</p>
            <p className="text-2xl font-bold">{stats.totalItems}</p>
          </div>
          <TrendingUp className="h-8 w-8 text-purple-200" />
        </div>
      </div>
    </div>
  );
}

function getTopGenres(mediaItems: MediaItem[]) {
  const genreCounts: Record<string, number> = {};
  
  mediaItems.forEach(item => {
    const genres = item.genre.split(',').map(g => g.trim());
    genres.forEach(genre => {
      genreCounts[genre] = (genreCounts[genre] || 0) + 1;
    });
  });

  return Object.entries(genreCounts)
    .sort(([,a], [,b]) => b - a)
    .map(([genre]) => genre);
}