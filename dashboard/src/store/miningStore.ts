import { create } from "zustand";

export interface MiningState {
  isMining: boolean;
  hashrate: number; // GH/s
  mined: number; // AISEV
  toggleMining: () => void;
  simulateMining: () => void;
}

export const useMiningStore = create<MiningState>((set, get) => ({
  isMining: false,
  hashrate: 0,
  mined: 12000,
  toggleMining: () => {
    set((state) => ({
      isMining: !state.isMining,
      hashrate: !state.isMining ? 1.2 : 0,
    }));
  },
  simulateMining: () => {
    if (get().isMining) {
      set((state) => ({ mined: state.mined + Math.random() * 10 }));
    }
  },
}));
