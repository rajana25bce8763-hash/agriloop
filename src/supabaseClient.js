import { createClient } from '@supabase/supabase-js';

// Supabase configuration variables - replace these later as needed
const SUPABASE_URL = "https://hksjktoqnxwizfupmxzq.supabase.co";
const SUPABASE_PUBLIC_KEY = "sb_publishable_xFIeZR-3QictpaSt9asHJQ_cU7A2r6G";

// Initialize and export the Supabase client
export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLIC_KEY);

export default supabase;
