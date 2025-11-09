import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Profile {
  id: string;
  email: string;
  full_name?: string;
  created_at: string;
  updated_at: string;
}

export interface Watchlist {
  id: string;
  user_id: string;
  symbol: string;
  added_at: string;
}

export interface Portfolio {
  id: string;
  user_id: string;
  symbol: string;
  shares: number;
  purchase_price: number;
  purchase_date: string;
  created_at: string;
  updated_at: string;
}

export interface ChatMessage {
  id: string;
  user_id: string;
  message: string;
  role: 'user' | 'assistant';
  created_at: string;
}

export interface Alert {
  id: string;
  user_id: string;
  symbol: string;
  condition: 'above' | 'below';
  price: number;
  active: boolean;
  created_at: string;
}
