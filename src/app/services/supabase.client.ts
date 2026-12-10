import { environment } from '../../environments/environment';
import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  environment.supabaseUrl,
  environment.supabaseKey,
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  },
);
