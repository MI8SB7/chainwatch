'use client';

import { useState, useCallback } from 'react';
import { WalletData } from '@/types';
import { addToSearchHistory } from '@/utils/storage';

interface UseWalletReturn {
  data: WalletData | null;
  loading: boolean;
  error: string | null;
  fetchWallet: (address: string, networkId: string) => Promise<void>;
  refresh: () => void;
  clear: () => void;
}

export function useWallet(): UseWalletReturn {
  const [data, setData] = useState<WalletData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastParams, setLastParams] = useState<{ address: string; networkId: string } | null>(null);

  const fetchWallet = useCallback(async (address: string, networkId: string) => {
    setLoading(true);
    setError(null);
    setLastParams({ address, networkId });

    try {
      const res = await fetch(`/api/wallet?address=${encodeURIComponent(address)}&network=${networkId}`);
      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.error || 'Failed to fetch wallet data');
      }

      setData(json);
      addToSearchHistory(address, networkId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const refresh = useCallback(() => {
    if (lastParams) {
      fetchWallet(lastParams.address, lastParams.networkId);
    }
  }, [lastParams, fetchWallet]);

  const clear = useCallback(() => {
    setData(null);
    setError(null);
    setLastParams(null);
  }, []);

  return { data, loading, error, fetchWallet, refresh, clear };
}
