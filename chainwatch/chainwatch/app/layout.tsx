import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ChainWatch — Multi-Chain Wallet Tracker',
  description: 'Track any wallet across Ethereum, Solana, Avalanche, BNB Chain, Base, Arbitrum, Optimism, and Polygon.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="glow-orb" style={{ width: 600, height: 600, background: '#6378ff', top: -200, right: -100 }} />
        <div className="glow-orb" style={{ width: 400, height: 400, background: '#a855f7', bottom: 100, left: -100 }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          {children}
        </div>
      </body>
    </html>
  );
}
