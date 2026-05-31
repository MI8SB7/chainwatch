import { NETWORKS } from '@/lib/networks';
import { TokenBalance, Transaction, WalletData } from '@/types';
import { formatBalance } from '@/utils/format';

const ETH_PRICE_URL = 'https://api.coingecko.com/api/v3/simple/price?ids=ethereum,matic-network,binancecoin,avalanche-2,solana&vs_currencies=usd';

async function getNativePrices(): Promise<{ eth: number; matic: number; bnb: number; avax: number; sol: number }> {
  try {
    const res = await fetch(ETH_PRICE_URL, { next: { revalidate: 60 } });
    const data = await res.json();
    return {
      eth: data?.ethereum?.usd ?? 3500,
      matic: data?.['matic-network']?.usd ?? 0.8,
      bnb: data?.binancecoin?.usd ?? 600,
      avax: data?.['avalanche-2']?.usd ?? 36,
      sol: data?.solana?.usd ?? 160,
    };
  } catch {
    return { eth: 3500, matic: 0.8, bnb: 600, avax: 36, sol: 160 };
  }
}

function getAlchemyUrl(networkId: string, apiKey: string): string {
  const network = NETWORKS[networkId];
  if (!network) throw new Error(`Unknown network: ${networkId}`);
  return `${network.rpcUrl}/${apiKey}`;
}

async function alchemyRpc(url: string, method: string, params: unknown[]) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error.message);
  return data.result;
}

async function alchemyApi(url: string, method: string, params: Record<string, unknown>) {
  const res = await fetch(`${url}/${method}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });
  if (!res.ok) throw new Error(`Alchemy API error: ${res.status}`);
  return res.json();
}

async function fetchSolanaWalletData(
  address: string,
  network: any,
  rpcUrl: string,
  solPrice: number
): Promise<WalletData> {
  const balanceResult = await alchemyRpc(rpcUrl, 'getBalance', [address]);
  const lamports = balanceResult?.value ?? 0;
  const solBalance = lamports / 1e9;
  const nativeUsdValue = solBalance * solPrice;

  let tokens: TokenBalance[] = [];
  try {
    const tokenResult = await alchemyRpc(rpcUrl, 'getTokenAccountsByOwner', [
      address,
      { programId: 'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA' },
      { encoding: 'jsonParsed' }
    ]);
    
    const accounts = tokenResult?.value || [];
    const parsedTokens = accounts.map((acc: any) => {
      const info = acc?.account?.data?.parsed?.info;
      if (!info) return null;
      
      const mint = info.mint;
      const amountObj = info.tokenAmount;
      const uiAmount = amountObj?.uiAmount ?? 0;
      const amount = amountObj?.amount ?? '0';
      const decimals = amountObj?.decimals ?? 0;
      
      if (uiAmount === 0) return null;
      
      const knownTokens: Record<string, { symbol: string; name: string; logo?: string }> = {
        'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v': {
          symbol: 'USDC',
          name: 'USD Coin',
          logo: 'https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v/logo.png',
        },
        'Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB': {
          symbol: 'USDT',
          name: 'Tether USD',
          logo: 'https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB/logo.png',
        },
        'So11111111111111111111111111111111111111112': {
          symbol: 'WSOL',
          name: 'Wrapped SOL',
          logo: 'https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/So11111111111111111111111111111111111111112/logo.png',
        },
        'DezXAZ8z7PnrnRJjz3wX4mTy3eDKyJBpfdBapJr9cz6c': {
          symbol: 'BONK',
          name: 'Bonk',
          logo: 'https://assets.coingecko.com/coins/images/28600/large/bonk.jpg',
        },
      };
      
      const known = knownTokens[mint] || {
        symbol: mint.slice(0, 4).toUpperCase(),
        name: `Token ${mint.slice(0, 4)}...${mint.slice(-4)}`,
      };
      
      return {
        contractAddress: mint,
        symbol: known.symbol,
        name: known.name,
        decimals,
        balance: amount,
        balanceFormatted: uiAmount.toLocaleString('en-US', { maximumFractionDigits: 4 }),
        logo: known.logo,
        usdValue: 0,
        usdPrice: 0,
      } as TokenBalance;
    });
    
    tokens = parsedTokens.filter(Boolean) as TokenBalance[];
  } catch (err) {
    console.error('Error fetching Solana SPL tokens:', err);
  }

  let transactions: Transaction[] = [];
  try {
    const signatures = await alchemyRpc(rpcUrl, 'getSignaturesForAddress', [
      address,
      { limit: 10 }
    ]);
    
    transactions = (signatures || []).map((sig: any) => {
      return {
        hash: sig.signature,
        from: '',
        to: '',
        value: '0',
        valueFormatted: 'Interact',
        timestamp: sig.blockTime || 0,
        status: sig.err ? 'failed' : 'success',
        type: 'contract',
        blockNumber: sig.slot,
      } as Transaction;
    });
  } catch (err) {
    console.error('Error fetching Solana transactions:', err);
  }

  const totalUsdValue = nativeUsdValue + tokens.reduce((acc, t) => acc + (t.usdValue || 0), 0);

  return {
    address,
    network,
    nativeBalance: lamports.toString(),
    nativeBalanceFormatted: solBalance.toLocaleString('en-US', { maximumFractionDigits: 4 }),
    nativeUsdValue,
    tokens,
    transactions,
    totalUsdValue,
    lastUpdated: Date.now(),
  };
}

export async function fetchWalletData(address: string, networkId: string): Promise<WalletData> {
  const envKeyName = `ALCHEMY_API_KEY_${networkId.toUpperCase()}`;
  const apiKey = process.env[envKeyName] || process.env.ALCHEMY_API_KEY;
  if (!apiKey) throw new Error(`Alchemy API key not configured. Set ALCHEMY_API_KEY or ${envKeyName}`);

  const network = NETWORKS[networkId];
  const rpcUrl = getAlchemyUrl(networkId, apiKey);
  const prices = await getNativePrices();

  if (networkId === 'solana') {
    return fetchSolanaWalletData(address, network, rpcUrl, prices.sol);
  }

  const nativePrice = networkId === 'polygon' ? prices.matic : (networkId === 'bsc' ? prices.bnb : (networkId === 'avalanche' ? prices.avax : prices.eth));

  // Fetch native balance
  const balanceHex = await alchemyRpc(rpcUrl, 'eth_getBalance', [address, 'latest']);
  const nativeBalanceWei = BigInt(balanceHex).toString();
  const nativeBalanceFormatted = formatBalance(nativeBalanceWei);
  const nativeUsdValue = parseFloat(nativeBalanceFormatted.replace(/,/g, '')) * nativePrice;

  // Fetch token balances via Alchemy API
  let tokens: TokenBalance[] = [];
  try {
    const tokenData = await alchemyApi(rpcUrl, 'alchemy_getTokenBalances', { address });
    const nonZero = (tokenData.tokenBalances || []).filter(
      (t: { tokenBalance: string }) => t.tokenBalance && t.tokenBalance !== '0x0000000000000000000000000000000000000000000000000000000000000000'
    );

    // Fetch metadata for top tokens (limit to 20)
    const tokenPromises = nonZero.slice(0, 20).map(async (t: { contractAddress: string; tokenBalance: string }) => {
      try {
        const meta = await alchemyApi(rpcUrl, 'alchemy_getTokenMetadata', {
          contractAddress: t.contractAddress,
        });
        const balance = BigInt(t.tokenBalance).toString();
        const decimals = meta.decimals ?? 18;
        const balanceFormatted = formatBalance(balance, decimals);
        return {
          contractAddress: t.contractAddress,
          symbol: meta.symbol || 'UNKNOWN',
          name: meta.name || 'Unknown Token',
          decimals,
          balance,
          balanceFormatted,
          logo: meta.logo,
          usdValue: 0,
          usdPrice: 0,
        } as TokenBalance;
      } catch {
        return null;
      }
    });

    const results = await Promise.all(tokenPromises);
    tokens = results.filter(Boolean) as TokenBalance[];
  } catch {
    tokens = [];
  }

  // Fetch recent transactions via Alchemy Asset Transfers
  let transactions: Transaction[] = [];
  try {
    const [sent, received] = await Promise.all([
      alchemyApi(rpcUrl, 'alchemy_getAssetTransfers', {
        fromAddress: address,
        category: ['external', 'erc20', 'erc721', 'erc1155'],
        maxCount: '0xa',
        withMetadata: true,
        order: 'desc',
      }),
      alchemyApi(rpcUrl, 'alchemy_getAssetTransfers', {
        toAddress: address,
        category: ['external', 'erc20', 'erc721', 'erc1155'],
        maxCount: '0xa',
        withMetadata: true,
        order: 'desc',
      }),
    ]);

    const allTx = [
      ...(sent.transfers || []).map((t: Record<string, unknown>) => ({ ...t, txType: 'send' })),
      ...(received.transfers || []).map((t: Record<string, unknown>) => ({ ...t, txType: 'receive' })),
    ];

    // Deduplicate by hash and sort by block
    const seen = new Set<string>();
    const deduplicated = allTx.filter((tx) => {
      if (seen.has(tx.hash as string)) return false;
      seen.add(tx.hash as string);
      return true;
    });

    transactions = deduplicated
      .sort((a, b) => parseInt(b.blockNum as string, 16) - parseInt(a.blockNum as string, 16))
      .slice(0, 20)
      .map((tx) => {
        const meta = tx.metadata as Record<string, unknown> | undefined;
        const blockTime = meta?.blockTimestamp as string | undefined;
        const timestamp = blockTime ? Math.floor(new Date(blockTime).getTime() / 1000) : 0;
        const value = (tx.value as number) || 0;
        const asset = (tx.asset as string) || network.symbol;

        return {
          hash: tx.hash as string,
          from: (tx.from as string) || '',
          to: (tx.to as string) || '',
          value: value.toString(),
          valueFormatted: `${value.toFixed(6)} ${asset}`,
          timestamp,
          status: 'success' as const,
          type: tx.txType as 'send' | 'receive',
          blockNumber: parseInt(tx.blockNum as string, 16),
        };
      });
  } catch {
    transactions = [];
  }

  const totalUsdValue = nativeUsdValue + tokens.reduce((acc, t) => acc + (t.usdValue || 0), 0);

  return {
    address,
    network,
    nativeBalance: nativeBalanceWei,
    nativeBalanceFormatted,
    nativeUsdValue,
    tokens,
    transactions,
    totalUsdValue,
    lastUpdated: Date.now(),
  };
}
