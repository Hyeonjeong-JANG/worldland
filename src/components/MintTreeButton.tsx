"use client";

import { useState, useCallback } from "react";
import { useWallet } from "./Providers";
import { ethers } from "ethers";

type MintStatus =
  | "idle"
  | "recording_proof"
  | "success"
  | "error";

interface MintResult {
  txHash: string;
}

interface MintTreeButtonProps {
  bookTitle: string;
  readingMinutes: number;
  onMinted?: (result: MintResult) => void;
}

export function MintTreeButton({
  bookTitle,
  readingMinutes,
  onMinted,
}: MintTreeButtonProps) {
  const { address, signer } = useWallet();
  const [status, setStatus] = useState<MintStatus>("idle");
  const [result, setResult] = useState<MintResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleMint = useCallback(async () => {
    if (!address || !signer) {
      setError("Please connect your wallet first");
      setStatus("error");
      return;
    }

    try {
      setError(null);

      // Record Proof of Reading on-chain (Memo via transaction data)
      setStatus("recording_proof");
      
      const memo = `SUMTEO Proof of Reading: "${bookTitle}" for ${readingMinutes} mins`;
      const tx = await signer.sendTransaction({
        to: address, // send to self to record memo
        value: 0,
        data: ethers.hexlify(ethers.toUtf8Bytes(memo)),
      });

      const receipt = await tx.wait();
      
      const mintResult: MintResult = {
        txHash: receipt?.hash || tx.hash,
      };
      setResult(mintResult);
      setStatus("success");
      onMinted?.(mintResult);
    } catch (err: any) {
      console.error("Mint error:", err);
      // user rejected or network error handling
      if (err.code === "ACTION_REJECTED") {
        setError("Transaction rejected. Please try again.");
      } else {
        setError(err instanceof Error ? err.message : "Transaction failed");
      }
      setStatus("error");
    }
  }, [address, signer, bookTitle, readingMinutes, onMinted]);

  if (!address) {
    return (
      <div className="bg-gray-900/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-xl border border-gray-800 pointer-events-auto">
        <p className="text-gray-400 text-sm">
          Connect your wallet to mint your reading tree
        </p>
      </div>
    );
  }

  if (status === "success" && result) {
    return (
      <div className="bg-gray-900/80 backdrop-blur-sm rounded-2xl p-6 space-y-4 shadow-xl border border-emerald-900/30 pointer-events-auto">
        <div className="text-center">
          <div className="text-4xl mb-2">🌳</div>
          <h3 className="text-lg font-bold text-emerald-400">
            Tree Minted on WorldLand!
          </h3>
          <p className="text-gray-400 text-sm mt-1">
            Your reading proof is recorded on-chain
          </p>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between bg-gray-800/50 rounded-lg px-3 py-2 border border-gray-700/50">
            <span className="text-gray-400 shrink-0 mr-2">TX Hash</span>
            <a
              href={`https://scan.worldland.foundation/tx/${result.txHash}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-emerald-300 font-mono truncate"
            >
              {result.txHash.slice(0, 10)}...{result.txHash.slice(-8)}
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-900/80 backdrop-blur-sm rounded-2xl p-6 text-center space-y-4 shadow-xl border border-gray-800 pointer-events-auto">
      <div>
        <h3 className="font-semibold text-lg text-gray-200">Mint Your Reading Tree</h3>
        <p className="text-gray-400 text-sm mt-1">
          Record your proof of reading &amp; mint an NFT on WorldLand
        </p>
      </div>

      {status !== "idle" && status !== "error" && (
        <div className="flex items-center justify-center gap-2 text-sm text-emerald-400">
          <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          {status === "recording_proof" && "Recording Proof on WorldLand..."}
        </div>
      )}

      {error && (
        <p className="text-red-400 text-sm">{error}</p>
      )}

      <button
        onClick={handleMint}
        disabled={status !== "idle" && status !== "error"}
        className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 disabled:bg-gray-700 disabled:text-gray-500 rounded-xl font-semibold transition-colors text-white shadow-lg shadow-emerald-900/20"
      >
        {status === "idle" || status === "error"
          ? "Mint & Record On-chain"
          : "Processing..."}
      </button>

      <p className="text-gray-500 text-xs">
        Powered by WorldLand Network
      </p>
    </div>
  );
}
