// FILE: src/components/profile/QuickStats.tsx
import { useEntriesStore } from "../../store/useEntriesStore";

export function QuickStats() {
    const entries = useEntriesStore((s) => s.entries);
    const getStreak = useEntriesStore((s) => s.getStreak);

    const streak = getStreak();
    const totalEntries = entries.length;
    const daysJournaling = entries.length > 0
        ? Math.ceil((Date.now() - entries[0].createdAt) / (1000 * 60 * 60 * 24))
        : 0;

    return (
        <div className="glass-panel p-5">
            <p className="text-xs uppercase tracking-[0.15em] text-muted/50 mb-4">
                Your Journey
            </p>

            <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                    <p className="font-serif-display text-2xl text-primary">{streak}</p>
                    <p className="text-xs text-muted mt-1">Day streak</p>
                </div>
                <div className="text-center">
                    <p className="font-serif-display text-2xl text-primary">{totalEntries}</p>
                    <p className="text-xs text-muted mt-1">Check-ins</p>
                </div>
                <div className="text-center">
                    <p className="font-serif-display text-2xl text-primary">{daysJournaling}</p>
                    <p className="text-xs text-muted mt-1">Days</p>
                </div>
            </div>
        </div>
    );
}
