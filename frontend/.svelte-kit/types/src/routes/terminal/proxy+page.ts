// @ts-nocheck
import { supabase, isSupabaseConfigured } from '$lib/supabase';
import { convertTradePostFromDB, type TradePost, type TradePostDB } from '$lib/types';
import type { PageLoad } from './$types';

// Sample fallback data when Supabase is not configured
const sampleTradePosts: TradePost[] = [
  {
    id: '1',
    author: 'EquityTrader42',
    symbol: 'AAPL/USD',
    direction: 'LONG',
    entry: 172.50,
    exit: 185.00,
    entryTimestamp: 'Feb 20, 10:00',
    exitTimestamp: 'Feb 21, 08:00',
    analysis: 'Strong support at $170, expecting breakout above $175 resistance. RSI shows bullish divergence on the daily.',
    likes: 24,
    comments: 8
  },
  {
    id: '2',
    author: 'ForexPro',
    symbol: 'EURUSD/USD',
    direction: 'LONG',
    entry: 1.0850,
    exit: 1.0780,
    entryTimestamp: 'Feb 20, 14:00',
    exitTimestamp: 'Feb 21, 06:00',
    analysis: 'ECB dovish pivot expected. EUR/USD holding key support at 1.0800. Looking for continuation to 1.0950.',
    likes: 42,
    comments: 15
  },
  {
    id: '3',
    author: 'GoldBull',
    symbol: 'XAUUSD/USD',
    direction: 'LONG',
    entry: 2320,
    exit: 2380,
    entryTimestamp: 'Feb 20, 08:00',
    exitTimestamp: 'Feb 21, 04:00',
    analysis: 'Gold breaking out of multi-week consolidation. Safe-haven demand elevated. Target $2400.',
    likes: 18,
    comments: 6
  },
  {
    id: '4',
    author: 'TechSwingTrader',
    symbol: 'NVDA/USD',
    direction: 'SHORT',
    entry: 875.00,
    exit: 820.00,
    entryTimestamp: 'Feb 20, 04:00',
    exitTimestamp: 'Feb 21, 02:00',
    analysis: 'NVDA extended after massive AI rally. Bearish engulfing on the 4H. Risk/reward favorable for a pullback trade.',
    likes: 31,
    comments: 11
  }
];

export const ssr = false;

export const load = async () => {
  // If Supabase is not configured, return sample data
  if (!isSupabaseConfigured || !supabase) {
    console.warn('Supabase not configured. Using sample data. Please set up your .env file with Supabase credentials.');
    return {
      tradePosts: sampleTradePosts
    };
  }

  try {
    // Fetch trade posts from Supabase (newest posts first)
    const { data, error } = await supabase
      .from('trade_posts')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(20); // Get the 20 most recent trades

    if (error) {
      console.error('Error fetching trade posts:', error);
      return {
        tradePosts: sampleTradePosts
      };
    }

    // Convert database format to frontend format
    const tradePosts: TradePost[] = (data as TradePostDB[]).map(convertTradePostFromDB);

    return {
      tradePosts
    };
  } catch (error) {
    console.error('Error loading trade posts:', error);
    return {
      tradePosts: sampleTradePosts
    };
  }
};

;null as any as PageLoad;