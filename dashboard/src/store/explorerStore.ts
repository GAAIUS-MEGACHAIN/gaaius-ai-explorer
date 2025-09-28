import { create } from "zustand";

export interface Block {
  id: number;
  hash: string;
  time: string;
  txCount: number;
}

export interface Transaction {
  id: number;
  hash: string;
  from: string;
  to: string;
  amount: number;
  time: string;
}

interface ExplorerState {
  blocks: Block[];
  transactions: Transaction[];
  addBlock: (block: Omit<Block, "id">) => void;
  addTransaction: (tx: Omit<Transaction, "id">) => void;
}

export const useExplorerStore = create<ExplorerState>((set, get) => ({
  blocks: [],
  transactions: [],
  addBlock: (block) => {
    const id = get().blocks.length + 1;
    set((state) => ({ blocks: [...state.blocks, { id, ...block }] }));
  },
  addTransaction: (tx) => {
    const id = get().transactions.length + 1;
    set((state) => ({ transactions: [...state.transactions, { id, ...tx }] }));
  },
}));
