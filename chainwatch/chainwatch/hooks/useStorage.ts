'use client';

import { useState, useEffect, useCallback } from 'react';
import { FavoriteWallet, SearchHistoryItem } from '@/types';
import {
  getFavorites,
  addFavorite,
  removeFavorite,
  isFavorite,
  getSearchHistory,
  clearSearchHistory,
} from '@/utils/storage';

export function useFavorites(address?: string, networkId?: string) {
  const [favorites, setFavorites] = useState<FavoriteWallet[]>([]);
  const [favorited, setFavorited] = useState(false);

  useEffect(() => {
    const handleStorageChange = () => {
      setFavorites(getFavorites());
      if (address && networkId) {
        setFavorited(isFavorite(address, networkId));
      }
    };

    handleStorageChange();

    if (typeof window !== 'undefined') {
      window.addEventListener('chainwatch_storage_changed', handleStorageChange);
      window.addEventListener('storage', handleStorageChange);
    }

    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('chainwatch_storage_changed', handleStorageChange);
        window.removeEventListener('storage', handleStorageChange);
      }
    };
  }, [address, networkId]);

  const toggleFavorite = useCallback(
    (label?: string) => {
      if (!address || !networkId) return;
      if (favorited) {
        removeFavorite(address, networkId);
        setFavorited(false);
      } else {
        addFavorite(address, label || address.slice(0, 8) + '...', networkId);
        setFavorited(true);
      }
      setFavorites(getFavorites());
    },
    [address, networkId, favorited]
  );

  return { favorites, favorited, toggleFavorite, refreshFavorites: () => setFavorites(getFavorites()) };
}

export function useSearchHistory() {
  const [history, setHistory] = useState<SearchHistoryItem[]>([]);

  useEffect(() => {
    const handleStorageChange = () => {
      setHistory(getSearchHistory());
    };

    handleStorageChange();

    if (typeof window !== 'undefined') {
      window.addEventListener('chainwatch_storage_changed', handleStorageChange);
      window.addEventListener('storage', handleStorageChange);
    }

    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('chainwatch_storage_changed', handleStorageChange);
        window.removeEventListener('storage', handleStorageChange);
      }
    };
  }, []);

  const clearHistory = useCallback(() => {
    clearSearchHistory();
    setHistory([]);
  }, []);

  const refreshHistory = useCallback(() => {
    setHistory(getSearchHistory());
  }, []);

  return { history, clearHistory, refreshHistory };
}

