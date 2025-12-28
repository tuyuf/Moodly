import { create } from 'zustand';
import { Entry } from '../types/entry';

interface EntriesState {
  entries: Entry[];
  addEntry: (entry: Entry) => void;
  getEntries: () => Entry[];
}

export const useEntriesStore = create<EntriesState>((set, get) => ({
  entries: [],
  
  addEntry: (entry) => set((state) => ({
    entries: [entry, ...state.entries]
  })),
  
  getEntries: () => get().entries
}));