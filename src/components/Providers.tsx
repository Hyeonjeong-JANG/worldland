"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, createContext, useContext, ReactNode } from "react";
import { BrowserProvider, Signer } from "ethers";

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

        // Switch or ADD WorldLand network (Chain ID: 103 -> 0x67)
        try {
          await (window as any).ethereum.request({
            method: "wallet_switchEthereumChain",
            params: [{ chainId: "0x67" }],
          });
        } catch (switchError: any) {
          if (switchError.code === 4902) {
            await (window as any).ethereum.request({
              method: "wallet_addEthereumChain",
              params: [
                {
                  chainId: "0x67",
                  chainName: "WorldLand",
                  rpcUrls: ["https://103.rpc.thirdweb.com"],
                  nativeCurrency: { name: "Worldland", symbol: "WLC", decimals: 18 },
                  blockExplorerUrls: ["https://scan.worldland.foundation"],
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
