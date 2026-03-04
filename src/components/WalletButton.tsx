"use client";

import { useWallet } from "./Providers";

export function WalletButton() {
  const { address, connect, disconnect } = useWallet();

  return (
    <button
      onClick={address ? disconnect : connect}
      className="bg-emerald-500 hover:bg-emerald-600 rounded-lg text-sm font-semibold px-4 py-2 text-white transition-colors"
    >
      {address ? `${address.slice(0, 6)}...${address.slice(-4)}` : "Select Wallet"}
    </button>
  );
}
