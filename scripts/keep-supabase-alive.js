// Helper script to ping Supabase and keep the database active
// Queries a table via the REST API to guarantee Postgres database activity

import https from 'https';

const SUPABASE_URL = process.env.VITE_SUPABASE_URL || '';
const SUPABASE_ANON_KEY = process.env.VITE_SUPABASE_ANON_KEY || '';

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.log('Skipping database ping: VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY not configured.');
  process.exit(0);
}

const targetUrl = new URL('/rest/v1/app_release_tracks?select=id&limit=1', SUPABASE_URL);

console.log(`Pinging database at ${targetUrl.origin}...`);

const options = {
  method: 'GET',
  headers: {
    'apikey': SUPABASE_ANON_KEY,
    'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
    'Content-Type': 'application/json'
  }
};

const req = https.request(targetUrl, options, (res) => {
  let body = '';
  res.on('data', (chunk) => { body += chunk; });
  res.on('end', () => {
    if (res.statusCode >= 200 && res.statusCode < 300) {
      console.log(`Success! Database responded with status ${res.statusCode}.`);
      console.log('Project activity successfully registered.');
      process.exit(0);
    } else {
      console.error(`Received status code ${res.statusCode}: ${body}`);
      process.exit(1);
    }
  });
});

req.on('error', (err) => {
  console.error(`Connection error: ${err.message}`);
  console.error('Note: If the project is currently paused in Supabase, you must resume it in the dashboard first.');
  process.exit(1);
});

req.end();
