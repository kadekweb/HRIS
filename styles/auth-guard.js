/* KerjaIndo HRIS — Session Guard, bfcache Protection & Logout (Supabase Auth) */
(function () {
  function getClient() {
    const cfg = window.KERJAINDO_SUPABASE_CONFIG;
    if (!cfg || !cfg.url || !cfg.anonKey || typeof window.supabase === 'undefined') {
      return null;
    }
    if (!window._kiSupabaseClient) {
      window._kiSupabaseClient = window.supabase.createClient(cfg.url, cfg.anonKey);
    }
    return window._kiSupabaseClient;
  }

  window.kiAuth = {
    getClient,

    async getCurrentProfile() {
      const sb = getClient();
      if (!sb) return { user: null, profile: null, employee: null, company: null };
      const { data: sessionData } = await sb.auth.getSession();
      const user = sessionData?.session?.user || null;
      if (!user) return { user: null, profile: null, employee: null, company: null };

      const { data: profile } = await sb
        .from('profiles')
        .select('id, company_id, role, full_name, nik, is_active')
        .eq('id', user.id)
        .maybeSingle();

      let employee = null;
      let company = null;
      if (profile?.company_id) {
        const { data: c } = await sb
          .from('companies')
          .select('id, name, timezone')
          .eq('id', profile.company_id)
          .maybeSingle();
        company = c || null;
      }
      if (profile) {
        const { data: e } = await sb
          .from('employees')
          .select('id, employee_code, full_name, department, location_name, work_schedule, is_active')
          .eq('profile_id', user.id)
          .maybeSingle();
        employee = e || null;
      }
      return { user, profile, employee, company };
    },

    async logout() {
      const sb = getClient();
      try {
        if (sb) await sb.auth.signOut();
      } catch (_e) {
        // lanjutkan pembersihan state lokal
      }
      try { sessionStorage.clear(); } catch (_e) {}
      window.location.replace('./login.html');
    },

    async guardPage({ requireRole = null, isLoginPage = false } = {}) {
      const sb = getClient();
      if (!sb) return null;
      const { data: sessionData } = await sb.auth.getSession();
      const user = sessionData?.session?.user || null;

      if (isLoginPage) {
        if (user) {
          const { data: profile } = await sb
            .from('profiles')
            .select('role, is_active')
            .eq('id', user.id)
            .maybeSingle();
          if (profile?.is_active) {
            window.location.replace(profile.role === 'admin' ? './dashboard.html' : './employee.html');
          }
        }
        return null;
      }

      if (!user) {
        window.location.replace('./login.html');
        return null;
      }

      const { data: profile } = await sb
        .from('profiles')
        .select('id, company_id, role, full_name, nik, is_active')
        .eq('id', user.id)
        .maybeSingle();

      if (!profile || !profile.is_active) {
        await sb.auth.signOut();
        window.location.replace('./login.html');
        return null;
      }

      if (requireRole && profile.role !== requireRole) {
        window.location.replace(profile.role === 'admin' ? './dashboard.html' : './employee.html');
        return null;
      }

      return { user, profile };
    },
  };

  // Tangani Chrome Back-Forward Cache (bfcache) agar halaman terlindungi divalidasi ulang
  window.addEventListener('pageshow', (event) => {
    if (event.persisted && window._kiPageGuardOptions) {
      window.kiAuth.guardPage(window._kiPageGuardOptions);
    }
  });
})();
