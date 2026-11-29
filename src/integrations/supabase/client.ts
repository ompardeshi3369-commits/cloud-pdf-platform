// Supabase client configuration
import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

// Fallback to hardcoded public values when env vars are missing (e.g. GitHub Pages build)
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || "https://rdomlvietdhecmmcciqy.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJkb21sdmlldGRoZWNtbWNjaXF5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI5Njc0MTcsImV4cCI6MjA4ODU0MzQxN30.w5_Of0GYnZCM0DTkz8Ai-rLUVUF79yUmP8iLS_a75lU";

// Import the supabase client like this:
// import { supabase } from "@/integrations/supabase/client";

export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    storage: localStorage,
    persistSession: true,
    autoRefreshToken: true,
  }
});