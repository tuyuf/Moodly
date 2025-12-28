import React from 'react';
import { moods } from '../../data/moods';
import { useMoodStore } from '../../store/useMoodStore';
import { MoodIcon } from './MoodIcon';

export const MoodIconRow: React.FC = () => {
  const { selectedMoodId, setSelectedMoodId } = useMoodStore();

  return (
    <div className="w-full">
      <div className="flex items-center gap-3 overflow-x-auto overflow-y-visible pb-2 pt-1">
        {moods.map((mood) => (
          <MoodIcon
            key={mood.id}
            mood={mood}
            isSelected={selectedMoodId === mood.id}
            onClick={() => setSelectedMoodId(mood.id)}
          />
        ))}
      </div>
    </div>
  );
};
