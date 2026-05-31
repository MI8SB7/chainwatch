export interface Network {
  id: string;
  name: string;
  chainId: number;
  symbol: string;
  rpcUrl: string;
  explorerUrl: string;
  color: string;
  alchemyNetwork: string;
}

export interface TokenBalance {
  contractAddress: string;
  symbol: string;
  name: string;
  decimals: number;
  balance: string;
  balanceFormatted: string;
  logo?: string;
  usdValue?: number;
  usdPrice?: number;
}

export interface Transaction {
  hash: string;
  from: string;
  to: string;
  value: string;
  valueFormatted: string;
  timestamp: number;
  status: 'success' | 'failed' | 'pending';
  type: 'send' | 'receive' | 'contract';
  gasUsed?: string;
  blockNumber: number;
}

export interface WalletData {
  address: string;
  network: Network;
  nativeBalance: string;
  nativeBalanceFormatted: string;
  nativeUsdValue: number;
  tokens: TokenBalance[];
  transactions: Transaction[];
  totalUsdValue: number;
  lastUpdated: number;
}

export interface SearchHistoryItem {
  address: string;
  networkId: string;
  timestamp: number;
  label?: string;
}

export interface FavoriteWallet {
  address: string;
  label: string;
  networkId: string;
  addedAt: number;
}
