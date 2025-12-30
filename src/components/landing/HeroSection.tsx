// src/components/landing/HeroSection.tsx
import React from "react";
import { useMoodStore } from "../../store/useMoodStore";

const INSIGHTS: Record<string, string> = {
  heavy: "Taking it slow today is okay.",
  low: "Quiet moments are for healing.",
  neutral: "Steady and balanced rhythm.",
  warm: "A gentle warmth in your day.",
  good: "Bright energy to carry forward.",
};

export const HeroSection: React.FC = () => {
  const selectedMoodId = useMoodStore((s) => s.selectedMoodId);
  const insight = selectedMoodId ? INSIGHTS[selectedMoodId] : "How do you feel about your current emotions?";

  return (
    <section className="px-6 pt-4 animate-in fade-in duration-700">
      <div className="flex flex-col gap-1">
        <p className="text-muted text-xs font-bold uppercase tracking-[0.2em] opacity-60">Daily reflection</p>
        <h1 className="text-4xl font-serif font-bold leading-tight text-ink mt-2">
          Hello, Max 
          <span className="inline-block w-9 h-9 rounded-full bg-gray-200 ml-3 align-middle overflow-hidden border-2 border-white shadow-sm">
            <img src="https://i.pravatar.cc/100?u=max" alt="avatar" className="w-full h-full object-cover" />
          </span>
        </h1>
        <p className="text-xl text-ink/70 font-medium leading-relaxed mt-2 transition-all duration-500">
          {insight}
        </p>
      </div>
    </section>
  );
};