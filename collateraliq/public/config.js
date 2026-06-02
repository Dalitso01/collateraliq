// CollateralIQ frontend config.
// Edit these two values after you deploy your backend and create your Supabase project.
window.CIQ_CONFIG = {
  // Your deployed backend URL (Railway / Render / Fly). No trailing slash.
  API_BASE: "https://collateraliq-server.up.railway.app",

  // Supabase project (Settings -> API). The ANON key is safe to ship in the browser.
  SUPABASE_URL: "https://your-project.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbG...your-anon-public-key",
};
