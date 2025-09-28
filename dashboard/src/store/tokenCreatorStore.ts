import { create } from "zustand";

export interface Token {
  id: number;
  name: string;
  symbol: string;
  supply: number;
}

interface TokenCreatorState {
  tokens: Token[];
  addToken: (token: Omit<Token, "id">) => void;
}

export const useTokenCreatorStore = create<TokenCreatorState>((set, get) => ({
  tokens: [],
  addToken: (token) => {
    const id = get().tokens.length + 1;
    set((state) => ({ tokens: [...state.tokens, { id, ...token }] }));
  },
}));
