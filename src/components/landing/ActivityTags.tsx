// src/components/landing/ActivityTags.tsx
import { activities } from "../../data/activities";

export const ActivityTags = ({ selected, onToggle }: { selected: string[], onToggle: (id: string) => void }) => {
  return (
    <div className="flex flex-wrap gap-2">
      {activities.map((activity) => (
        <button
          key={activity}
          onClick={() => onToggle(activity)}
          className={`
            px-4 py-2 rounded-full text-sm transition-all duration-300
            ${selected.includes(activity)
              ? "bg-ink/10 text-ink shadow-sm"
              : "bg-white/40 text-ink/50 hover:bg-white/60 hover:text-ink/70"
            }
          `}
        >
          {activity}
        </button>
      ))}
    </div>
  );
};