import React from "react";

export default function Header() {
  return (
    <header className="w-full bg-black/80 backdrop-blur-md border-b border-gray-800 flex items-center justify-between px-8 py-4 sticky top-0 z-50">
      <div className="text-2xl font-extrabold text-cyan-400 tracking-tight">GAAIUS</div>
      <div className="flex gap-4">
        <button className="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold px-4 py-2 rounded-xl transition-colors">Login</button>
        <button className="bg-white text-cyan-500 font-semibold px-4 py-2 rounded-xl border border-cyan-400 hover:bg-cyan-50 transition-colors">Sign Up</button>
      </div>
    </header>
  );
}
