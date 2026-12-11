import { createClient } from '@supabase/supabase-js';
import Cookies from 'js-cookie';
import type { Project } from '../types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Missing Supabase env vars. Check .env.local (VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY).',
  );
}

const cookieStorage = {
  getItem: (key: string) => {
    return Cookies.get(key) ?? null;
  },
 setItem: (key: string, value: string) => {
  const isRememberMe = localStorage.getItem('rememberMe') === 'true';
  if (isRememberMe) {
    Cookies.set(key, value, { expires: 30, path: '/' });
  } else {
    Cookies.set(key, value, { path: '/' });
  }
},
  removeItem: (key: string) => {
    Cookies.remove(key, { path: '/' });
  },
};

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: cookieStorage,
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});


export async function getProjects() {
  const { data, error } = await supabase.rpc('get_projects');
  if (error) throw error;
  return data as Project[];
}

export async function createProject(name: string, description: string) {
  const { data, error } = await supabase
    .from('projects')
    .insert({ name, description })
    .select()
    .single();
  
  if (error) throw error;
  return data;
}