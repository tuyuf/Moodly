// FILE: src/components/landing/ReasonTags.tsx
import { REASON_OPTIONS } from "../../types/entry";
import { useMoodStore } from "../../store/useMoodStore";

export function ReasonTags() {
    const { selectedReasons, toggleReason } = useMoodStore();

    return (
        <div className="animate-fade-in">
            <p className="section-heading mb-3">What's behind this feeling?</p>
            <div className="flex flex-wrap gap-2">
                {REASON_OPTIONS.map((reason) => {
                    const isSelected = selectedReasons.includes(reason.id);
                    return (
                        <button
                            key={reason.id}
                            onClick={() => toggleReason(reason.id)}
                            className={`tag-pill ${isSelected ? "selected" : ""}`}
                        >
                            <span>{reason.emoji}</span>
                            <span>{reason.label}</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
