// FILE: src/pages/Calendar.tsx
import { useState, useEffect, useMemo } from 'react';
import PageLayout from '../components/layout/PageLayout';
import { useMoodEntriesStore } from '../store/useMoodEntriesStore';
import { useInsightsStore } from '../store/useInsightsStore';
import { DayDetailModal } from '../components/calendar/DayDetailModal';
import type { MoodEntry } from '../store/useMoodEntriesStore';

// Darker mood colors for better contrast
const MOOD_COLORS: Record<string, string> = {
  heavy: "#C4A5CC",   // Darker purple
  low: "#98B5C9",     // Darker blue
  neutral: "#D4C0A8", // Darker tan
  warm: "#A5CBA5",    // Darker green
  good: "#E5D090",    // Darker yellow
};

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

// Helper to format date as LOCAL YYYY-MM-DD
function formatLocalDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export default function Calendar() {
  const { entries, fetchEntries, deleteEntry } = useMoodEntriesStore();
  const { refreshAll } = useInsightsStore();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDateKey, setSelectedDateKey] = useState<string | null>(null);

  // Fetch entries on mount
  useEffect(() => {
    fetchEntries();
  }, [fetchEntries]);

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  const title = currentMonth.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
  const weekDays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  // Build LOCAL date map from entries (REQUIRED IMPLEMENTATION)
  const entriesByDate = useMemo(() => {
    const map: Record<string, MoodEntry[]> = {};

    entries.forEach(entry => {
      const dateKey = formatLocalDate(new Date(entry.createdAt));

      if (!map[dateKey]) {
        map[dateKey] = [];
      }

      map[dateKey].push(entry);
    });

    return map;
  }, [entries]);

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

  const handleDayClick = (dateKey: string, hasEntries: boolean) => {
    if (!hasEntries) return;
    setSelectedDateKey(dateKey);
  };

  const handleCloseModal = () => {
    setSelectedDateKey(null);
  };

  const handleDeleteEntry = async (id: number) => {
    const success = await deleteEntry(id);
    if (success) {
      await refreshAll();

      // Check if there are still entries for selected date
      if (selectedDateKey) {
        const remainingEntries = entriesByDate[selectedDateKey]?.filter(e => e.id !== id) || [];
        if (remainingEntries.length === 0) {
          setSelectedDateKey(null);
        }
      }
    }
  };

  // Get selected entries from local map (DO NOT refetch)
  const selectedEntries = selectedDateKey ? entriesByDate[selectedDateKey] ?? [] : [];
  const selectedDate = selectedDateKey ? new Date(selectedDateKey + 'T00:00:00') : null;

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
              // Build LOCAL date key for this day
              const dateKey = formatLocalDate(new Date(year, month, day));
              const dayEntries = entriesByDate[dateKey] || [];
              const hasEntries = dayEntries.length > 0;
              const dayIsToday = isToday(day);

              // Get primary mood color (first entry) for background
              const primaryColor = hasEntries ? MOOD_COLORS[dayEntries[0].moodId] : undefined;

              return (
                <button
                  key={day}
                  onClick={() => handleDayClick(dateKey, hasEntries)}
                  disabled={!hasEntries}
                  className={`
                    aspect-square rounded-xl flex flex-col items-center justify-center text-sm font-semibold
                    transition-all duration-200 relative shadow-sm
                    ${dayIsToday ? "ring-2 ring-primary ring-offset-1" : ""}
                    ${hasEntries ? "hover:scale-105 cursor-pointer shadow-md" : "cursor-default"}
                  `}
                  style={{
                    backgroundColor: primaryColor || "rgba(255,255,255,0.4)",
                    color: hasEntries ? "rgba(35,35,35,0.85)" : "rgba(120,120,120,0.7)"
                  }}
                >
                  <span className="relative z-10">{day}</span>
                  {/* Show stacked dots if multiple entries */}
                  {dayEntries.length > 1 && (
                    <div className="absolute bottom-1 flex gap-0.5 z-0">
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

      {/* Day Detail Modal - uses local data, NO refetch */}
      {selectedDateKey && selectedDate && selectedEntries.length > 0 && (
        <DayDetailModal
          entries={selectedEntries}
          date={selectedDate}
          onClose={handleCloseModal}
          onDelete={handleDeleteEntry}
        />
      )}
    </PageLayout>
  );
}
