import React from 'react';
import { Entry } from '../../types/entry';
import { moods } from '../../data/moods';

interface MomentItemProps {
  entry: Entry;
}

export const MomentItem: React.FC<MomentItemProps> = ({ entry }) => {
  const mood = moods.find(m => m.id === entry.moodId);
  
  if (!mood) return null;

  const formatDate = (date: Date) => {
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
    });
  };

  const previewText = entry.reflectionText 
    ? entry.reflectionText.slice(0, 80) + (entry.reflectionText.length > 80 ? '...' : '')
    : '';

  return (
    <div className="flex items-start gap-4 py-4 border-b border-gray-100 last:border-b-0">
      <div
        className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center"
        style={{
          backgroundColor: mood.color + '40'
        }}
      >
        <span className="text-2xl">{mood.emoji}</span>
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-sm font-medium text-gray-900">{mood.label}</span>
          <span className="text-xs text-gray-400">·</span>
          <span className="text-xs text-gray-500">{formatDate(entry.createdAt)}</span>
        </div>
        
        {previewText && (
          <p className="text-sm text-gray-600 leading-relaxed">
            {previewText}
          </p>
        )}
      </div>
    </div>
  );
};