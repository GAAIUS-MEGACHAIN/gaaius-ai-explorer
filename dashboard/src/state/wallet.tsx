import React, { createContext, useEffect, useState } from 'react';

type Tx = { id: string; type: 'sent'|'received'; amount: string; time: string };
export type WalletState = { balance: string; stakingRate: number; transactions: Tx[]; send: (a:string)=>void; receive:(a:string)=>void; stake:(p:number)=>void };

export const WalletCtx = createContext<WalletState | null>(null);

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [balance, setBalance] = useState<string>(() => localStorage.getItem('gaaius_balance') || '1254.05');
  const [stakingRate] = useState<number>(() => parseFloat(localStorage.getItem('gaaius_staking') || '19.57'));
  const [transactions, setTransactions] = useState<Tx[]>(() => {
    const raw = localStorage.getItem('gaaius_txs');
    if (raw) try { return JSON.parse(raw); } catch(e) {}
    return [
      { id: 't1', type: 'received', amount: '0.01589', time: '3m ago' },
      { id: 't2', type: 'sent', amount: '0.20002', time: '10m ago' },
    ];
  });

  useEffect(()=>{ localStorage.setItem('gaaius_balance', balance); }, [balance]);
  useEffect(()=>{ localStorage.setItem('gaaius_txs', JSON.stringify(transactions)); }, [transactions]);

  const send = (a:string)=>{ const x=parseFloat(a); if(Number.isNaN(x)||x<=0) throw new Error('Invalid'); if(x>parseFloat(balance)) throw new Error('Insufficient'); setBalance((b)=>((parseFloat(b)-x).toFixed(8))); setTransactions((p)=>[{id:Date.now().toString(), type:'sent' as const, amount:a, time:'now'}, ...p].slice(0,100)); };
  const receive = (a:string)=>{ const x=parseFloat(a); if(Number.isNaN(x)||x<=0) throw new Error('Invalid'); setBalance((b)=>((parseFloat(b)+x).toFixed(8))); setTransactions((p)=>[{id:Date.now().toString(), type:'received' as const, amount:a, time:'now'}, ...p].slice(0,100)); };
  const stake = (p:number)=>{ console.log('stake', p); };

  return <WalletCtx.Provider value={{ balance, stakingRate, transactions, send, receive, stake }}>{children}</WalletCtx.Provider>;
}
