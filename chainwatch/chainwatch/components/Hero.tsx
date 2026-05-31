'use client';

import { NETWORK_LIST } from '@/lib/networks';

interface HeroProps {
  children: React.ReactNode;
}

export default function Hero({ children }: HeroProps) {
  return (
    <section style={{
      padding: '80px 24px 60px',
      maxWidth: 860,
      margin: '0 auto',
      textAlign: 'center',
    }}>
      {/* Badge */}
      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        padding: '6px 16px',
        borderRadius: 20,
        background: 'rgba(99,120,255,0.1)',
        border: '1px solid rgba(99,120,255,0.25)',
        marginBottom: 32,
      }}>
        <span style={{ color: '#6378ff', fontSize: 13, fontWeight: 700 }}>⬡ Multi-Chain Wallet Analytics</span>
      </div>

      {/* Headline */}
      <h1 style={{
        fontSize: 'clamp(36px, 6vw, 64px)',
        fontWeight: 900,
        letterSpacing: '-0.03em',
        lineHeight: 1.05,
        margin: '0 0 20px',
        color: '#e8ecff',
      }}>
        Track Any{' '}
        <span className="gradient-text">EVM Wallet</span>
        <br />
        Across All Chains
      </h1>

      {/* Subheading */}
      <p style={{
        fontSize: 18,
        color: '#8892b0',
        maxWidth: 560,
        margin: '0 auto 40px',
        lineHeight: 1.6,
        fontWeight: 400,
      }}>
        Real-time portfolio tracking, token balances, and transaction history
        for any Ethereum-compatible wallet.
      </p>

      {/* Search */}
      <div style={{ maxWidth: 640, margin: '0 auto 48px' }}>
        {children}
      </div>

      {/* Supported networks */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        flexWrap: 'wrap',
      }}>
        <span style={{ color: '#4a5580', fontSize: 12, marginRight: 4 }}>Supported:</span>
        {NETWORK_LIST.map((network) => (
          <div
            key={network.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '4px 12px',
              borderRadius: 20,
              background: `${network.color}10`,
              border: `1px solid ${network.color}25`,
            }}
          >
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: network.color }} />
            <span style={{ color: network.color, fontSize: 12, fontWeight: 600 }}>{network.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
