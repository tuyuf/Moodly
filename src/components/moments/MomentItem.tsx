import type { Entry } from '../../types/entry';
import { moods } from '../../data/moods';

export default function MomentItem({ entry }: { entry: Entry }) {
  const mood = moods.find((m) => m.id === entry.moodId);

  return (
    <div className="mb-6">
      <div className="flex items-center gap-3 mb-2">
        {mood && (
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ backgroundColor: mood.color }}
          >
            <span className="text-white text-sm">{mood.symbol}</span>
          </div>
        )}
        <span className="text-sm text-gray-400">
          {new Date(entry.createdAt).toLocaleDateString(undefined, {
            weekday: 'long',
            month: 'short',
            day: 'numeric',
          })}
        </span>
      </div>

      {entry.reflection && (
        <p className="text-gray-700 leading-relaxed ml-11">
          {entry.reflection}
        </p>
      )}
    </div>
  );
}
