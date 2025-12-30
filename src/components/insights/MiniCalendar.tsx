// FILE: src/components/insights/MiniCalendar.tsx
import { useEntriesStore } from "../../store/useEntriesStore";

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

export function MiniCalendar() {
    const entries = useEntriesStore((s) => s.entries);

    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const today = now.getDate();

    const monthName = now.toLocaleDateString(undefined, { month: 'short' });
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);

    // Map entries by day
    const byDay: Record<number, string> = {};
    entries.forEach((e) => {
        const d = new Date(e.createdAt);
        if (d.getMonth() === month && d.getFullYear() === year) {
            byDay[d.getDate()] = e.moodId;
        }
    });

    const weekDays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

    return (
        <div className="glass-panel p-5">
            <p className="text-xs uppercase tracking-[0.15em] text-muted/50 mb-4">
                {monthName} {year}
            </p>

            {/* Week day headers */}
            <div className="grid grid-cols-7 gap-1 mb-2">
                {weekDays.map((d, i) => (
                    <div key={i} className="text-center text-[10px] text-muted/40">
                        {d}
                    </div>
                ))}
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-1">
                {/* Empty cells for days before first of month */}
                {Array.from({ length: firstDay }).map((_, i) => (
                    <div key={`empty-${i}`} className="w-full aspect-square" />
                ))}

                {/* Days */}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                    const day = i + 1;
                    const moodId = byDay[day];
                    const isToday = day === today;

                    return (
                        <div
                            key={day}
                            className={`
                w-full aspect-square rounded-full flex items-center justify-center text-[10px]
                ${isToday ? "ring-1 ring-ink/20" : ""}
              `}
                            style={{
                                backgroundColor: moodId ? MOOD_COLORS[moodId] : "transparent"
                            }}
                        >
                            {!moodId && (
                                <span className="text-muted/30">{day}</span>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
