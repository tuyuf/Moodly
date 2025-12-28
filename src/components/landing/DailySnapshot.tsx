import React from "react";
import { Mood } from "../../types/mood";

interface DailySnapshotProps {
  mood: Mood;
}

const SNAPSHOT_MAP: Record<Mood["id"], string[]> = {
  very_low: ["Heavy", "Drained", "Taking it slow"],
  low: ["Low energy", "Quiet moments", "Needing rest"],
  neutral: ["Steady", "Unrushed", "Balanced"],
  okay: ["Light", "Present", "Open"],
  good: ["Positive", "Calm energy", "Grateful"],
};

export const DailySnapshot: React.FC<DailySnapshotProps> = ({ mood }) => {
  const lines = SNAPSHOT_MAP[mood.id];

  return (
    <section className="mt-10 px-6">
      <p className="text-sm text-gray-400 mb-3">Today feels</p>
      <div className="flex flex-wrap gap-2">
        {lines.map((line) => (
          <span
            key={line}
            className="rounded-full bg-neutral-100 px-4 py-2 text-sm text-gray-600"
          >
            {line}
          </span>
        ))}
      </div>
    </section>
  );
};
