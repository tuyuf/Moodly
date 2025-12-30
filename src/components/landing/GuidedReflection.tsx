// FILE: src/components/landing/GuidedReflection.tsx
import { useState, useEffect } from "react";
import { useMoodStore } from "../../store/useMoodStore";

const MICRO_PROMPTS = [
    "What stayed with you today?",
    "Anything you want to let go of?",
    "One word for today?",
    "What do you need right now?",
    "What are you grateful for?",
];

export function GuidedReflection() {
    const { reflection, setReflection } = useMoodStore();
    const [prompt, setPrompt] = useState("");
    const [showPrompt, setShowPrompt] = useState(true);

    // Pick a random prompt on mount
    useEffect(() => {
        const randomPrompt = MICRO_PROMPTS[Math.floor(Math.random() * MICRO_PROMPTS.length)];
        setPrompt(randomPrompt);
    }, []);

    // Hide prompt when user starts typing
    useEffect(() => {
        if (reflection && reflection.length > 0) {
            setShowPrompt(false);
        } else {
            setShowPrompt(true);
        }
    }, [reflection]);

    return (
        <div className="relative animate-fade-in">
            <textarea
                value={reflection}
                onChange={(e) => setReflection(e.target.value)}
                placeholder={showPrompt ? prompt : ""}
                rows={4}
                className="glass-input w-full p-5 text-base leading-relaxed resize-none transition-all duration-300"
                style={{ minHeight: "120px" }}
            />
        </div>
    );
}
