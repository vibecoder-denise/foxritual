import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export function getUserId(): string {
  let id = localStorage.getItem('foxritual_uid')
  if (!id) {
    id = 'u_' + Math.random().toString(36).slice(2, 11)
    localStorage.setItem('foxritual_uid', id)
  }
  return id
}
