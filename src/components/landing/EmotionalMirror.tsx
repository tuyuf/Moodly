// FILE: src/components/landing/EmotionalMirror.tsx
import { useMoodStore } from "../../store/useMoodStore";

const MOOD_DATA: Record<string, { text: string; emoji: string; color: string }> = {
    heavy: { text: "Today feels quiet and heavy.", emoji: "🌧️", color: "#D4C5D9" },
    low: { text: "Today feels tender and slow.", emoji: "🌫️", color: "#B8C9D9" },
    neutral: { text: "Today feels steady and familiar.", emoji: "☁️", color: "#E5D5C5" },
    warm: { text: "Today feels gentle and open.", emoji: "🌤️", color: "#C5DBC5" },
    good: { text: "Today feels light and bright.", emoji: "☀️", color: "#F5E5B5" },
};

export function EmotionalMirror() {
    const selectedMoodId = useMoodStore((s) => s.selectedMoodId);

    if (!selectedMoodId) return null;

    const data = MOOD_DATA[selectedMoodId] || MOOD_DATA.neutral;

    return (
        <div
            className="rounded-2xl p-5 text-center transition-all duration-500"
            style={{ backgroundColor: `${data.color}40` }}
        >
            <span className="text-3xl mb-3 block animate-bounce-in">{data.emoji}</span>
            <p className="font-serif-display text-lg italic text-primary/80 leading-relaxed">
                "{data.text}"
            </p>
        </div>
    );
}
