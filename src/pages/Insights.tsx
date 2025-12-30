// FILE: src/pages/Insights.tsx
import { useEffect } from 'react';
import PageLayout from '../components/layout/PageLayout';
import { WeeklyMoodChart } from '../components/insights/WeeklyMoodChart';
import { MoodCount } from '../components/insights/MoodCount';
import { MiniCalendar } from '../components/insights/MiniCalendar';
import { WeeklyReport } from '../components/insights/WeeklyReport';
import { StreakCounter } from '../components/insights/StreakCounter';
import { TopReasons } from '../components/insights/TopReasons';
import { useInsightsStore } from '../store/useInsightsStore';
import { useMoodEntriesStore } from '../store/useMoodEntriesStore';
import { Link } from 'react-router-dom';

export default function Insights() {
    const { refreshAll, isLoading } = useInsightsStore();
    const { fetchEntries } = useMoodEntriesStore();

    // Fetch all data on mount
    useEffect(() => {
        refreshAll();
        fetchEntries();
    }, [refreshAll, fetchEntries]);

    return (
        <PageLayout>
            <div className="px-5 py-8 flex flex-col gap-5">
                <header className="mb-2">
                    <h1 className="font-serif-display text-2xl text-primary">Insights</h1>
                    <p className="text-sm text-secondary mt-1">Patterns in your emotional journey</p>
                </header>

                {/* Loading indicator */}
                {isLoading && (
                    <div className="text-center py-2">
                        <p className="text-sm text-muted">Refreshing insights...</p>
                    </div>
                )}

                {/* Streak Counter */}
                <StreakCounter />

                {/* Weekly Mood Chart */}
                <WeeklyMoodChart />

                {/* Mood Count & Mini Calendar side by side */}
                <div className="grid grid-cols-2 gap-4">
                    <MoodCount />
                    <MiniCalendar />
                </div>

                {/* Top Reasons */}
                <TopReasons />

                {/* Weekly Report */}
                <WeeklyReport />

                {/* Link to Calendar */}
                <Link
                    to="/calendar"
                    className="glass-panel p-4 flex items-center justify-between hover:bg-white/70 transition-colors"
                >
                    <div>
                        <p className="font-medium text-primary">Full Calendar</p>
                        <p className="text-sm text-secondary">View all your entries by date</p>
                    </div>
                    <span className="text-secondary">→</span>
                </Link>
            </div>
        </PageLayout>
    );
}
