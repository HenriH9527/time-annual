import { create } from "zustand";

const END_YEAR = 2026;

interface TimelineStore {
  activeYear: number;
  setActiveYear: (year: number) => void;
}

export const useTimelineStore = create<TimelineStore>((set) => ({
  activeYear: END_YEAR,
  setActiveYear: (year) => set({ activeYear: year }),
}));
