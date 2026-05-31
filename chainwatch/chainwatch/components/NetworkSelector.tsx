'use client';

import { NETWORK_LIST } from '@/lib/networks';

interface NetworkSelectorProps {
  selected: string;
  onChange: (networkId: string) => void;
}

export default function NetworkSelector({ selected, onChange }: NetworkSelectorProps) {
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      {NETWORK_LIST.map((network) => (
        <button
          key={network.id}
          onClick={() => onChange(network.id)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '8px 16px',
            borderRadius: 10,
            border: selected === network.id
              ? `1px solid ${network.color}40`
              : '1px solid rgba(99,120,255,0.12)',
            background: selected === network.id
              ? `${network.color}15`
              : 'rgba(13,18,32,0.6)',
            color: selected === network.id ? network.color : '#8892b0',
            fontSize: 13,
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all 0.2s',
            letterSpacing: '0.02em',
          }}
        >
          <div style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: network.color,
            opacity: selected === network.id ? 1 : 0.4,
          }} />
          {network.name}
        </button>
      ))}
    </div>
  );
}
