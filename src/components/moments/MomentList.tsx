import React from 'react';
import { useEntriesStore } from '../../store/useEntriesStore';
import { MomentItem } from './MomentItem';

export const MomentList: React.FC = () => {
  const entries = useEntriesStore((state) => state.entries);

  if (entries.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-400 text-base font-light">
          No moments yet.
        </p>
        <p className="text-gray-400 text-sm font-light mt-1">
          Your reflections will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-0">
      {entries.map((entry) => (
        <MomentItem key={entry.id} entry={entry} />
      ))}
    </div>
  );
};