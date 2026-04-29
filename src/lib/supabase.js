import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-key'

if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
  console.error(
    '🔴 [Supabase] Missing environment variables.\n' +
    'Please copy .env.example to .env and fill in your Supabase credentials to fetch real data.'
  )
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export default supabase
