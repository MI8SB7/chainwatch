'use client';

import { useState } from 'react';
import { WalletData } from '@/types';
import { formatUsd } from '@/utils/format';

import { copyToClipboard } from '@/utils/format';
import { useFavorites } from '@/hooks/useStorage';

interface WalletHeaderProps {
  data: WalletData;
  onRefresh: () => void;
  refreshing: boolean;
}

export default function WalletHeader({ data, onRefresh, refreshing }: WalletHeaderProps) {
  const [copied, setCopied] = useState(false);
  const { favorited, toggleFavorite } = useFavorites(data.address, data.network.id);

  const handleCopy = async () => {
    await copyToClipboard(data.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const explorerUrl = `${data.network.explorerUrl}/address/${data.address}`;

  const stats = [
    { label: 'Network', value: data.network.name, color: data.network.color },
    { label: 'Native Balance', value: `${data.nativeBalanceFormatted} ${data.network.symbol}` },
    { label: 'Native USD', value: formatUsd(data.nativeUsdValue) },
    { label: 'Total Portfolio', value: formatUsd(data.totalUsdValue) },
  ];

  return (
    <div className="glass-card animate-fade-in-up" style={{ padding: '32px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 20 }}>
        {/* Left: address info */}
        <div>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '4px 12px',
            borderRadius: 20,
            background: `${data.network.color}15`,
            border: `1px solid ${data.network.color}40`,
            marginBottom: 16,
          }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: data.network.color }} />
            <span style={{ color: data.network.color, fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              {data.network.name}
            </span>
          </div>

          <div style={{
            fontFamily: 'monospace',
            fontSize: 15,
            color: '#8892b0',
            letterSpacing: '0.04em',
            marginBottom: 8,
          }}>
            {data.address}
          </div>

          <div style={{ color: '#4a5580', fontSize: 12 }}>
            Last updated: {new Date(data.lastUpdated).toLocaleTimeString()}
          </div>
        </div>

        {/* Right: total value + actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-end' }}>
          <div>
            <div style={{ color: '#4a5580', fontSize: 12, marginBottom: 4, textAlign: 'right' }}>Total Portfolio Value</div>
            <div className="gradient-text" style={{ fontSize: 36, fontWeight: 800, letterSpacing: '-0.02em' }}>
              {formatUsd(data.totalUsdValue)}
            </div>
          </div>

          {/* Action buttons */}
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              onClick={handleCopy}
              title="Copy address"
              style={{
                padding: '8px 14px',
                borderRadius: 10,
                border: '1px solid rgba(99,120,255,0.2)',
                background: 'rgba(99,120,255,0.08)',
                color: copied ? '#10d98a' : '#8892b0',
                fontSize: 12,
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              {copied ? '✓ Copied' : '⎘ Copy'}
            </button>

            <a
              href={explorerUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: '8px 14px',
                borderRadius: 10,
                border: '1px solid rgba(99,120,255,0.2)',
                background: 'rgba(99,120,255,0.08)',
                color: '#8892b0',
                fontSize: 12,
                fontWeight: 600,
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                transition: 'all 0.2s',
              }}
            >
              ↗ Explorer
            </a>

            <button
              onClick={() => toggleFavorite()}
              title={favorited ? 'Remove from favorites' : 'Add to favorites'}
              style={{
                padding: '8px 14px',
                borderRadius: 10,
                border: `1px solid ${favorited ? 'rgba(255,200,0,0.3)' : 'rgba(99,120,255,0.2)'}`,
                background: favorited ? 'rgba(255,200,0,0.08)' : 'rgba(99,120,255,0.08)',
                color: favorited ? '#ffc800' : '#8892b0',
                fontSize: 13,
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              {favorited ? '★' : '☆'}
            </button>

            <button
              onClick={onRefresh}
              disabled={refreshing}
              title="Refresh data"
              style={{
                padding: '8px 14px',
                borderRadius: 10,
                border: '1px solid rgba(99,120,255,0.2)',
                background: 'rgba(99,120,255,0.08)',
                color: '#8892b0',
                fontSize: 12,
                fontWeight: 600,
                cursor: refreshing ? 'not-allowed' : 'pointer',
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <span style={{ display: 'inline-block', animation: refreshing ? 'spin 1s linear infinite' : 'none' }}>↻</span>
              {refreshing ? 'Loading' : 'Refresh'}
            </button>
          </div>
        </div>
      </div>

      {/* Stats grid */}
      <div style={{
        marginTop: 28,
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
        gap: 16,
      }}>
        {stats.map((stat) => (
          <div
            key={stat.label}
            style={{
              padding: '16px 20px',
              borderRadius: 12,
              background: 'rgba(99,120,255,0.04)',
              border: '1px solid rgba(99,120,255,0.08)',
            }}
          >
            <div style={{ color: '#4a5580', fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>
              {stat.label}
            </div>
            <div style={{ color: stat.color || '#e8ecff', fontWeight: 700, fontSize: 16, fontFamily: stat.label === 'Network' ? undefined : 'monospace' }}>
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
