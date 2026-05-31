'use client';

import { Transaction } from '@/types';
import { shortenAddress, formatTimeAgo } from '@/utils/format';

interface TransactionListProps {
  transactions: Transaction[];
  walletAddress: string;
  explorerUrl: string;
}

function TxRow({ tx, walletAddress, explorerUrl, index }: {
  tx: Transaction;
  walletAddress: string;
  explorerUrl: string;
  index: number;
}) {
  const isSend = tx.from && tx.from.toLowerCase() === walletAddress.toLowerCase();
  const type = tx.type === 'contract' ? 'contract' : (isSend ? 'send' : 'receive');

  const typeConfig = {
    send: { label: 'Sent', color: '#ff4d6d', bg: 'rgba(255,77,109,0.1)', border: 'rgba(255,77,109,0.2)', icon: '↑' },
    receive: { label: 'Received', color: '#10d98a', bg: 'rgba(16,217,138,0.1)', border: 'rgba(16,217,138,0.2)', icon: '↓' },
    contract: { label: 'Interact', color: '#6378ff', bg: 'rgba(99,120,255,0.1)', border: 'rgba(99,120,255,0.2)', icon: '⚙' },
  };

  const cfg = typeConfig[type];

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '12px 0',
        borderBottom: '1px solid rgba(99,120,255,0.06)',
        animation: `fadeInUp 0.4s ease ${index * 0.04}s both`,
      }}
    >
      {/* Type icon */}
      <div style={{
        width: 36,
        height: 36,
        borderRadius: 10,
        background: cfg.bg,
        border: `1px solid ${cfg.border}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 16,
        color: cfg.color,
        fontWeight: 700,
        flexShrink: 0,
      }}>
        {cfg.icon}
      </div>

      {/* Tx info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
          <span style={{ fontWeight: 700, fontSize: 13, color: cfg.color }}>{cfg.label}</span>
          <a
            href={`${explorerUrl}/tx/${tx.hash}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: 'monospace',
              fontSize: 12,
              color: '#4a5580',
              textDecoration: 'none',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              maxWidth: 120,
            }}
          >
            {shortenAddress(tx.hash, 6)}
          </a>
        </div>
        <div style={{ fontSize: 11, color: '#4a5580' }}>
          {type === 'contract' 
            ? 'Program Call' 
            : (isSend ? `To: ${shortenAddress(tx.to)}` : `From: ${shortenAddress(tx.from)}`)}
        </div>
      </div>

      {/* Amount + time */}
      <div style={{ textAlign: 'right', flexShrink: 0 }}>
        <div style={{
          fontWeight: 700,
          fontSize: 13,
          color: type === 'receive' ? '#10d98a' : (type === 'send' ? '#e8ecff' : '#6378ff'),
          fontFamily: 'monospace',
        }}>
          {type === 'receive' ? '+' : (type === 'send' ? '-' : '')}{tx.valueFormatted}
        </div>
        <div style={{ fontSize: 11, color: '#4a5580', marginTop: 2 }}>
          {tx.timestamp ? formatTimeAgo(tx.timestamp) : 'Unknown'}
        </div>
      </div>
    </div>
  );
}

export default function TransactionList({ transactions, walletAddress, explorerUrl }: TransactionListProps) {
  return (
    <div className="glass-card" style={{ padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, color: '#e8ecff', margin: 0 }}>
          Recent Transactions
        </h2>
        <span style={{
          padding: '3px 10px',
          borderRadius: 20,
          background: 'rgba(99,120,255,0.1)',
          color: '#6378ff',
          fontSize: 12,
          fontWeight: 700,
        }}>
          {transactions.length}
        </span>
      </div>

      {transactions.length > 0 ? (
        transactions.map((tx, i) => (
          <TxRow
            key={tx.hash}
            tx={tx}
            walletAddress={walletAddress}
            explorerUrl={explorerUrl}
            index={i}
          />
        ))
      ) : (
        <div style={{ textAlign: 'center', padding: '32px 0', color: '#4a5580' }}>
          <div style={{ fontSize: 32, marginBottom: 8 }}>◈</div>
          <div style={{ fontSize: 14 }}>No recent transactions found</div>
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
