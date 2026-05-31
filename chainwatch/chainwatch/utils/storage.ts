import { SearchHistoryItem, FavoriteWallet } from '@/types';

const HISTORY_KEY = 'chainwatch_history';
const FAVORITES_KEY = 'chainwatch_favorites';
const MAX_HISTORY = 10;

export function getSearchHistory(): SearchHistoryItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(HISTORY_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function addToSearchHistory(address: string, networkId: string): void {
  if (typeof window === 'undefined') return;
  try {
    const history = getSearchHistory();
    const filtered = history.filter(
      (item) => !(item.address.toLowerCase() === address.toLowerCase() && item.networkId === networkId)
    );
    const newItem: SearchHistoryItem = { address, networkId, timestamp: Date.now() };
    const updated = [newItem, ...filtered].slice(0, MAX_HISTORY);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('chainwatch_storage_changed'));
  } catch {}
}

export function clearSearchHistory(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(HISTORY_KEY);
  window.dispatchEvent(new Event('chainwatch_storage_changed'));
}

export function getFavorites(): FavoriteWallet[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(FAVORITES_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function addFavorite(address: string, label: string, networkId: string): void {
  if (typeof window === 'undefined') return;
  try {
    const favorites = getFavorites();
    const exists = favorites.some(
      (f) => f.address.toLowerCase() === address.toLowerCase() && f.networkId === networkId
    );
    if (!exists) {
      const newFav: FavoriteWallet = { address, label, networkId, addedAt: Date.now() };
      localStorage.setItem(FAVORITES_KEY, JSON.stringify([...favorites, newFav]));
      window.dispatchEvent(new Event('chainwatch_storage_changed'));
    }
  } catch {}
}

export function removeFavorite(address: string, networkId: string): void {
  if (typeof window === 'undefined') return;
  try {
    const favorites = getFavorites();
    const updated = favorites.filter(
      (f) => !(f.address.toLowerCase() === address.toLowerCase() && f.networkId === networkId)
    );
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('chainwatch_storage_changed'));
  } catch {}
}

export function isFavorite(address: string, networkId: string): boolean {
  const favorites = getFavorites();
  return favorites.some(
    (f) => f.address.toLowerCase() === address.toLowerCase() && f.networkId === networkId
  );
}
