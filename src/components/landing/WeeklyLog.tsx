// FILE: src/components/landing/WeeklyLog.tsx
import { useEntriesStore } from "../../store/useEntriesStore";

// Abstract mood dot colors
const MOOD_COLORS: Record<string, string> = {
  heavy: "#D4C5D9",
  low: "#B8C9D9",
  neutral: "#E5D5C5",
  warm: "#C5DBC5",
  good: "#F5E5B5",
};

export const WeeklyLog = () => {
  const getEntryForDate = useEntriesStore((s) => s.getEntryForDate);

  // Generate last 7 days
  const lastSevenDays = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    d.setHours(0, 0, 0, 0);
    return d;
  }).reverse();

  return (
    <div className="glass-panel p-6">
      <p className="text-xs uppercase tracking-[0.15em] text-muted mb-5">
        This week
      </p>

      <div className="flex justify-between items-center px-2">
        {lastSevenDays.map((date) => {
          const entry = getEntryForDate(date);
          const dayName = date.toLocaleDateString('en-US', { weekday: 'narrow' });
          const color = entry ? MOOD_COLORS[entry.moodId] : null;

          return (
            <div key={date.toISOString()} className="flex flex-col items-center gap-2">
              <span className="text-[10px] text-muted/60 uppercase">{dayName}</span>
              <div
                className={`
                  w-8 h-8 rounded-full flex items-center justify-center transition-all
                  ${color ? "" : "border border-dashed border-muted/20"}
                `}
                style={{ backgroundColor: color || "transparent" }}
              >
                {!color && (
                  <div className="w-1 h-1 bg-muted/20 rounded-full" />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};