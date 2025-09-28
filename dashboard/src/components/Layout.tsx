"use client";
import React, { ReactNode, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const mainNav = [
  { name: 'Overview', href: '/' },
  { name: 'DeFi & Trading', href: '/defi' },
  { name: 'AI Services', href: '/ai' },
  { name: 'Wallet', href: '/wallet' },
  { name: 'Explorer', href: '/explorer' },
  { name: 'Monitoring', href: '/monitoring' },
  { name: 'Governance', href: '/governance' },
  { name: 'Security', href: '/security' },
];
const advancedNav = [
  { name: 'Nodes', href: '/nodes' },
  { name: 'Jobs', href: '/jobs' },
  { name: 'Consensus', href: '/consensus' },
  { name: 'Settings', href: '/settings' },
  { name: 'Admin', href: '/admin' },
  { name: 'Website', href: '/website' },
];

const Layout = ({ children }: { children: ReactNode }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const pathname = usePathname();

  React.useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className={`min-h-screen flex bg-gray-100 dark:bg-gray-900 transition-colors duration-300`}>
      {/* Sidebar */}
      <aside className={`z-30 w-60 bg-gradient-to-b from-blue-950/90 via-blue-900/80 to-gray-900/90 shadow-xl flex flex-col h-screen fixed md:static transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="flex items-center justify-between px-6 py-5 border-b border-blue-800">
          <span className="text-2xl font-extrabold text-blue-400 tracking-tight font-mono">AISEV</span>
          <button className="md:hidden" onClick={() => setSidebarOpen(false)}>
            <svg className="w-6 h-6 text-blue-200" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {mainNav.map((item) => (
            <Link key={item.href} href={item.href} legacyBehavior>
              <a className={`block px-4 py-2.5 rounded-lg text-base font-semibold tracking-wide transition-all duration-200 ${pathname === item.href ? 'bg-gradient-to-r from-blue-700 to-blue-500 text-white shadow' : 'text-blue-200 hover:bg-blue-800 hover:text-white'}`}>{item.name}</a>
            </Link>
          ))}
          <button
            className="w-full flex items-center justify-between px-4 py-2.5 mt-2 rounded-lg text-base font-semibold text-blue-300 hover:text-white hover:bg-blue-800 transition"
            onClick={() => setShowAdvanced((v) => !v)}
            aria-expanded={showAdvanced}
            aria-controls="advanced-nav"
          >
            <span>Advanced</span>
            <svg className={`w-4 h-4 ml-2 transition-transform ${showAdvanced ? 'rotate-90' : ''}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
          </button>
          <div id="advanced-nav" className={`overflow-hidden transition-all duration-300 ${showAdvanced ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
            {advancedNav.map((item) => (
              <Link key={item.href} href={item.href} legacyBehavior>
                <a className={`block px-6 py-2 rounded text-base font-medium tracking-wide transition-all duration-200 ${pathname === item.href ? 'bg-gradient-to-r from-blue-700 to-blue-500 text-white shadow' : 'text-blue-300 hover:bg-blue-800 hover:text-white'}`}>{item.name}</a>
              </Link>
            ))}
          </div>
        </nav>
        <div className="px-6 py-5 border-t border-blue-800 flex items-center justify-between">
          <button
            className="flex items-center space-x-2 text-blue-300 hover:text-blue-400 opacity-80 hover:opacity-100 text-sm"
            onClick={() => setDarkMode((d) => !d)}
            aria-label="Toggle dark mode"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m8.66-8.66l-.71.71M4.05 19.07l-.71.71M21 12h-1M4 12H3m16.95 7.07l-.71-.71M6.34 6.34l-.71-.71" />
            </svg>
            <span className="font-mono">{darkMode ? 'Light' : 'Dark'} Mode</span>
          </button>
        </div>
      </aside>
      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen ml-0 md:ml-60 transition-all duration-300">
        {/* Topbar */}
        <header className="flex items-center justify-between px-6 py-3 bg-white/90 dark:bg-gray-800/90 shadow sticky top-0 z-20">
          <button className="md:hidden" onClick={() => setSidebarOpen(true)}>
            <svg className="w-6 h-6 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
          <div className="flex-1 flex justify-end items-center space-x-4">
            {/* Profile/Wallet/Notifications can go here */}
            <button className="relative group opacity-70 hover:opacity-100">
              <svg className="w-6 h-6 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5">3</span>
              <div className="hidden group-hover:block absolute right-0 mt-2 w-64 bg-white dark:bg-gray-800 shadow-lg rounded-lg p-4 z-50">
                <p className="text-gray-700 dark:text-gray-200">You have 3 new notifications.</p>
              </div>
            </button>
            <button className="flex items-center space-x-2 px-3 py-1.5 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition text-sm">Connect Wallet</button>
          </div>
        </header>
        <main className="flex-1 p-5 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
