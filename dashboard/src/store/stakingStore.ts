import { create } from "zustand";

export interface Stake {
  id: number;
  amount: number;
  duration: number;
  start: string;
  status: "active" | "completed";
  rewards: number;
}

interface StakingState {
  stakes: Stake[];
  rewards: number;
  addStake: (stake: Omit<Stake, "id" | "rewards" | "status" | "start">) => void;
  completeStake: (id: number) => void;
}

export const useStakingStore = create<StakingState>((set, get) => ({
  stakes: [],
  rewards: 0,
  addStake: (stake) => {
    const id = get().stakes.length + 1;
    const start = new Date().toISOString();
    const newStake: Stake = {
      id,
      ...stake,
      start,
      status: "active",
      rewards: 0,
    };
    set((state) => ({ stakes: [...state.stakes, newStake] }));
  },
  completeStake: (id) => {
    set((state) => {
      const updated = state.stakes.map((s) => {
        if (s.id === id && s.status === "active") {
          return { ...s, status: "completed" as const, rewards: s.amount * 0.1 };
        }
        return s;
      });
      const totalRewards = updated.reduce((acc, s) => acc + (s.rewards || 0), 0);
      return { stakes: updated, rewards: totalRewards };
    });
  },
}));
