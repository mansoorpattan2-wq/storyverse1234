// Local client configuration stub - pure client-side storage mode
export const getStoredSupabaseConfig = () => {
  return { url: '', key: '', geminiKey: '' };
};

export const supabaseUrl = '';
export const supabaseAnonKey = '';
export const isSupabaseConfigured = false;

// Dummy stub object to ensure no runtime errors if any legacy component imports supabase
export const supabase: any = {
  auth: {
    getSession: async () => ({ data: { session: null }, error: null }),
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
    signInWithPassword: async () => ({ data: null, error: { message: 'Supabase disabled - using LocalStorage auth.' } }),
    signUp: async () => ({ data: null, error: { message: 'Supabase disabled - using LocalStorage auth.' } }),
    signOut: async () => ({ error: null }),
    signInWithOAuth: async () => ({ error: null }),
    resetPasswordForEmail: async () => ({ error: null }),
    updateUser: async () => ({ error: null }),
  },
  from: () => ({
    select: () => ({ eq: () => ({ single: async () => ({ data: null, error: null }) }) }),
    upsert: async () => ({ data: null, error: null }),
  }),
};

export const updateSupabaseClient = () => {};
