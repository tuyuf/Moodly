import { create } from "zustand";

type MoodState = {
  selectedMoodId: string | null;
  selectedReasons: string[];
  reflection: string;
  selectMood: (id: string | null) => void;
  toggleReason: (id: string) => void;
  setReflection: (text: string) => void;
  reset: () => void;
};

export const useMoodStore = create<MoodState>((set) => ({
  selectedMoodId: null,
  selectedReasons: [],
  reflection: "",
  selectMood: (id) => set({ selectedMoodId: id }),
  toggleReason: (id) =>
    set((state) => ({
      selectedReasons: state.selectedReasons.includes(id)
        ? state.selectedReasons.filter((r) => r !== id)
        : [...state.selectedReasons, id],
    })),
  setReflection: (text) => set({ reflection: text }),
  reset: () => set({ selectedMoodId: null, selectedReasons: [], reflection: "" }),
}));
