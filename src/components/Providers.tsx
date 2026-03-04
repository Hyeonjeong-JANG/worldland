"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, createContext, useContext, ReactNode } from "react";
import { BrowserProvider, Signer } from "ethers";

// TODO: Production Deployment - Change these back to WorldLand Testnet/Mainnet
const WORLDLAND_CHAIN_ID = 31337; 
const WORLDLAND_HEX_CHAIN_ID = `0x7A69`; // 31337 in hex
const WORLDLAND_RPC_URL = "http://127.0.0.1:8545"; // Local Anvil
const WORLDLAND_CHAIN_NAME = "Anvil Local Testnet (Sumteo)";
const WORLDLAND_NATIVE_CURRENCY = {
  name: "Local ETH",
  symbol: "ETH",
  decimals: 18,
};
const WORLDLAND_BLOCK_EXPLORER = "http://localhost:8545";

// WorldLand Testnet (Gwangju) Reference 
// const WORLDLAND_CHAIN_ID = 10395; 
// const WORLDLAND_HEX_CHAIN_ID = `0x289B`; // 10395 in hex
// const WORLDLAND_RPC_URL = "https://gwangju.worldland.foundation";
// const WORLDLAND_CHAIN_NAME = "WorldLand Testnet";
// const WORLDLAND_NATIVE_CURRENCY = { name: "TWLC", symbol: "TWLC", decimals: 18 };
// const WORLDLAND_BLOCK_EXPLORER = "https://testscan.worldland.foundation";

interface WalletContextState {
  address: string | null;
  connect: () => Promise<void>;
  disconnect: () => void;
  signer: Signer | null;
}

const WalletContext = createContext<WalletContextState>({
  address: null,
  connect: async () => {},
  disconnect: () => {},
  signer: null,
});

export const useWallet = () => useContext(WalletContext);

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  const [address, setAddress] = useState<string | null>(null);
  const [signer, setSigner] = useState<Signer | null>(null);

  const connect = async () => {
    if (typeof window !== "undefined" && (window as any).ethereum) {
      try {
        const provider = new BrowserProvider((window as any).ethereum);
        const [account] = await provider.send("eth_requestAccounts", []);
        setAddress(account);
        const _signer = await provider.getSigner();
        setSigner(_signer);

        // Switch or ADD WorldLand network
        try {
          await (window as any).ethereum.request({
            method: "wallet_switchEthereumChain",
            params: [{ chainId: WORLDLAND_HEX_CHAIN_ID }],
          });
        } catch (switchError: any) {
          if (switchError.code === 4902) {
            await (window as any).ethereum.request({
              method: "wallet_addEthereumChain",
              params: [
                {
                  chainId: WORLDLAND_HEX_CHAIN_ID,
                  chainName: WORLDLAND_CHAIN_NAME,
                  rpcUrls: [WORLDLAND_RPC_URL],
                  nativeCurrency: WORLDLAND_NATIVE_CURRENCY,
                  blockExplorerUrls: [WORLDLAND_BLOCK_EXPLORER],
                },
              ],
            });
          }
        }
      } catch (e) {
        console.error("Failed to connect wallet", e);
      }
    } else {
      alert("Please install MetaMask!");
    }
  };

  const disconnect = () => {
    setAddress(null);
    setSigner(null);
  };

  return (
    <WalletContext.Provider value={{ address, connect, disconnect, signer }}>
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    </WalletContext.Provider>
  );
}
