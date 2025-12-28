import { create } from "zustand";

type MoodState = {
  selectedMoodId: string | null;
  reflection: string;
  selectMood: (id: string) => void;
  setReflection: (text: string) => void;
};

export const useMoodStore = create<MoodState>((set) => ({
  selectedMoodId: null,
  reflection: "",
  selectMood: (id) => set({ selectedMoodId: id }),
  setReflection: (text) => set({ reflection: text }),
}));
