// FILE: src/pages/Calendar.tsx
import { useState } from 'react';
import PageLayout from '../components/layout/PageLayout';
import { useEntriesStore } from '../store/useEntriesStore';
import { DayDetailModal } from '../components/calendar/DayDetailModal';
import type { Entry } from '../types/entry';

const MOOD_COLORS: Record<string, string> = {
  heavy: "#D4C5D9",
  low: "#B8C9D9",
  neutral: "#E5D5C5",
  warm: "#C5DBC5",
  good: "#F5E5B5",
};

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

export default function Calendar() {
  const entries = useEntriesStore((s) => s.entries);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState<{ entries: Entry[]; date: Date } | null>(null);

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  const title = currentMonth.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
  const weekDays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  // Map ALL entries by day (array per day)
  const entriesByDay: Record<number, Entry[]> = {};
  entries.forEach((e) => {
    const d = new Date(e.createdAt);
    if (d.getMonth() === month && d.getFullYear() === year) {
      const day = d.getDate();
      if (!entriesByDay[day]) entriesByDay[day] = [];
      entriesByDay[day].push(e);
    }
  });

  // Sort entries within each day by creation time
  Object.values(entriesByDay).forEach((dayEntries) => {
    dayEntries.sort((a, b) => a.createdAt - b.createdAt);
  });

  const goToPrevMonth = () => {
    const prev = new Date(currentMonth);
    prev.setMonth(prev.getMonth() - 1);
    setCurrentMonth(prev);
  };

  const goToNextMonth = () => {
    const next = new Date(currentMonth);
    next.setMonth(next.getMonth() + 1);
    setCurrentMonth(next);
  };

  const today = new Date();
  const isToday = (day: number) =>
    day === today.getDate() && month === today.getMonth() && year === today.getFullYear();

  return (
    <PageLayout>
      <div className="px-5 py-8 flex flex-col gap-5">
        {/* Header with navigation */}
        <div className="flex items-center justify-between mb-2">
          <button onClick={goToPrevMonth} className="p-2 text-secondary hover:text-primary">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <h1 className="font-serif-display text-xl text-primary">{title}</h1>
          <button onClick={goToNextMonth} className="p-2 text-secondary hover:text-primary">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>

        {/* Calendar grid */}
        <div className="glass-panel p-5">
          {/* Week day headers */}
          <div className="grid grid-cols-7 gap-2 mb-3">
            {weekDays.map((d, i) => (
              <div key={i} className="text-center text-xs font-medium text-muted py-2">
                {d}
              </div>
            ))}
          </div>

          {/* Days grid */}
          <div className="grid grid-cols-7 gap-2">
            {/* Empty cells for days before first of month */}
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`empty-${i}`} className="aspect-square" />
            ))}

            {/* Days */}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const dayEntries = entriesByDay[day] || [];
              const hasEntries = dayEntries.length > 0;
              const dayIsToday = isToday(day);

              // Get primary mood color (first entry) for background
              const primaryColor = hasEntries ? MOOD_COLORS[dayEntries[0].moodId] : undefined;

              return (
                <button
                  key={day}
                  onClick={() => hasEntries && setSelectedDay({ entries: dayEntries, date: new Date(year, month, day) })}
                  disabled={!hasEntries}
                  className={`
                    aspect-square rounded-xl flex flex-col items-center justify-center text-sm font-medium
                    transition-all duration-200 relative
                    ${dayIsToday ? "ring-2 ring-primary/30" : ""}
                    ${hasEntries ? "hover:scale-105 cursor-pointer" : "cursor-default"}
                  `}
                  style={{
                    backgroundColor: primaryColor || "rgba(255,255,255,0.3)",
                    color: hasEntries ? "rgba(45,45,45,0.7)" : "rgba(138,138,138,0.8)"
                  }}
                >
                  {day}
                  {/* Show stacked dots if multiple entries */}
                  {dayEntries.length > 1 && (
                    <div className="absolute bottom-1 flex gap-0.5">
                      {dayEntries.slice(0, 4).map((entry, idx) => (
                        <div
                          key={idx}
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: MOOD_COLORS[entry.moodId] || "#E5D5C5" }}
                        />
                      ))}
                      {dayEntries.length > 4 && (
                        <span className="text-[8px] text-muted">+{dayEntries.length - 4}</span>
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Legend */}
        <div className="glass-panel p-4">
          <p className="section-heading mb-3">Mood Colors</p>
          <div className="flex flex-wrap gap-3">
            {Object.entries(MOOD_COLORS).map(([mood, color]) => (
              <div key={mood} className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: color }} />
                <span className="text-xs text-secondary capitalize">{mood}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Day Detail Modal */}
      {selectedDay && (
        <DayDetailModal
          entries={selectedDay.entries}
          date={selectedDay.date}
          onClose={() => setSelectedDay(null)}
        />
      )}
    </PageLayout>
  );
}

