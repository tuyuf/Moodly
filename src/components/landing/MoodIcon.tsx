import React from 'react';
import { Mood } from '../../types/mood';

interface MoodIconProps {
  mood: Mood;
  isSelected: boolean;
  onClick: () => void;
}

export const MoodIcon: React.FC<MoodIconProps> = ({ mood, isSelected, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={[
        "flex-shrink-0 p-1 focus:outline-none",
        isSelected ? "opacity-100" : "opacity-60"
      ].join(" ")}
      aria-label={mood.label}
    >
      <div
        className="relative flex items-center justify-center h-10 w-10 rounded-full"
        style={{
          backgroundColor: `${mood.color}33`,
          boxShadow: isSelected ? `0 0 0 2px ${mood.color}70` : "none",
          transform: isSelected ? "scale(1.08)" : "scale(1)"
        }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M6 13c2.5 2.5 5.5 2.5 8 0 2-2 4-2 6 0"
            stroke={mood.color}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="9" cy="9" r="2" fill={mood.color} opacity="0.7" />
          <circle cx="14.5" cy="8.5" r="2.5" fill={mood.color} opacity="0.45" />
        </svg>
      </div>
    </button>
  );
};
