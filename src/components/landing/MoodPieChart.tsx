// FILE: src/components/landing/MoodPieChart.tsx
import { useMoodEntriesStore } from "../../store/useMoodEntriesStore";
import { useState } from "react";

const MOOD_COLORS: Record<string, string> = {
    heavy: "#D4C5D9",
    low: "#B8C9D9",
    neutral: "#E5D5C5",
    warm: "#C5DBC5",
    good: "#F5E5B5",
};

const MOOD_LABELS: Record<string, string> = {
    heavy: "Heavy",
    low: "Low",
    neutral: "Neutral",
    warm: "Warm",
    good: "Good",
};

interface PieSlice {
    moodId: string;
    count: number;
    percentage: number;
    startAngle: number;
    endAngle: number;
}

export function MoodPieChart() {
    const getEntriesThisWeek = useMoodEntriesStore((s) => s.getEntriesThisWeek);
    const [hoveredSlice, setHoveredSlice] = useState<string | null>(null);

    const weekEntries = getEntriesThisWeek();

    if (weekEntries.length === 0) {
        return null;
    }

    // Count moods
    const moodCounts: Record<string, number> = {};
    weekEntries.forEach((e) => {
        moodCounts[e.moodId] = (moodCounts[e.moodId] || 0) + 1;
    });

    const total = weekEntries.length;

    // Create pie slices
    const slices: PieSlice[] = [];
    let currentAngle = -90; // Start from top

    Object.entries(moodCounts)
        .sort((a, b) => b[1] - a[1])
        .forEach(([moodId, count]) => {
            const percentage = (count / total) * 100;
            const angleSpan = (percentage / 100) * 360;
            slices.push({
                moodId,
                count,
                percentage,
                startAngle: currentAngle,
                endAngle: currentAngle + angleSpan,
            });
            currentAngle += angleSpan;
        });

    // Convert polar to Cartesian coordinates
    const polarToCartesian = (centerX: number, centerY: number, radius: number, angleInDegrees: number) => {
        const angleInRadians = (angleInDegrees * Math.PI) / 180;
        return {
            x: centerX + radius * Math.cos(angleInRadians),
            y: centerY + radius * Math.sin(angleInRadians),
        };
    };

    // Create arc path for pie slice
    const describeArc = (x: number, y: number, radius: number, startAngle: number, endAngle: number) => {
        const start = polarToCartesian(x, y, radius, endAngle);
        const end = polarToCartesian(x, y, radius, startAngle);
        const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";

        return [
            "M", x, y,
            "L", start.x, start.y,
            "A", radius, radius, 0, largeArcFlag, 0, end.x, end.y,
            "Z"
        ].join(" ");
    };

    const size = 100;
    const center = size / 2;
    const radius = 38;

    return (
        <div className="glass-panel p-4 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <p className="text-xs uppercase tracking-[0.15em] text-muted/50 mb-4">
                This Week's Feelings
            </p>

            <div className="flex items-center gap-6">
                {/* Pie Chart */}
                <div className="relative w-24 h-24 flex-shrink-0">
                    <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full">
                        {slices.map((slice) => (
                            <path
                                key={slice.moodId}
                                d={describeArc(center, center, radius, slice.startAngle, slice.endAngle)}
                                fill={MOOD_COLORS[slice.moodId] || "#E5D5C5"}
                                stroke="rgba(255,255,255,0.8)"
                                strokeWidth="1"
                                className="transition-all duration-200"
                                style={{
                                    transform: hoveredSlice === slice.moodId ? "scale(1.05)" : "scale(1)",
                                    transformOrigin: "center",
                                    filter: hoveredSlice === slice.moodId ? "brightness(1.1)" : "none",
                                }}
                                onMouseEnter={() => setHoveredSlice(slice.moodId)}
                                onMouseLeave={() => setHoveredSlice(null)}
                            />
                        ))}
                        {/* Inner circle for donut effect */}
                        <circle
                            cx={center}
                            cy={center}
                            r={radius * 0.5}
                            fill="rgba(255,255,255,0.7)"
                        />
                    </svg>

                    {/* Center text */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-lg font-medium text-primary">{total}</span>
                    </div>
                </div>

                {/* Legend */}
                <div className="flex-1 space-y-2">
                    {slices.map((slice) => (
                        <div
                            key={slice.moodId}
                            className="flex items-center gap-2 text-sm"
                            onMouseEnter={() => setHoveredSlice(slice.moodId)}
                            onMouseLeave={() => setHoveredSlice(null)}
                        >
                            <div
                                className="w-3 h-3 rounded-full transition-transform"
                                style={{
                                    backgroundColor: MOOD_COLORS[slice.moodId],
                                    transform: hoveredSlice === slice.moodId ? "scale(1.3)" : "scale(1)",
                                }}
                            />
                            <span className="text-secondary flex-1">{MOOD_LABELS[slice.moodId]}</span>
                            <span className="text-muted">{Math.round(slice.percentage)}%</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
