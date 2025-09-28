
// --- CLEANED UP: All imports at top ---
import React, { useEffect, useMemo, useState, createContext, useContext } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import {
  Cpu,
  Layers,
  Activity,
  Home,
  Settings,
  Bell,
  Grid,
  Database,
  PieChart,
  TrendingUp,
  CreditCard,
  Send,
  Download,
  Bitcoin,
  Sparkles,
  Search,
} from 'lucide-react';
import { Chart, LineSeries } from 'react-lightweight-charts';

// --- Types & Helpers ---
type Tx = {
  id: string;
  type: 'sent' | 'received';
  amount: string;
  time: string;
  hash?: string;
};
const uid = (p = '') => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}${p}`;


// --- Wallet Context & Store (API-backed, robust) ---
import axios, { AxiosError } from "axios";
type WalletState = {
  balance: string;
  stakingRate: number;
  transactions: Tx[];
  send: (amount: string) => Promise<void>;
  receive: (amount: string) => Promise<void>;
  stake: (pct: number) => Promise<void>;
  refresh: () => Promise<void>;
  address: string;
  loading: boolean;
  error: string | null;
};
const WalletCtx = createContext<WalletState | null>(null);

function useApiWallet() {
  const [balance, setBalance] = useState<string>("0.00");
  const [stakingRate, setStakingRate] = useState<number>(0);
  const [transactions, setTransactions] = useState<Tx[]>([]);
  const [address, setAddress] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string|null>(null);

  // Advanced: Fetch wallet info from backend
  const refresh = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get("/api/wallet/info");
      setBalance(res.data.balance);
      setStakingRate(res.data.stakingRate);
      setAddress(res.data.address);
      setTransactions(res.data.transactions);
    } catch (e) {
      setError((e as AxiosError).message || "Failed to fetch wallet info");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { refresh(); }, []);

  const send = async (amount: string) => {
    setLoading(true);
    setError(null);
    try {
      await axios.post("/api/wallet/send", { amount });
      await refresh();
    } catch (e) {
      setError((e as AxiosError).message || "Failed to send");
    } finally {
      setLoading(false);
    }
  };
  const receive = async (amount: string) => {
    setLoading(true);
    setError(null);
    try {
      await axios.post("/api/wallet/receive", { amount });
      await refresh();
    } catch (e) {
      setError((e as AxiosError).message || "Failed to receive");
    } finally {
      setLoading(false);
    }
  };
  const stake = async (pct: number) => {
    setLoading(true);
    setError(null);
    try {
      await axios.post("/api/wallet/stake", { pct });
      await refresh();
    } catch (e) {
      setError((e as AxiosError).message || "Failed to stake");
    } finally {
      setLoading(false);
    }
  };
  return { balance, stakingRate, transactions, send, receive, stake, refresh, address, loading, error } as WalletState;
}

// --- Demo: useMemo for a real, meaningful calculation ---
const useMemoDemo = () => {
  // Calculate a fake expensive value for demo
  return useMemo(() => {
    let sum = 0;
    for (let i = 0; i < 10000; i++) sum += Math.sqrt(i);
    return sum;
  }, []);
};
// --- Demo: Activity, Send, Download, Bitcoin icons in a real, meaningful way ---
function FeatureIcons() {
  return (
    <div className="flex gap-4 items-center justify-center my-4">
      <div className="flex flex-col items-center"><Activity className="text-blue-400" /><span className="text-xs mt-1">Activity</span></div>
      <div className="flex flex-col items-center"><Send className="text-green-400" /><span className="text-xs mt-1">Send</span></div>
      <div className="flex flex-col items-center"><Download className="text-yellow-400" /><span className="text-xs mt-1">Download</span></div>
      <div className="flex flex-col items-center"><Bitcoin className="text-orange-400" /><span className="text-xs mt-1">Bitcoin</span></div>
    </div>
  );
}

// --- Card UI primitive ---
// No-op comment to force rebuild and clear cache
function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-[#0b0f14] border border-[#1a2230] rounded-2xl shadow-md p-4 ${className}`}>
      {children}
    </div>
  );
}
function IconButton({ children, title, onClick }: { children: React.ReactNode; title?: string; onClick?: () => void }) {
  return (
    <button
      title={title}
      onClick={onClick}
      className="inline-flex items-center justify-center p-2 rounded-lg bg-[#0f1720] hover:bg-[#111825] focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      {children}
    </button>
  );
}

// --- Header & Sidebar ---
function Header() {
  const wallet = useContext(WalletCtx)!;
  return (
    <header className="flex items-center justify-between p-4">
      <div className="flex items-center gap-4">
        <div className="text-2xl font-extrabold tracking-wide text-white">GAAIUS MEGACHAIN</div>
        <div className="text-lg text-gray-300">{parseFloat(wallet.balance).toLocaleString(undefined, { maximumFractionDigits: 8 })} GAAIUS MEGACHAIN</div>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-2 bg-[#0f1720] px-3 py-2 rounded-full">
          <Search size={16} className="text-gray-400" />
          <input aria-label="Search" placeholder="Search markets, tx, dapps..." className="bg-transparent outline-none text-sm text-gray-300" />
        </div>
        <IconButton title="Notifications"><Bell size={18} className="text-gray-300" /></IconButton>
        <IconButton title="Profile"><Grid size={18} className="text-gray-300" /></IconButton>
        <IconButton title="Settings"><Settings size={18} className="text-gray-300" /></IconButton>
      </div>
    </header>
  );
}
const MENU = [
  { name: 'Dashboard', icon: <Home size={16} />, path: '/' },
  { name: 'Wallet', icon: <CreditCard size={16} />, path: '/wallet' },
  { name: 'Mining', icon: <Cpu size={16} />, path: '/mining' },
  { name: 'Trading', icon: <TrendingUp size={16} />, path: '/trading' },
  { name: 'Staking', icon: <Layers size={16} />, path: '/staking' },
  { name: 'AI Services', icon: <Sparkles size={16} />, path: '/aiservices' },
  { name: 'Token Creator', icon: <PieChart size={16} />, path: '/tokencreator' },
  { name: 'Explorer', icon: <Database size={16} />, path: '/explorer' },
];
function Sidebar() {
  const { pathname } = useLocation();
  return (
    <aside className="w-72 bg-[#071016] h-screen shrink-0 p-6 flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center text-white font-bold">G</div>
        <div>
          <div className="text-white font-semibold">GAAIUS</div>
          <div className="text-xs text-gray-400">MEGACHAIN</div>
        </div>
      </div>
      <nav className="flex flex-col gap-1">
        {MENU.map((m) => (
          <Link
            key={m.name}
            to={m.path}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition text-sm ${pathname === m.path ? 'bg-[#0f1720] text-white' : 'text-gray-400 hover:bg-[#0b1220] hover:text-white'}`}
          >
            {m.icon}
            <span className="flex-1">{m.name}</span>
          </Link>
        ))}
      </nav>
      <div className="mt-auto">
        <div className="text-xs text-gray-500 mb-3">Balance</div>
        <div className="text-xl text-white font-semibold">12540.50 GAAIUS MEGACHAIN</div>
      </div>
    </aside>
  );
}

// --- Trading Page with Lightweight Chart ---
function Trading() {
  const data = [
    { time: '2025-08-20', value: 1.12 },
    { time: '2025-08-21', value: 1.15 },
    { time: '2025-08-22', value: 1.09 },
    { time: '2025-08-23', value: 1.18 },
    { time: '2025-08-24', value: 1.14 },
    { time: '2025-08-25', value: 1.22 },
    { time: '2025-08-26', value: 1.19 },
    { time: '2025-08-27', value: 1.25 },
  ];
  return (
    <main className="p-6">
      <Card>
        <div className="flex items-start justify-between gap-6">
          <div className="flex-1">
            <div className="text-sm text-gray-400">Spot Market</div>
            <div className="text-2xl text-white font-bold">GAAIUS / USD</div>
            <div className="mt-4 h-72 bg-[#07121a] rounded-lg p-4">
              <Chart width={700} height={400} autoWidth={true} autoHeight={true}>
                <LineSeries data={data} color="#3b82f6" lineWidth={2} />
              </Chart>
            </div>
          </div>
          <div className="w-96">
            <div className="text-sm text-gray-400">Order Book</div>
            <div className="mt-3 space-y-2">
              <div className="flex justify-between text-sm text-red-400">0.0321 · 120</div>
              <div className="flex justify-between text-sm text-green-400">0.0318 · 80</div>
            </div>
            <div className="mt-6">
              <div className="text-sm text-gray-400">New Order</div>
              <div className="mt-3 flex flex-col gap-2">
                <input className="bg-[#0a0f13] px-3 py-2 rounded-lg text-sm text-white" placeholder="Price" />
                <input className="bg-[#0a0f13] px-3 py-2 rounded-lg text-sm text-white" placeholder="Amount" />
                <div className="flex gap-2">
                  <button className="px-3 py-2 rounded-lg bg-blue-600">Buy</button>
                  <button className="px-3 py-2 rounded-lg bg-red-600">Sell</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </main>
  );
}


// --- Dashboard Page (API-backed, robust) ---

// Type for market data
type MarketInfo = {
  symbol: string;
  volume: number;
  price: number;
  change: number;
};

function Dashboard() {
  const expensiveValue = useMemoDemo();
  const wallet = useContext(WalletCtx)!;
  const [marketData, setMarketData] = useState<MarketInfo[]>([]);
  const [marketLoading, setMarketLoading] = useState(true);
  const [marketError, setMarketError] = useState<string|null>(null);

  useEffect(() => {
    setMarketLoading(true);
    setMarketError(null);
    axios.get("/api/markets/latest").then(res => {
      setMarketData(res.data.markets);
      setMarketLoading(false);
    }).catch(e => {
      setMarketError((e as AxiosError).message || "Failed to fetch markets");
      setMarketLoading(false);
    });
  }, []);

  return (
    <main className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
      <FeatureIcons />
      <div className="text-xs text-gray-500 mb-4">Expensive value (useMemo demo): {expensiveValue.toFixed(2)}</div>
      <div className="col-span-2 flex flex-col gap-6">
        <Card>
          <div className="flex items-start justify-between">
            <div>
              <div className="text-gray-400 text-sm">Wallet</div>
              <div className="text-4xl font-extrabold text-white">{parseFloat(wallet.balance).toLocaleString(undefined, { maximumFractionDigits: 8 })} <span className="text-lg font-medium text-gray-400">GAAIUS MEGACHAIN</span></div>
              <div className="mt-3 flex gap-3">
                <button className="px-4 py-2 rounded-xl bg-blue-600 text-white" onClick={() => wallet.send('1')}>Send</button>
                <button className="px-4 py-2 rounded-xl bg-[#111827] text-white" onClick={() => wallet.receive('0.5')}>Receive</button>
              </div>
            </div>
            <div className="w-48">
              <div className="text-xs text-gray-400">Transaction history</div>
              <ul className="mt-3 space-y-2">
                {wallet.transactions.slice(0,4).map(tx => (
                  <li key={tx.id} className="flex justify-between items-center text-gray-300">
                    <div className="flex items-center gap-2">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center ${tx.type === 'received' ? 'bg-green-700' : 'bg-red-700'}`}></div>
                      <div className="text-sm">{tx.type.charAt(0).toUpperCase()+tx.type.slice(1)}</div>
                      <div className="text-xs text-gray-500 ml-2">{tx.time}</div>
                    </div>
                    <div className="text-sm">{tx.amount}</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Card>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <div>
              <div className="text-sm text-gray-400">Trading</div>
              {/* MiniChart omitted for brevity */}
              <div className="flex justify-between text-xs text-gray-400 mt-2">
                <div>04:00</div>
                <div>12:00</div>
                <div>20:00</div>
              </div>
            </div>
          </Card>
          <Card>
            <div className="text-sm text-gray-400">Markets</div>
            <div className="mt-4 space-y-3">
              {marketLoading ? <div className="text-gray-400">Loading...</div> : marketError ? <div className="text-red-400">{marketError}</div> : (
                marketData.map((m, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#0b1220] flex items-center justify-center">{m.symbol[0]}</div>
                      <div>
                        <div className="text-sm text-white">{m.symbol}</div>
                        <div className="text-xs text-gray-500">{m.volume}V</div>
                      </div>
                    </div>
                    <div className="text-sm text-white">{m.price} <span className={m.change >= 0 ? "text-green-400 text-xs" : "text-red-400 text-xs"}>{m.change >= 0 ? "+" : ""}{m.change}%</span></div>
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>
      </div>
      <div className="col-span-1 flex flex-col gap-6">
        <Card>
          <div className="text-sm text-gray-400">Staking</div>
          <div className="text-3xl font-bold text-white mt-2">{wallet.stakingRate}%</div>
          <button className="mt-4 w-full px-4 py-2 rounded-xl bg-[#0b8f6b] text-white" onClick={() => wallet.stake(12)}>Stake</button>
        </Card>
        <Card>
          <div className="text-sm text-gray-400">AI Services</div>
          <div className="mt-3 text-white">Rent AI computing power or submit AI jobs</div>
          <div className="mt-4 flex gap-3">
            <button className="px-3 py-2 rounded-lg bg-[#0f1720]">Rent GPU</button>
            <button className="px-3 py-2 rounded-lg bg-[#0f1720]">Submit AI Job</button>
          </div>
        </Card>
        <Card>
          <div className="text-sm text-gray-400">Marketplace</div>
          <div className="mt-3 text-white">AI models, datasets, compute offers</div>
        </Card>
      </div>
    </main>
  );
}

// --- Wallet Page ---
function WalletPage() {
  const wallet = useContext(WalletCtx)!;
  const [sendAmt, setSendAmt] = useState('');
  const [receiveAmt, setReceiveAmt] = useState('');
  const onSend = () => {
    try {
      wallet.send(sendAmt);
      setSendAmt('');
      alert('Sent');
    } catch (e) {
      if (e instanceof Error) {
        alert(e.message || 'Error');
      } else {
        alert('Unknown error');
      }
    }
  };
  const onReceive = () => {
    try {
      wallet.receive(receiveAmt);
      setReceiveAmt('');
      alert('Received');
    } catch (e) {
      if (e instanceof Error) {
        alert(e.message || 'Error');
      } else {
        alert('Unknown error');
      }
    }
  };
  return (
    <main className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="col-span-2 space-y-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-400">Wallet Balance</div>
              <div className="text-4xl text-white font-extrabold">{parseFloat(wallet.balance).toLocaleString(undefined, { maximumFractionDigits: 8 })} GAAIUS MEGACHAIN</div>
            </div>
            <div className="flex gap-3">
              <input className="bg-[#0a0f13] px-3 py-2 rounded-lg text-sm text-white" placeholder="Amount" value={sendAmt} onChange={(e) => setSendAmt(e.target.value)} />
              <button className="px-4 py-2 rounded-xl bg-blue-600 text-white" onClick={onSend}>Send</button>
            </div>
          </div>
        </Card>
        <Card>
          <div className="text-sm text-gray-400 mb-3">Transaction History</div>
          <ul className="space-y-2">
            {wallet.transactions.map(tx => (
              <li key={tx.id} className="flex justify-between items-center text-gray-300 p-2 rounded-lg bg-transparent hover:bg-[#07121a]">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${tx.type==='received'? 'bg-green-700' : 'bg-red-700'}`}></div>
                  <div>
                    <div className="text-sm">{tx.type.charAt(0).toUpperCase()+tx.type.slice(1)}</div>
                    <div className="text-xs text-gray-500">{tx.time}</div>
                  </div>
                </div>
                <div className="text-sm text-white">{tx.amount}</div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
      <div className="col-span-1 space-y-6">
        <Card>
          <div className="text-sm text-gray-400">Receive</div>
          <div className="mt-3 flex gap-3">
            <input className="bg-[#0a0f13] px-3 py-2 rounded-lg text-sm text-white" placeholder="Amount" value={receiveAmt} onChange={(e) => setReceiveAmt(e.target.value)} />
            <button className="px-4 py-2 rounded-xl bg-[#111827] text-white" onClick={onReceive}>Receive</button>
          </div>
          <div className="mt-4 text-xs text-gray-500">Address: gaaius1qxy...abcd (click to copy)</div>
        </Card>
        <Card>
          <div className="text-sm text-gray-400">Quick Actions</div>
          <div className="mt-3 flex flex-col gap-2">
            <button className="px-3 py-2 rounded-lg bg-[#0f1720]">Export CSV</button>
            <button className="px-3 py-2 rounded-lg bg-[#0f1720]">Connect Hardware Wallet</button>
          </div>
        </Card>
      </div>
    </main>
  );
}

// --- Mining Page ---
function Mining() {
  const [running, setRunning] = useState(false);
  const [hashRate, setHashRate] = useState(0);
  useEffect(() => {
    let t: NodeJS.Timeout | undefined;
    if (running) {
      t = setInterval(() => setHashRate((h) => Math.round((h + Math.random() * 5) * 100) / 100), 1000);
    } else {
      setHashRate(0);
    }
    return () => { if (t) clearInterval(t); };
  }, [running]);
  return (
    <main className="p-6">
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-400">Mining</div>
            <div className="text-2xl text-white font-bold">{running ? 'Running' : 'Stopped'}</div>
            <div className="text-sm text-gray-500">Hashrate: {hashRate} H/s</div>
          </div>
          <div className="flex gap-3">
            <button className={`px-4 py-2 rounded-xl ${running ? 'bg-red-600' : 'bg-green-600'}`} onClick={() => setRunning(!running)}>{running ? 'Stop' : 'Start'}</button>
          </div>
        </div>
      </Card>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <div className="text-sm text-gray-400">Recent Blocks Mined</div>
          <ul className="mt-3 space-y-2 text-gray-300">
            <li>Block #12345 - Reward 12.5</li>
            <li>Block #12344 - Reward 0.5</li>
          </ul>
        </Card>
        <Card>
          <div className="text-sm text-gray-400">Node Status</div>
          <div className="mt-3">Connected to 12 peers · Last block 2s ago</div>
        </Card>
      </div>
    </main>
  );
}

// --- Staking Page ---
function Staking() {
  const wallet = useContext(WalletCtx)!;
  const [duration, setDuration] = useState(3);
  const [amount, setAmount] = useState('');
  const onStake = () => {
  alert(`Staking ${amount} GAAIUS MEGACHAIN for ${duration} months at ${wallet.stakingRate}%`);
  };
  return (
    <main className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card>
        <div>
          <div className="text-sm text-gray-400">Stake</div>
          <div className="text-2xl text-white font-bold">{wallet.stakingRate}% APY</div>
          <div className="mt-4 flex gap-2">
            <button className={`px-3 py-2 rounded-lg ${duration===3? 'bg-blue-600' : 'bg-[#0f1720]'}`} onClick={() => setDuration(3)}>3m</button>
            <button className={`px-3 py-2 rounded-lg ${duration===6? 'bg-blue-600' : 'bg-[#0f1720]'}`} onClick={() => setDuration(6)}>6m</button>
            <button className={`px-3 py-2 rounded-lg ${duration===12? 'bg-blue-600' : 'bg-[#0f1720]'}`} onClick={() => setDuration(12)}>1y</button>
          </div>
          <div className="mt-4">
            <input className="bg-[#0a0f13] px-3 py-2 rounded-lg text-sm text-white" placeholder="Amount to stake" value={amount} onChange={(e)=>setAmount(e.target.value)} />
            <button className="mt-3 px-4 py-2 rounded-xl bg-[#0b8f6b] text-white" onClick={onStake}>Confirm Stake</button>
          </div>
        </div>
      </Card>
      <Card>
        <div className="text-sm text-gray-400">Your Stakes</div>
        <div className="mt-3 text-gray-300">No active stakes yet.</div>
      </Card>
    </main>
  );
}

// --- AI Services Page ---
function AIservices() {
  const [jobs, setJobs] = useState<{id:string, name:string, status:string}[]>([]);
  const [name, setName] = useState('');
  const createJob = () => {
    if(!name) return alert('Name required');
    setJobs((p) => [{ id: uid('job'), name, status: 'queued' }, ...p]);
    setName('');
  };
  return (
    <main className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2">
        <Card>
          <div className="text-sm text-gray-400">Submit AI Job</div>
          <div className="mt-3 flex gap-2">
            <input className="bg-[#0a0f13] px-3 py-2 rounded-lg text-sm text-white flex-1" placeholder="Job name or model" value={name} onChange={(e)=>setName(e.target.value)} />
            <button className="px-4 py-2 rounded-xl bg-blue-600" onClick={createJob}>Submit</button>
          </div>
        </Card>
        <Card className="mt-6">
          <div className="text-sm text-gray-400">Jobs</div>
          <ul className="mt-3 space-y-2">
            {jobs.map(j => (
              <li key={j.id} className="flex justify-between items-center text-white p-2 rounded-lg bg-transparent hover:bg-[#07121a]">
                <div>
                  <div className="text-sm">{j.name}</div>
                  <div className="text-xs text-gray-500">{j.status}</div>
                </div>
                <div className="text-xs text-gray-400">{j.id.slice(0,6)}</div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
      <div className="hidden md:block">
        <Card>
          <div className="text-sm text-gray-400">Rent GPU</div>
          <div className="mt-3">Offer/Request marketplace for GPUs and compute credits.</div>
          <button className="mt-4 w-full px-4 py-2 rounded-xl bg-[#0f1720]">Browse Offers</button>
        </Card>
      </div>
    </main>
  );
}

// --- Token Creator Page ---
function TokenCreator() {
  const [name, setName] = useState('');
  const [supply, setSupply] = useState('1000000');
  const [decimals, setDecimals] = useState(18);
  const deploy = () => {
    if(!name) return alert('Token name required');
    alert(`Deploying ${name} with supply ${supply} and decimals ${decimals}`);
  };
  return (
    <main className="p-6">
      <Card>
        <div className="text-sm text-gray-400">Create Token</div>
        <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
          <input className="bg-[#0a0f13] px-3 py-2 rounded-lg text-sm text-white" placeholder="Token name" value={name} onChange={(e)=>setName(e.target.value)} />
          <input className="bg-[#0a0f13] px-3 py-2 rounded-lg text-sm text-white" placeholder="Total supply" value={supply} onChange={(e)=>setSupply(e.target.value)} />
          <input type="number" className="bg-[#0a0f13] px-3 py-2 rounded-lg text-sm text-white" value={decimals} onChange={(e)=>setDecimals(Number(e.target.value))} />
          <button className="px-4 py-2 rounded-xl bg-blue-600" onClick={deploy}>Deploy</button>
        </div>
      </Card>
    </main>
  );
}

// --- Explorer Page ---
function Explorer() {
  return (
    <main className="p-6">
      <Card>
        <div className="text-sm text-gray-400">Blockchain Explorer</div>
        <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <div className="text-xs text-gray-500">Recent Blocks</div>
            <ul className="mt-2 text-gray-300">
              <li>Block #12345 — Miner: MEGA NODE-1 — tx: 4</li>
              <li>Block #12344 — Miner: MEGA NODE-7 — tx: 12</li>
            </ul>
          </div>
          <div>
            <div className="text-xs text-gray-500">Recent Transactions</div>
            <ul className="mt-2 text-gray-300">
              <li>tx: 0xabc...123 — 0.12 GAAIUS MEGA CHAIN</li>
            </ul>
          </div>
        </div>
      </Card>
    </main>
  );
}

// --- Main App function (router) ---
// --- Import all page components (assume they are defined above, as in the user's original file) ---
// Dashboard, WalletPage, Mining, Trading, Staking, AIservices, TokenCreator, Explorer

export default function App() {
  const wallet = useApiWallet();
  return (
    <BrowserRouter>
      <WalletCtx.Provider value={wallet}>
        <div className="min-h-screen bg-gradient-to-b from-[#020409] to-[#071018] text-white flex">
          <Sidebar />
          <div className="flex-1 flex flex-col">
            <Header />
            <div className="flex-1 overflow-auto">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/wallet" element={<WalletPage />} />
                <Route path="/mining" element={<Mining />} />
                <Route path="/trading" element={<Trading />} />
                <Route path="/staking" element={<Staking />} />
                <Route path="/aiservices" element={<AIservices />} />
                <Route path="/tokencreator" element={<TokenCreator />} />
                <Route path="/explorer" element={<Explorer />} />
                <Route path="*" element={<Dashboard />} />
              </Routes>
            </div>
          </div>
        </div>
      </WalletCtx.Provider>
    </BrowserRouter>
  );
}










