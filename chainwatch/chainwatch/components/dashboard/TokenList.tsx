'use client';

import { TokenBalance } from '@/types';
import { formatUsd } from '@/utils/format';

interface TokenListProps {
  tokens: TokenBalance[];
  networkSymbol: string;
  nativeBalance: string;
  nativeUsdValue: number;
}

function TokenRow({ token, index }: { token: TokenBalance; index: number }) {
  const initials = token.symbol.slice(0, 2).toUpperCase();

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '12px 0',
        borderBottom: '1px solid rgba(99,120,255,0.06)',
        animation: `fadeInUp 0.4s ease ${index * 0.05}s both`,
      }}
    >
      {/* Token icon */}
      {token.logo ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={token.logo}
          alt={token.symbol}
          width={36}
          height={36}
          style={{ borderRadius: '50%', objectFit: 'contain' }}
          onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
        />
      ) : (
        <div style={{
          width: 36,
          height: 36,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, rgba(99,120,255,0.3), rgba(168,85,247,0.3))',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 12,
          fontWeight: 800,
          color: '#6378ff',
          letterSpacing: '-0.02em',
          flexShrink: 0,
        }}>
          {initials}
        </div>
      )}

      {/* Token info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 700, fontSize: 14, color: '#e8ecff', letterSpacing: '0.01em' }}>
          {token.symbol}
        </div>
        <div style={{ fontSize: 12, color: '#4a5580', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {token.name}
        </div>
      </div>

      {/* Balance */}
      <div style={{ textAlign: 'right' }}>
        <div style={{ fontWeight: 600, fontSize: 14, color: '#e8ecff', fontFamily: 'monospace' }}>
          {token.balanceFormatted}
        </div>
        {token.usdValue !== undefined && token.usdValue > 0 && (
          <div style={{ fontSize: 12, color: '#4a5580' }}>
            {formatUsd(token.usdValue)}
          </div>
        )}
      </div>
    </div>
  );
}

export default function TokenList({ tokens, networkSymbol, nativeBalance, nativeUsdValue }: TokenListProps) {
  return (
    <div className="glass-card" style={{ padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, color: '#e8ecff', margin: 0 }}>
          Token Holdings
        </h2>
        <span style={{
          padding: '3px 10px',
          borderRadius: 20,
          background: 'rgba(99,120,255,0.1)',
          color: '#6378ff',
          fontSize: 12,
          fontWeight: 700,
        }}>
          {tokens.length + 1} assets
        </span>
      </div>

      {/* Native token always first */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '12px 0',
        borderBottom: '1px solid rgba(99,120,255,0.06)',
      }}>
        <div style={{
          width: 36,
          height: 36,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #6378ff, #00d4ff)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 14,
          fontWeight: 800,
          color: 'white',
          flexShrink: 0,
        }}>
          {networkSymbol.slice(0,1)}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: 14, color: '#e8ecff' }}>{networkSymbol}</div>
          <div style={{ fontSize: 12, color: '#4a5580' }}>Native Token</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontWeight: 600, fontSize: 14, color: '#e8ecff', fontFamily: 'monospace' }}>
            {nativeBalance}
          </div>
          <div style={{ fontSize: 12, color: '#4a5580' }}>{formatUsd(nativeUsdValue)}</div>
        </div>
      </div>

      {/* ERC20 tokens */}
      {tokens.length > 0 ? (
        tokens.map((token, i) => <TokenRow key={token.contractAddress} token={token} index={i} />)
      ) : (
        <div style={{ textAlign: 'center', padding: '32px 0', color: '#4a5580' }}>
          <div style={{ fontSize: 32, marginBottom: 8 }}>◎</div>
          <div style={{ fontSize: 14 }}>No ERC-20 tokens found</div>
        </div>
      )}

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
