((global) => {
  "use strict";

  if (!global.supabase || typeof global.supabase.createClient !== "function") {
    throw new Error("Supabase SDK belum dimuat. Periksa koneksi internet dan urutan script.");
  }

  // Publishable key memang digunakan di browser; keamanan data tetap bergantung pada RLS.
  const projectUrl = "https://smbyoqohqnnikrzsyyzr.supabase.co";
  const publishableKey = "sb_publishable_sxVQaG_5Y2dAPzZ7yYcuBw_DZiBLzLE";

  global.NamaProdukSupabase = global.supabase.createClient(projectUrl, publishableKey);
  global.NamaProdukPublicSupabase = global.supabase.createClient(
    projectUrl,
    publishableKey,
    {
      auth: {
        autoRefreshToken: false,
        detectSessionInUrl: false,
        persistSession: false,
      },
    },
  );
})(window);
