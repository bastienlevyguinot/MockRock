import { env } from '$env/dynamic/public';

// Supabase Configuration
export const SUPABASE_URL = env.PUBLIC_SUPABASE_URL || '';
export const SUPABASE_ANON_KEY = env.PUBLIC_SUPABASE_ANON_KEY || '';

// Solana RPC Endpoints
export const MAGICBLOCK_RPC = env.PUBLIC_MAGICBLOCK_RPC || 'https://rpc.magicblock.app/devnet/';
export const SOLANA_RPC = env.PUBLIC_SOLANA_RPC || env.PUBLIC_MAGICBLOCK_RPC || 'https://rpc.magicblock.app/devnet/';

// Pyth/Hermes Configuration
export const HERMES_URL = env.PUBLIC_HERMES_URL || 'https://hermes.pyth.network';
export const PYTH_API_KEY = env.PUBLIC_PYTH_API_KEY || '';

// Pyth Price Feed IDs — traditional markets (10 US stocks, 6 forex pairs, 2 metals, 2 global equities)
export const PYTH_FEEDS = {
	// Stocks (indices 0-9)
	AAPL:   env.PUBLIC_PYTH_FEED_AAPL   || '0x49f6b65cb1de6b10eaf75e7c03ca029c306d0357e91b5311b175084a5ad55688',
	TSLA:   env.PUBLIC_PYTH_FEED_TSLA   || '0x16dad506d7db8da01c87581c87ca897a012a153557d4d578c3b9c9e1bc0632f1',
	NVDA:   env.PUBLIC_PYTH_FEED_NVDA   || '0xb1073854ed24cbc755dc527418f52b7d271f6cc967bbf8d8129112b18860a593',
	AMZN:   env.PUBLIC_PYTH_FEED_AMZN   || '0xb5d0e0fa58a1f8b81498ae670ce93c872d14434b72c364885d4fa1b257cbb07a',
	MSFT:   env.PUBLIC_PYTH_FEED_MSFT   || '0xd0ca23c1cc005e004ccf1db5bf76aeb6a49218f43dac3d4b275e92de12ded4d1',
	GOOGL:  env.PUBLIC_PYTH_FEED_GOOGL  || '0x5a48c03e9b9cb337801073ed9d166817473697efff0d138874e0f6a33d6d5aa6',
	META:   env.PUBLIC_PYTH_FEED_META   || '0x78a3e3b8e676a8f73c439f5d749737034b139bbbe899ba5775216fba596607fe',
	NFLX:   env.PUBLIC_PYTH_FEED_NFLX   || '0x8376cfd7ca8bcdf372ced05307b24dced1f15b1afafdeff715664598f15a3dd2',
	JPM:    env.PUBLIC_PYTH_FEED_JPM    || '0x7f4f157e57bfcccd934c566df536f34933e74338fe241a5425ce561acdab164e',
	AMD:    env.PUBLIC_PYTH_FEED_AMD    || '0x3622e381dbca2efd1859253763b1adc63f7f9abb8e76da1aa8e638a57ccde93e',
	// Forex (indices 10-15)
	EURUSD: env.PUBLIC_PYTH_FEED_EURUSD || '0xa995d00bb36a63cef7fd2c287dc105fc8f3d93779f062f09551b0af3e81ec30b',
	GBPUSD: env.PUBLIC_PYTH_FEED_GBPUSD || '0x84c2dde9633d93d1bcad84e7dc41c9d56578b7ec52fabedc1f335d673df0a7c1',
	USDJPY: env.PUBLIC_PYTH_FEED_USDJPY || '0xef2c98c804ba503c6a707e38be4dfbb16683775f195b091252bf24693042fd52',
	AUDUSD: env.PUBLIC_PYTH_FEED_AUDUSD || '0x67a6f93030420c1c9e3fe37c1ab6b77966af82f995944a9fefce357a22854a80',
	USDCHF: env.PUBLIC_PYTH_FEED_USDCHF || '0x0b1e3297e69f162877b577b0d6a47a0d63b2392bc8499e6540da4187a63e28f8',
	USDCAD: env.PUBLIC_PYTH_FEED_USDCAD || '0x3112b03a41c910ed446852aacf67118cb1bec67b2cd0b9a214c58cc0eaa2ecca',
	// Metals (indices 16-17)
	XAUUSD: env.PUBLIC_PYTH_FEED_XAUUSD || '0x765d2ba906dbc32ca17cc11f5310a89e9ee1f6420508c63861f2f8ba4ee34bb2',
	XAGUSD: env.PUBLIC_PYTH_FEED_XAGUSD || '0xf2fb02c32b055c805e7238d628e5e9dadef274376114eb1f012337cabe93871e',
	// Global equities (indices 18-19)
	BABA:   env.PUBLIC_PYTH_FEED_BABA   || '0x72bc23b1d0afb1f8edef20b7fb60982298993161bc0fd749587d6f60cd1ee9a3',
	COIN:   env.PUBLIC_PYTH_FEED_COIN   || '0xfee33f2a978bf32dd6b662b65ba8083c6773b494f8401194ec1870c640860245',
};

// Unified paper-trading Anchor program (only on-chain program used by the app)
export const PAPER_TRADING_PROGRAM_ID =
	env.PUBLIC_PAPER_TRADING_PROGRAM_ID || 'GTyA9zS7YrRJ7LQCqeKAYZa4yL2CSCaH6SmEALEWAXAk';

// External APIs
export const NEWS_API_URL = env.PUBLIC_NEWS_API_URL || 'https://min-api.cryptocompare.com/data/v2/news/';
export const RSS2JSON_API_URL = env.PUBLIC_RSS2JSON_API_URL || 'https://api.rss2json.com/v1/api.json';
