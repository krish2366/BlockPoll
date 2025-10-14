import React from "react";
import { useBlockPoll } from "../context/BlockPollContext.jsx";

const Navbar = () => {
  const { connectWallet, currentAccount } = useBlockPoll();

  return (
    <nav className="relative flex items-center justify-between px-6 py-4 bg-slate-900 text-slate-50 shadow-2xl border-b border-violet-500/20">
      {/* Gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-r from-violet-500/25 via-transparent to-blue-500/25 pointer-events-none"></div>

      <div className="relative z-10 flex items-center justify-between w-full">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-blue-500 rounded-lg flex items-center justify-center shadow-lg shadow-violet-500/50">
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
            BlockPoll
          </h1>
        </div>

        {/* Wallet Connection */}
        {currentAccount ? (
          <div className="flex items-center space-x-2 bg-slate-800 border border-emerald-500/30 px-4 py-2 rounded-lg shadow-lg shadow-emerald-500/10">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-semibold text-slate-200">
              {currentAccount.slice(0, 6)}...{currentAccount.slice(-4)}
            </span>
          </div>
        ) : (
          <button
            onClick={connectWallet}
            className="relative px-6 py-2.5 bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 transition-all duration-300 rounded-lg font-semibold shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50 overflow-hidden group"
          >
            <span className="relative z-10">Connect Wallet</span>
            <div className="absolute inset-0 bg-gradient-to-r from-violet-400 to-blue-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
