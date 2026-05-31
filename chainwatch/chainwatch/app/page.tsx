'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import SearchBar from '@/components/SearchBar';
import NetworkSelector from '@/components/NetworkSelector';
import SearchHistoryPanel from '@/components/SearchHistoryPanel';
import WalletHeader from '@/components/dashboard/WalletHeader';
import TokenList from '@/components/dashboard/TokenList';
import TransactionList from '@/components/dashboard/TransactionList';
import DashboardSkeleton from '@/components/DashboardSkeleton';
import { useWallet } from '@/hooks/useWallet';
import { DEFAULT_NETWORK } from '@/lib/networks';
import { useSearchHistory, useFavorites } from '@/hooks/useStorage';

export default function Home() {
  const [selectedNetwork, setSelectedNetwork] = useState(DEFAULT_NETWORK);
  const { data, loading, error, fetchWallet, refresh } = useWallet();
  const { history } = useSearchHistory();
  const { favorites } = useFavorites();

  const hasSidebar = (history.length > 0 || favorites.length > 0) && (data || loading);

  const handleSearch = (address: string) => {
    fetchWallet(address, selectedNetwork);
  };

  const handleHistorySelect = (address: string, networkId: string) => {
    setSelectedNetwork(networkId);
    fetchWallet(address, networkId);
  };

  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />

      <main style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px 80px' }}>

        <Hero>
          <SearchBar onSearch={handleSearch} loading={loading} selectedNetwork={selectedNetwork} large />
        </Hero>

        {/* Network selector */}
        <div style={{
          maxWidth: 860,
          margin: '0 auto 40px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 12,
        }}>
          <div style={{ color: '#4a5580', fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 600 }}>
            Select Network
          </div>
          <NetworkSelector selected={selectedNetwork} onChange={setSelectedNetwork} />
        </div>

        {/* Layout with sidebar */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: hasSidebar ? '1fr 280px' : '1fr',
          gap: 24,
          alignItems: 'start',
          maxWidth: hasSidebar ? 1200 : 860,
          margin: '0 auto',
        }}>

          {/* Main content */}
          <div>
            {/* Error */}
            {error && (
              <div style={{
                padding: '20px 24px',
                borderRadius: 16,
                background: 'rgba(255,77,109,0.08)',
                border: '1px solid rgba(255,77,109,0.25)',
                color: '#ff4d6d',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                marginBottom: 24,
              }}>
                <span style={{ fontSize: 20 }}>⚠</span>
                <div>
                  <div style={{ fontWeight: 700, marginBottom: 2 }}>Error fetching wallet</div>
                  <div style={{ fontSize: 14, opacity: 0.8 }}>{error}</div>
                </div>
              </div>
            )}

            {loading && <DashboardSkeleton />}

            {data && !loading && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                <WalletHeader data={data} onRefresh={refresh} refreshing={loading} />

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.6fr)',
                  gap: 24,
                }}>
                  <TokenList
                    tokens={data.tokens}
                    networkSymbol={data.network.symbol}
                    nativeBalance={data.nativeBalanceFormatted}
                    nativeUsdValue={data.nativeUsdValue}
                  />
                  <TransactionList
                    transactions={data.transactions}
                    walletAddress={data.address}
                    explorerUrl={data.network.explorerUrl}
                  />
                </div>
              </div>
            )}

            {/* Empty state */}
            {!data && !loading && !error && (
              <div style={{ textAlign: 'center', padding: '40px 0', color: '#4a5580' }}>
                <div style={{
                  width: 80,
                  height: 80,
                  borderRadius: '50%',
                  background: 'rgba(99,120,255,0.08)',
                  border: '1px solid rgba(99,120,255,0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 32,
                  margin: '0 auto 20px',
                }}>
                  ⬡
                </div>
                <div style={{ fontSize: 16, color: '#8892b0', marginBottom: 8 }}>Enter a wallet address to get started</div>
                <div style={{ fontSize: 14, color: '#4a5580' }}>
                  Supports any EVM-compatible wallet address (0x...)
                </div>
              </div>
            )}
          </div>

          {/* Sidebar: history & favorites */}
          {hasSidebar && (
            <div style={{ position: 'sticky', top: 84 }}>
              <SearchHistoryPanel onSelect={handleHistorySelect} />
            </div>
          )}
        </div>

        {/* Footer / Built by */}
        <footer style={{
          marginTop: 80,
          paddingTop: 40,
          borderTop: '1px solid rgba(99,120,255,0.05)',
          display: 'flex',
          justifyContent: 'center',
        }}>
          <a
            href="https://x.com/prasath177"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 12,
              textDecoration: 'none',
              color: 'inherit',
              cursor: 'pointer',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
            className="hover-footer-link"
          >
            <span style={{ 
              fontSize: 14, 
              color: '#8892b0', 
              fontWeight: 500,
              letterSpacing: '0.02em',
              transition: 'color 0.3s ease'
            }}>
              Built by <span style={{ color: '#6378ff', fontWeight: 600 }}>kakarot.eth</span>
            </span>
            <div style={{
              position: 'relative',
              borderRadius: '50%',
              padding: 3,
              background: 'linear-gradient(135deg, rgba(99,120,255,0.3), rgba(168,85,247,0.3))',
              boxShadow: '0 4px 20px rgba(99, 120, 255, 0.15)',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            }} className="avatar-container">
              <img
                src="/avatar.png"
                alt="prasath177"
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: '50%',
                  objectFit: 'cover',
                  display: 'block',
                  border: '2px solid #080b14',
                }}
              />
            </div>
          </a>
        </footer>
      </main>
    </div>
  );
}
