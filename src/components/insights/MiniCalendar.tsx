// FILE: src/components/insights/MiniCalendar.tsx
import { useMoodEntriesStore } from "../../store/useMoodEntriesStore";
import { useNavigate } from "react-router-dom";

// Darker mood colors for better contrast
const MOOD_COLORS: Record<string, string> = {
    heavy: "#C4A5CC",
    low: "#98B5C9",
    neutral: "#D4C0A8",
    warm: "#A5CBA5",
    good: "#E5D090",
};

function getDaysInMonth(year: number, month: number) {
    return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
    return new Date(year, month, 1).getDay();
}

export function MiniCalendar() {
    const entries = useMoodEntriesStore((s) => s.entries);
    const navigate = useNavigate();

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

    // Navigate to full calendar page
    const handleCalendarClick = () => {
        navigate('/calendar');
    };

    return (
        <div
            className="glass-panel p-5 cursor-pointer hover:bg-white/40 transition-colors"
            onClick={handleCalendarClick}
        >
            <div className="flex items-center justify-between mb-4">
                <p className="text-xs uppercase tracking-[0.15em] text-muted/70 font-medium">
                    {monthName} {year}
                </p>
                <span className="text-xs text-primary/60">View Full →</span>
            </div>

            {/* Week day headers */}
            <div className="grid grid-cols-7 gap-1 mb-2">
                {weekDays.map((d, i) => (
                    <div key={i} className="text-center text-[10px] text-muted/60 font-medium">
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
                                ${isToday ? "ring-2 ring-primary/50 ring-offset-1" : ""}
                                ${moodId ? "shadow-sm" : ""}
                            `}
                            style={{
                                backgroundColor: moodId ? MOOD_COLORS[moodId] : "transparent"
                            }}
                        >
                            {!moodId && (
                                <span className={`${isToday ? "text-primary font-bold" : "text-muted/40"}`}>
                                    {day}
                                </span>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
