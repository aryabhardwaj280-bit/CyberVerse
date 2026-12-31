
const SUPABASE_URL = 'https://kmbdjlcrlqkjgknyqcsy.supabase.co';

const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_abJGgbn7jGMtmnNAihcwYg_7HtUpfBY';

// Create the CyberVerse database connection
window.cyberverseSupabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

console.log('CyberVerse Supabase client initialized!');
