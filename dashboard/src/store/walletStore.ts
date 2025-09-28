import { create } from "zustand";

export type Transaction = {
  id: number;
  type: "Received" | "Sent";
  amount: string;
  time: string;
};

export interface WalletState {
  balance: number;
  address: string;
  transactions: Transaction[];
  send: (amount: number) => void;
  receive: (amount: number) => void;
  fetchTransactions: () => Promise<void>;
  getLastTransaction: () => Transaction | undefined;
}

const initialTransactions: Transaction[] = [
  { id: 1, type: "Received", amount: "0.01589", time: "3m ago" },
  { id: 2, type: "Sent", amount: "0.20002", time: "10m ago" },
  { id: 3, type: "Received", amount: "0.03356", time: "1h ago" },
  { id: 4, type: "Sent", amount: "0.8998", time: "2h ago" },
];

export const useWalletStore = create<WalletState>((set, get) => ({
  balance: 1254.05,
  address: "0x1234...abcd",
  transactions: initialTransactions,
  send: (amount) => {
    set((state) => ({
      balance: state.balance - amount,
      transactions: [
        {
          id: state.transactions.length + 1,
          type: "Sent",
          amount: amount.toFixed(5),
          time: "now",
        },
        ...state.transactions,
      ],
    }));
  },
  receive: (amount) => {
    set((state) => ({
      balance: state.balance + amount,
      transactions: [
        {
          id: state.transactions.length + 1,
          type: "Received",
          amount: amount.toFixed(5),
          time: "now",
        },
        ...state.transactions,
      ],
    }));
  },
  fetchTransactions: async () => {
    // Placeholder for API integration
    // await fetch('/api/transactions')
    // set({ transactions: await res.json() })
    // Use get in a real, meaningful way:
    const lastTx = get().getLastTransaction();
    if (lastTx) {
      // For demo, log the last transaction
      console.log('Last transaction:', lastTx);
    }
    return;
  },
  getLastTransaction: () => {
    const txs = get().transactions;
    return txs.length > 0 ? txs[0] : undefined;
  },
}));
