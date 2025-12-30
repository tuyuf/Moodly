// FILE: src/components/landing/MoodIcon.tsx
import { Mood } from "../../types/mood";

// Mood visuals - sad on left, happy on right
// SVG: Y increases downward. For "M start-y Q cx cy end-y":
// - cy > start-y/end-y = curve bows DOWN = FROWN
// - cy < start-y/end-y = curve bows UP = SMILE
const MOOD_VISUALS: Record<string, { path: string; eyeY: number; color: string }> = {
  heavy: {
    path: "M9 15 Q16 8 23 15", // Deep frown - control point cy=8 < 15 = bows UP visually which is a FROWN
    eyeY: 11,
    color: "#D4C5D9",
  },
  low: {
    path: "M9 16 Q16 12 23 16", // Slight frown - cy=12 < 16
    eyeY: 12,
    color: "#B8C9D9",
  },
  neutral: {
    path: "M9 17 L23 17", // Straight line
    eyeY: 12,
    color: "#E5D5C5",
  },
  warm: {
    path: "M9 16 Q16 20 23 16", // Slight smile - cy=20 > 16 = bows DOWN visually which is a SMILE
    eyeY: 12,
    color: "#C5DBC5",
  },
  good: {
    path: "M9 14 Q16 24 23 14", // Big smile - cy=24 > 14 = big bow DOWN = BIG SMILE
    eyeY: 11,
    color: "#F5E5B5",
  },
};

export function MoodIcon({ mood, selected, onSelect, index = 0 }: {
  mood: Mood;
  selected: boolean;
  onSelect: () => void;
  index?: number;
}) {
  const visual = MOOD_VISUALS[mood.id] || MOOD_VISUALS.neutral;

  return (
    <button
      onClick={onSelect}
      className={`
        relative w-14 h-14 rounded-full flex items-center justify-center
        transition-all duration-300 ease-out animate-bounce-in
        ${selected
          ? "scale-115 shadow-lg ring-2 ring-white/50"
          : "opacity-60 hover:opacity-90 hover:scale-105 active:scale-95"
        }
      `}
      style={{
        backgroundColor: visual.color,
        animationDelay: `${index * 80}ms`,
        boxShadow: selected ? `0 8px 32px ${visual.color}` : undefined
      }}
      aria-label={mood.label}
    >
      {/* Face SVG with spring animation */}
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        className={`transition-transform duration-300 ${selected ? "scale-110" : ""}`}
      >
        {/* Left eye */}
        <circle
          cx="11"
          cy={visual.eyeY}
          r={selected ? 2.5 : 2}
          fill="rgba(45, 45, 45, 0.6)"
          className="transition-all duration-200"
        />
        {/* Right eye */}
        <circle
          cx="21"
          cy={visual.eyeY}
          r={selected ? 2.5 : 2}
          fill="rgba(45, 45, 45, 0.6)"
          className="transition-all duration-200"
        />
        {/* Blush for happy moods */}
        {(mood.id === "warm" || mood.id === "good") && selected && (
          <>
            <circle cx="7" cy="16" r="3" fill="rgba(255, 180, 180, 0.4)" />
            <circle cx="25" cy="16" r="3" fill="rgba(255, 180, 180, 0.4)" />
          </>
        )}
        {/* Expression curve */}
        <path
          d={visual.path}
          stroke="rgba(45, 45, 45, 0.6)"
          strokeWidth={selected ? 3 : 2.5}
          strokeLinecap="round"
          fill="none"
          className="transition-all duration-200"
        />
      </svg>

      {/* Selection ring pulse */}
      {selected && (
        <span className="absolute inset-0 rounded-full animate-ping-slow opacity-30"
          style={{ backgroundColor: visual.color }}
        />
      )}
    </button>
  );
}