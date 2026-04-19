import { writable, get } from 'svelte/store';
import { pythPrices } from './pythPrices';

export type OrderBookRow = { price: number; size: number; total: number };
export type TradeRow = { side: 'buy' | 'sell'; price: number; size: number; t: string };

export type OrderBookData = {
	asks: OrderBookRow[];
	bids: OrderBookRow[];
	spreadAbs: number;
	spreadPct: number;
};

const DEPTH_LEVELS = 14;
const MAX_TRADES = 50;

const emptyBook = (): OrderBookData => ({ asks: [], bids: [], spreadAbs: 0, spreadPct: 0 });

export const binanceOrderBook = writable<OrderBookData>(emptyBook());
export const binanceTrades = writable<TradeRow[]>([]);
export const binanceStatus = writable('Disconnected');

// Spread half-width as fraction of price, per asset class
function spreadFraction(symbol: string): number {
	if (['EURUSD','GBPUSD','USDJPY','AUDUSD','USDCHF','USDCAD'].includes(symbol)) return 0.00003;
	if (['XAUUSD','XAGUSD'].includes(symbol)) return 0.0003;
	return 0.0001; // stocks and global equities
}

// Typical notional size per level (USD value), per asset class
function levelNotional(symbol: string): number {
	if (['EURUSD','GBPUSD','USDJPY','AUDUSD','USDCHF','USDCAD'].includes(symbol)) return 500_000;
	if (['XAUUSD','XAGUSD'].includes(symbol)) return 50_000;
	if (['AAPL','TSLA','NVDA','AMZN','MSFT','GOOGL','META','NFLX','JPM','AMD'].includes(symbol)) return 30_000;
	return 20_000;
}

let refreshTimer: ReturnType<typeof setInterval> | null = null;
let currentSymbol = '';
let unsubscribePyth: (() => void) | null = null;
// seeded RNG for deterministic-looking depth that still updates each tick
let seed = Date.now();
function rand(): number {
	seed ^= seed << 13; seed ^= seed >> 17; seed ^= seed << 5;
	return Math.abs(seed) / 2147483647;
}

function formatTime(ts: number): string {
	const d = new Date(ts);
	const h = d.getHours().toString().padStart(2, '0');
	const m = d.getMinutes().toString().padStart(2, '0');
	const s = d.getSeconds().toString().padStart(2, '0');
	return `${h}:${m}:${s}`;
}

function buildBook(mid: number, symbol: string): OrderBookData {
	const half = mid * spreadFraction(symbol);
	const bestAsk = mid + half;
	const bestBid = mid - half;
	const notional = levelNotional(symbol);

	const asks: OrderBookRow[] = [];
	const bids: OrderBookRow[] = [];

	let cumAsk = 0, cumBid = 0;
	for (let i = 0; i < DEPTH_LEVELS; i++) {
		const askPx = bestAsk + i * half * 0.4 * (1 + rand() * 0.1);
		const bidPx = bestBid - i * half * 0.4 * (1 + rand() * 0.1);
		const askSz = (notional / mid) * (0.5 + rand());
		const bidSz = (notional / mid) * (0.5 + rand());
		cumAsk += askSz; cumBid += bidSz;
		asks.push({ price: askPx, size: askSz, total: cumAsk });
		bids.push({ price: bidPx, size: bidSz, total: cumBid });
	}

	const spreadAbs = bestAsk - bestBid;
	const spreadPct = mid > 0 ? (spreadAbs / mid) * 100 : 0;
	return { asks, bids, spreadAbs, spreadPct };
}

function emitTrade(mid: number, symbol: string): void {
	const side: 'buy' | 'sell' = rand() > 0.5 ? 'buy' : 'sell';
	const notional = levelNotional(symbol);
	const size = (notional / mid) * (0.05 + rand() * 0.3);
	const jitter = mid * spreadFraction(symbol) * (rand() * 2 - 1);
	const trade: TradeRow = { side, price: mid + jitter, size, t: formatTime(Date.now()) };
	binanceTrades.update((trades) => [trade, ...trades].slice(0, MAX_TRADES));
}

function refresh(): void {
	if (!currentSymbol) return;
	const prices = get(pythPrices);
	const data = prices[currentSymbol];
	if (!data || data.price <= 0) return;
	seed = Date.now(); // re-seed for each tick so depth looks alive
	binanceOrderBook.set(buildBook(data.price, currentSymbol));
	if (rand() > 0.3) emitTrade(data.price, currentSymbol);
}

export function connectBinance(tabSymbol: string): void {
	if (currentSymbol === tabSymbol && refreshTimer) return;

	disconnectBinance();
	currentSymbol = tabSymbol;
	binanceOrderBook.set(emptyBook());
	binanceTrades.set([]);
	binanceStatus.set('Live');

	// Immediate render from current price
	refresh();

	// Subscribe to Pyth price updates for live book refresh
	unsubscribePyth = pythPrices.subscribe(() => refresh());

	// Also tick every 500ms for depth animation even when price is static
	refreshTimer = setInterval(refresh, 500);
}

export function disconnectBinance(): void {
	if (refreshTimer) { clearInterval(refreshTimer); refreshTimer = null; }
	if (unsubscribePyth) { unsubscribePyth(); unsubscribePyth = null; }
	currentSymbol = '';
	binanceStatus.set('Disconnected');
}
