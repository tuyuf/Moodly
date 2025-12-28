import { create } from 'zustand';

interface MoodState {
  selectedMoodId: string | null;
  reflectionText: string;
  setSelectedMoodId: (moodId: string | null) => void;
  setReflectionText: (text: string) => void;
}

export const useMoodStore = create<MoodState>((set) => ({
  selectedMoodId: null,
  reflectionText: '',
  
  setSelectedMoodId: (moodId) => set({ selectedMoodId: moodId }),
  
  setReflectionText: (text) => set({ reflectionText: text })
}));