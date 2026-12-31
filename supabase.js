
const SUPABASE_URL = 'https://kmbdjlcrlqkjgknyqcsy.supabase.co';

const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_your_actual_key';

// Create the CyberVerse database connection
window.cyberverseSupabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

console.log('CyberVerse Supabase client initialized!');
