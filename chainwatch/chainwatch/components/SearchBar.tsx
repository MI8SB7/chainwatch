'use client';

import { useState, KeyboardEvent } from 'react';
import { isValidAddress } from '@/utils/format';

interface SearchBarProps {
  onSearch: (address: string) => void;
  loading?: boolean;
  placeholder?: string;
  large?: boolean;
  selectedNetwork?: string;
}

export default function SearchBar({ onSearch, loading, placeholder, large, selectedNetwork }: SearchBarProps) {
  const [value, setValue] = useState('');
  const [error, setError] = useState('');

  const handleSearch = () => {
    const trimmed = value.trim();
    if (!trimmed) {
      setError('Please enter a wallet address');
      return;
    }
    if (!isValidAddress(trimmed, selectedNetwork)) {
      setError(selectedNetwork === 'solana' ? 'Invalid Solana address format' : 'Invalid EVM address format');
      return;
    }
    setError('');
    onSearch(trimmed);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSearch();
  };

  const handleChange = (v: string) => {
    setValue(v);
    if (error) setError('');
  };

  return (
    <div style={{ width: '100%' }}>
      <div style={{
        display: 'flex',
        gap: 10,
        background: 'rgba(13,18,32,0.9)',
        border: `1px solid ${error ? '#ff4d6d40' : 'rgba(99,120,255,0.2)'}`,
        borderRadius: large ? 16 : 12,
        padding: large ? '6px 6px 6px 20px' : '4px 4px 4px 14px',
        transition: 'border-color 0.2s',
        backdropFilter: 'blur(10px)',
      }}>
        <span style={{ color: '#4a5580', fontSize: large ? 22 : 16, display: 'flex', alignItems: 'center' }}>
          ⬡
        </span>
        <input
          type="text"
          value={value}
          onChange={(e) => handleChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder || '0x... wallet address'}
          style={{
            flex: 1,
            background: 'transparent',
            border: 'none',
            outline: 'none',
            color: '#e8ecff',
            fontSize: large ? 16 : 14,
            fontFamily: 'monospace',
            letterSpacing: '0.02em',
          }}
        />
        <button
          onClick={handleSearch}
          disabled={loading}
          style={{
            padding: large ? '12px 28px' : '8px 18px',
            borderRadius: large ? 12 : 10,
            background: loading ? 'rgba(99,120,255,0.3)' : 'linear-gradient(135deg, #6378ff, #00d4ff)',
            border: 'none',
            color: 'white',
            fontSize: large ? 15 : 13,
            fontWeight: 700,
            cursor: loading ? 'not-allowed' : 'pointer',
            whiteSpace: 'nowrap',
            transition: 'opacity 0.2s',
            letterSpacing: '0.03em',
          }}
        >
          {loading ? 'Scanning...' : 'Track Wallet'}
        </button>
      </div>
      {error && (
        <p style={{ color: '#ff4d6d', fontSize: 12, marginTop: 6, paddingLeft: 4 }}>
          ⚠ {error}
        </p>
      )}
    </div>
  );
}
