# ⬡ ChainWatch

**Multi-Chain EVM Wallet Tracker** — A professional crypto analytics dashboard built with Next.js 15, TypeScript, Tailwind CSS, and Ethers.js.

![ChainWatch](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind](https://img.shields.io/badge/Tailwind-4-38bdf8?style=flat-square&logo=tailwindcss)
![Ethers](https://img.shields.io/badge/Ethers.js-6-purple?style=flat-square)

## ✨ Features

- 🔍 **Wallet Search** — Track any EVM wallet by address
- 💰 **Portfolio Overview** — Native balance + USD value in real-time
- 🪙 **Token Holdings** — ERC-20 tokens with logos and balances
- 📜 **Transaction History** — Recent sends and receives
- 🌐 **Multi-Chain** — Ethereum, Base, Arbitrum, Optimism, Polygon
- ⭐ **Favorites** — Save wallets for quick access
- 🕐 **Search History** — Auto-saved recent lookups
- 📋 **Copy Address** — One-click clipboard copy
- 🔗 **Block Explorer** — Direct link to Etherscan/equivalent
- 🔄 **Refresh** — Re-fetch live data on demand
- 🌙 **Dark Theme** — Glassmorphism UI with animated background

## 🚀 Quick Start

### 1. Clone the repository

```bash
git clone https://github.com/yourname/chainwatch.git
cd chainwatch
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your [Alchemy API key](https://alchemy.com):

```env
ALCHEMY_API_KEY=your_alchemy_api_key_here
```

### 4. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Project Structure

```
chainwatch/
├── app/
│   ├── api/
│   │   └── wallet/
│   │       └── route.ts        # Wallet data API endpoint
│   ├── globals.css             # Global styles & design tokens
│   ├── layout.tsx              # Root layout with metadata
│   └── page.tsx                # Main application page
├── components/
│   ├── dashboard/
│   │   ├── WalletHeader.tsx    # Address, balance, actions
│   │   ├── TokenList.tsx       # Token holdings grid
│   │   └── TransactionList.tsx # Recent transaction feed
│   ├── DashboardSkeleton.tsx   # Loading skeleton UI
│   ├── Hero.tsx                # Landing hero section
│   ├── Navbar.tsx              # Top navigation bar
│   ├── NetworkSelector.tsx     # Chain switcher buttons
│   ├── SearchBar.tsx           # Address input with validation
│   └── SearchHistoryPanel.tsx  # Sidebar: history + favorites
├── hooks/
│   ├── useWallet.ts            # Data fetching hook
│   └── useStorage.ts           # Favorites & history hooks
├── lib/
│   ├── alchemy.ts              # Alchemy API service layer
│   └── networks.ts             # Network configurations
├── types/
│   └── index.ts                # TypeScript type definitions
├── utils/
│   ├── format.ts               # Number/address/time formatters
│   └── storage.ts              # localStorage utilities
├── .env.example                # Environment variable template
└── README.md
```

## 🌐 Supported Networks

| Network   | Chain ID | Explorer          |
|-----------|----------|-------------------|
| Ethereum  | 1        | etherscan.io      |
| Base      | 8453     | basescan.org      |
| Arbitrum  | 42161    | arbiscan.io       |
| Optimism  | 10       | optimistic.etherscan.io |
| Polygon   | 137      | polygonscan.com   |

## 🔑 Environment Variables

| Variable          | Required | Description                    |
|-------------------|----------|--------------------------------|
| `ALCHEMY_API_KEY` | ✅ Yes   | Your Alchemy API key           |

Get a free API key at [alchemy.com](https://www.alchemy.com/).

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **Blockchain**: Ethers.js 6
- **Data Source**: Alchemy API
- **Prices**: CoinGecko API (free tier)

## 📦 Scripts

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 🎨 Design System

- **Dark theme** with CSS custom properties
- **Glassmorphism** cards with backdrop blur
- **Gradient accents** (blue → cyan)
- **Loading skeletons** for all async states
- **Smooth animations** with CSS keyframes
- **Responsive** layout for mobile/desktop

## 📄 License

MIT License — free for personal and commercial use.

---

Built with ❤️ as a Web3 portfolio project.
