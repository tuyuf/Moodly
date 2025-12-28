import React, { useState, useRef, useEffect } from 'react';
import { useMoodStore } from '../../store/useMoodStore';
import { useAutoGrowTextarea } from '../../hooks/useAutoGrowTextarea';

export const JournalPill: React.FC = () => {
  const reflectionText = useMoodStore((state) => state.reflectionText);
  const setReflectionText = useMoodStore((state) => state.setReflectionText);
  const selectedMoodId = useMoodStore((state) => state.selectedMoodId);
  
  const [isExpanded, setIsExpanded] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useAutoGrowTextarea(textareaRef, reflectionText, isExpanded);

  useEffect(() => {
    if (selectedMoodId && !isExpanded) {
      setIsExpanded(true);
      setTimeout(() => {
        textareaRef.current?.focus();
      }, 200);
    }
  }, [selectedMoodId, isExpanded]);

  const handleClick = () => {
    if (!isExpanded) {
      setIsExpanded(true);
      setTimeout(() => {
        textareaRef.current?.focus();
      }, 100);
    }
  };

  if (!isExpanded) {
    return (
      <button
        onClick={handleClick}
        className="w-full px-6 py-4 bg-gray-100 rounded-3xl flex items-center justify-between text-left transition-all duration-200 hover:bg-gray-200 focus:outline-none"
      >
        <span className="text-gray-400 text-base">Your reflection..</span>
        <svg 
          width="18" 
          height="18" 
          viewBox="0 0 18 18" 
          fill="none"
          className="text-gray-400"
        >
          <path 
            d="M6 8L9 11L12 8" 
            stroke="currentColor" 
            strokeWidth="1.5" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            transform="rotate(-90 9 9)"
          />
        </svg>
      </button>
    );
  }

  return (
    <div 
      className="w-full"
      style={{
        animation: 'expandIn 0.25s ease-out'
      }}
    >
      <textarea
        ref={textareaRef}
        value={reflectionText}
        onChange={(e) => setReflectionText(e.target.value)}
        placeholder="Your reflection.."
        className="w-full px-6 py-4 text-base text-gray-800 placeholder-gray-400 bg-gray-100 rounded-3xl resize-none focus:outline-none focus:ring-2 focus:ring-gray-200 transition-all duration-200"
        style={{
          minHeight: '80px',
          maxHeight: '40vh'
        }}
      />
    </div>
  );
};