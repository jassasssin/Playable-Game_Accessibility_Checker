import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface AccessibilityFeature {
  id?: string;
  game_id?: string;
  category: string;
  feature: string;
  implemented: boolean;
  rating?: number;
  notes?: string;
  created_at?: string;
}

export interface Game {
  id?: string;
  title: string;
  developer: string;
  release_year?: number;
  platforms?: string[];
  genre?: string;
  reviewed_by?: string;
  overall_accessibility_score?: number;
  last_checked?: string;
  created_at?: string;
  updated_at?: string;
  accessibility_features?: AccessibilityFeature[];
}
