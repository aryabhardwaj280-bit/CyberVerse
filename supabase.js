
const SUPABASE_URL = 'https://kmbdjlcrlqkjgknyqcsy.supabase.co';

const SUPABASE_PUBLISHABLE_KEY = 'YOUR_PUBLISHABLE_KEY_HERE';

// Create the CyberVerse database connection
window.cyberverseSupabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

console.log('CyberVerse Supabase client initialized!');
