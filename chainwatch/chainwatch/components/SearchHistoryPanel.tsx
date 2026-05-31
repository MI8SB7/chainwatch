'use client';

import { useSearchHistory, useFavorites } from '@/hooks/useStorage';
import { shortenAddress } from '@/utils/format';
import { NETWORKS } from '@/lib/networks';

interface SearchHistoryPanelProps {
  onSelect: (address: string, networkId: string) => void;
}

export default function SearchHistoryPanel({ onSelect }: SearchHistoryPanelProps) {
  const { history, clearHistory } = useSearchHistory();
  const { favorites } = useFavorites();

  if (history.length === 0 && favorites.length === 0) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Favorites */}
      {favorites.length > 0 && (
        <div className="glass-card" style={{ padding: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#ffc800', marginBottom: 14, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            ★ Favorites
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {favorites.map((fav) => {
              const network = NETWORKS[fav.networkId];
              return (
                <button
                  key={`${fav.address}-${fav.networkId}`}
                  onClick={() => onSelect(fav.address, fav.networkId)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '10px 12px',
                    borderRadius: 10,
                    border: '1px solid rgba(99,120,255,0.1)',
                    background: 'rgba(99,120,255,0.04)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.2s',
                    width: '100%',
                  }}
                >
                  <div style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    background: network?.color || '#6378ff',
                    flexShrink: 0,
                  }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ color: '#e8ecff', fontSize: 13, fontWeight: 600 }}>{fav.label}</div>
                    <div style={{ color: '#4a5580', fontSize: 11, fontFamily: 'monospace' }}>
                      {shortenAddress(fav.address)}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* History */}
      {history.length > 0 && (
        <div className="glass-card" style={{ padding: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#8892b0', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              Recent Searches
            </div>
            <button
              onClick={clearHistory}
              style={{
                background: 'none',
                border: 'none',
                color: '#4a5580',
                fontSize: 11,
                cursor: 'pointer',
                padding: 0,
              }}
            >
              Clear
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {history.slice(0, 8).map((item) => {
              const network = NETWORKS[item.networkId];
              return (
                <button
                  key={`${item.address}-${item.networkId}-${item.timestamp}`}
                  onClick={() => onSelect(item.address, item.networkId)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '8px 12px',
                    borderRadius: 8,
                    border: 'none',
                    background: 'rgba(99,120,255,0.04)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    width: '100%',
                    transition: 'background 0.2s',
                  }}
                >
                  <div style={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    background: network?.color || '#6378ff',
                    opacity: 0.7,
                    flexShrink: 0,
                  }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ color: '#8892b0', fontSize: 12, fontFamily: 'monospace', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {shortenAddress(item.address, 8)}
                    </div>
                    <div style={{ color: '#4a5580', fontSize: 10 }}>{network?.name}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
