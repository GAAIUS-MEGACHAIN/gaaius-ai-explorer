import { create } from "zustand";

export type Trade = {
  id: number;
  pair: string;
  type: "Buy" | "Sell";
  price: number;
  amount: number;
  time: string;
};

export interface TradingState {
  selectedPair: string;
  trades: Trade[];
  orderBook: { price: number; amount: number; type: "Buy" | "Sell" }[];
  setPair: (pair: string) => void;
  addTrade: (trade: Trade) => void;
  fetchOrderBook: () => Promise<void>;
}

const initialTrades: Trade[] = [
  { id: 1, pair: "AISEV/USDT", type: "Buy", price: 1.25, amount: 100, time: "2m ago" },
  { id: 2, pair: "AISEV/USDT", type: "Sell", price: 1.24, amount: 50, time: "5m ago" },
];

export const useTradingStore = create<TradingState>((set) => ({
  selectedPair: "AISEV/USDT",
  trades: initialTrades,
  orderBook: [
    { price: 1.26, amount: 200, type: "Sell" },
    { price: 1.25, amount: 150, type: "Buy" },
    { price: 1.24, amount: 100, type: "Buy" },
  ],
  setPair: (pair) => set({ selectedPair: pair }),
  addTrade: (trade) => set((state) => ({ trades: [trade, ...state.trades] })),
  fetchOrderBook: async () => {
    // Placeholder for API integration
    // await fetch('/api/orderbook')
    // set({ orderBook: await res.json() })
    return;
  },
}));
