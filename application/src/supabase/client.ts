import 'react-native-url-polyfill/auto';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import * as SecureStore from 'expo-secure-store';

const ADAPTATEUR_SESSION = {
  getItem: (cle: string) => SecureStore.getItemAsync(cle),
  setItem: (cle: string, valeur: string) => SecureStore.setItemAsync(cle, valeur),
  removeItem: (cle: string) => SecureStore.deleteItemAsync(cle),
};

let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient | null {
  if (client) return client;
  const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
  const cleAnon = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !cleAnon) return null;
  client = createClient(url, cleAnon, {
    auth: {
      storage: ADAPTATEUR_SESSION,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  });
  return client;
}

export function supabaseConfigure(): boolean {
  return Boolean(process.env.EXPO_PUBLIC_SUPABASE_URL && process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY);
}
