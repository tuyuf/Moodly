// FILE: src/components/landing/QuickSummary.tsx
import { useMoodEntriesStore } from "../../store/useMoodEntriesStore";
import { Link } from "react-router-dom";

const MOOD_COLORS: Record<string, string> = {
    heavy: "#D4C5D9",
    low: "#B8C9D9",
    neutral: "#E5D5C5",
    warm: "#C5DBC5",
    good: "#F5E5B5",
};

// Generate gentle emotional phrases
function getEmotionalSummary(dominantMood: string, entryCount: number): string {
    if (entryCount === 1) {
        return `You checked in once this week`;
    }

    // Contextual phrases based on dominant mood
    const phrases: Record<string, string[]> = {
        heavy: [
            "Some heavier days this week",
            "You've been navigating some weight",
        ],
        low: [
            "A quieter week for you",
            "Some low moments this week",
        ],
        neutral: [
            "A balanced week overall",
            "Things have felt steady",
        ],
        warm: [
            "Some warmth in your week",
            "Gentle moments this week",
        ],
        good: [
            "A bright week for you",
            "Good feelings flowing",
        ],
    };

    const options = phrases[dominantMood] || phrases.neutral;
    return options[Math.floor(Math.random() * options.length)];
}

export function QuickSummary() {
    const getEntriesThisWeek = useMoodEntriesStore((s) => s.getEntriesThisWeek);

    const weekEntries = getEntriesThisWeek();

    if (weekEntries.length === 0) {
        return null; // Don't show anything if no entries
    }

    // Count moods for diversity display
    const moodCounts: Record<string, number> = {};
    weekEntries.forEach((e) => {
        moodCounts[e.moodId] = (moodCounts[e.moodId] || 0) + 1;
    });

    // Find dominant mood
    const sortedMoods = Object.entries(moodCounts).sort((a, b) => b[1] - a[1]);
    const dominantMood = sortedMoods[0][0];

    // Get all unique moods for diversity dots
    const uniqueMoods = Object.keys(moodCounts);

    return (
        <Link to="/insights" className="block animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="glass-panel p-4 hover:bg-white/70 transition-all duration-300 group">
                <div className="flex items-start gap-4">
                    {/* Mood diversity indicator */}
                    <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center animate-float relative"
                        style={{ backgroundColor: MOOD_COLORS[dominantMood] }}
                    >
                        {/* Stacked mood dots */}
                        <div className="flex flex-wrap gap-1 justify-center">
                            {uniqueMoods.map((moodId) => (
                                <div
                                    key={moodId}
                                    className="w-2.5 h-2.5 rounded-full"
                                    style={{ backgroundColor: MOOD_COLORS[moodId] }}
                                />
                            ))}
                        </div>
                    </div>

                    <div className="flex-1">
                        {/* Emotional summary text */}
                        <p className="font-medium text-primary leading-snug">
                            {getEmotionalSummary(dominantMood, weekEntries.length)}
                        </p>
                        <p className="text-sm text-muted mt-1">
                            {weekEntries.length} {weekEntries.length === 1 ? "check-in" : "check-ins"} this week
                        </p>
                    </div>

                    {/* Arrow indicator */}
                    <div className="text-muted group-hover:translate-x-1 transition-transform self-center">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                </div>
            </div>
        </Link>
    );
}
