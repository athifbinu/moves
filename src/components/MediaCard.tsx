import React from 'react';
import { Star, Edit, Trash2, Calendar, Heart } from 'lucide-react';
import { MediaItem } from '../types';

interface MediaCardProps {
  item: MediaItem;
  onEdit: (item: MediaItem) => void;
  onDelete: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  viewMode: 'grid' | 'list';
}

export function MediaCard({ item, onEdit, onDelete, onToggleFavorite, viewMode }: MediaCardProps) {
  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map(star => (
          <Star
            key={star}
            className={`h-4 w-4 ${
              star <= rating 
                ? 'text-yellow-500 fill-current' 
                : 'text-gray-300 dark:text-gray-600'
            }`}
          />
        ))}
      </div>
    );
  };

  if (viewMode === 'list') {
    return (
      <div className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50 hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-4">
              <div className="flex-1">
                <div className="flex items-center space-x-2">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{item.title}</h3>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    item.type === 'movie'
                      ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                      : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                  }`}>
                    {item.type === 'movie' ? 'Movie' : 'TV Show'}
                  </span>
                  {item.isFavorite && (
                    <Heart className="h-4 w-4 text-red-500 fill-current" />
                  )}
                </div>
                <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600 dark:text-gray-400">
                  <span className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{item.releaseYear}</span>
                  </span>
                  <span>{item.genre}</span>
                  {renderStars(item.rating)}
                </div>
                {item.description && (
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                    {item.description}
                  </p>
                )}
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2 ml-4">
            <button
              onClick={() => onToggleFavorite(item.id)}
              className={`p-2 rounded-lg transition-all duration-200 ${
                item.isFavorite
                  ? 'text-red-500 bg-red-50 dark:bg-red-900/20'
                  : 'text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20'
              }`}
            >
              <Heart className={`h-4 w-4 ${item.isFavorite ? 'fill-current' : ''}`} />
            </button>
            <button
              onClick={() => onEdit(item)}
              className="p-2 rounded-lg text-gray-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-200"
            >
              <Edit className="h-4 w-4" />
            </button>
            <button
              onClick={() => onDelete(item.id)}
              className="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-200"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-2xl overflow-hidden border border-gray-200/50 dark:border-gray-700/50 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
      <div className="aspect-[3/4] bg-gradient-to-br from-purple-400 to-blue-600 flex items-center justify-center relative overflow-hidden">
        {item.poster ? (
          <img 
            src={item.poster} 
            alt={item.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="text-white text-center p-4">
            <div className="text-4xl font-bold mb-2">
              {item.type === 'movie' ? '🎬' : '📺'}
            </div>
            <div className="text-lg font-semibold line-clamp-3">{item.title}</div>
          </div>
        )}
        
        <div className="absolute top-2 right-2 flex space-x-1">
          <button
            onClick={() => onToggleFavorite(item.id)}
            className={`p-1.5 rounded-full backdrop-blur-md transition-all duration-200 ${
              item.isFavorite
                ? 'bg-red-500/80 text-white'
                : 'bg-white/20 text-white hover:bg-red-500/80'
            }`}
          >
            <Heart className={`h-3 w-3 ${item.isFavorite ? 'fill-current' : ''}`} />
          </button>
        </div>

        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center space-x-2">
          <button
            onClick={() => onEdit(item)}
            className="p-2 bg-white/20 backdrop-blur-md rounded-lg text-white hover:bg-white/30 transition-all duration-200"
          >
            <Edit className="h-4 w-4" />
          </button>
          <button
            onClick={() => onDelete(item.id)}
            className="p-2 bg-white/20 backdrop-blur-md rounded-lg text-white hover:bg-red-500/80 transition-all duration-200"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${
            item.type === 'movie'
              ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
              : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
          }`}>
            {item.type === 'movie' ? 'Movie' : 'TV Show'}
          </span>
          <span className="text-sm text-gray-500 dark:text-gray-400">{item.releaseYear}</span>
        </div>

        <h3 className="font-semibold text-gray-900 dark:text-white mb-1 line-clamp-2">
          {item.title}
        </h3>
        
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{item.genre}</p>
        
        <div className="flex items-center justify-between">
          {renderStars(item.rating)}
        </div>

        {item.description && (
          <p className="mt-2 text-xs text-gray-500 dark:text-gray-400 line-clamp-2">
            {item.description}
          </p>
        )}
      </div>
    </div>
  );
}