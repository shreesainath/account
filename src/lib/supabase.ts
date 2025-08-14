import { createClient } from '@supabase/supabase-js'

// Use import.meta.env for Vite projects instead of process.env
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL!
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY!

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database Types
export interface UserProfile {
  id: string;
  user_type: 'individual' | 'business';
  name: string;
  email: string;
  experience_level: 'beginner' | 'intermediate' | 'advanced';
  created_at: string;
  updated_at: string;
}

export interface SubscriptionPlan {
  id: string;
  plan_type: 'individual' | 'business';
  name: string;
  description: string;
  price_monthly: number;
  features: string[];
  receipt_limit: number;
  popular: boolean;
  active: boolean;
  created_at: string;
}

export interface UserSubscription {
  id: string;
  user_id: string;
  plan_id: string;
  status: 'active' | 'inactive' | 'cancelled' | 'expired';
  start_date: string;
  end_date?: string;
  stripe_subscription_id?: string;
  created_at: string;
  updated_at: string;
}

export interface Receipt {
  id: string;
  user_id: string;
  amount: number;
  type: 'income' | 'expense';
  description: string;
  category?: string;
  date: string;
  file_url?: string;
  created_at: string;
}

// Auth Helper Functions
export const getCurrentUser = async () => {
  const { data: { session } } = await supabase.auth.getSession();
  return session?.user || null;
};

export const getCurrentUserProfile = async () => {
  const user = await getCurrentUser();
  if (!user) return null;

  const { data: profile, error } = await supabase
    .from('user_profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  if (error) {
    console.error('Error fetching user profile:', error);
    return null;
  }

  return profile;
};

export const getUserSubscription = async () => {
  const user = await getCurrentUser();
  if (!user) return null;

  const { data: subscription, error } = await supabase
    .from('user_subscriptions')
    .select(`
      *,
      subscription_plans (*)
    `)
    .eq('user_id', user.id)
    .eq('status', 'active')
    .single();

  if (error) {
    console.error('Error fetching user subscription:', error);
    return null;
  }

  return subscription;
};

// Database Operations
export const createUserProfile = async (userData: {
  id: string;
  name: string;
  email: string;
  user_type: 'individual' | 'business';
  experience_level?: 'beginner' | 'intermediate' | 'advanced';
}) => {
  const { data, error } = await supabase
    .from('user_profiles')
    .insert([userData])
    .select()
    .single();

  if (error) {
    console.error('Error creating user profile:', error);
    throw error;
  }

  return data;
};

export const updateUserProfile = async (id: string, updates: Partial<UserProfile>) => {
  const { data, error } = await supabase
    .from('user_profiles')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Error updating user profile:', error);
    throw error;
  }

  return data;
};

export const createSubscription = async (subscriptionData: {
  user_id: string;
  plan_id: string;
  status?: string;
  stripe_subscription_id?: string;
}) => {
  const { data, error } = await supabase
    .from('user_subscriptions')
    .insert([subscriptionData])
    .select()
    .single();

  if (error) {
    console.error('Error creating subscription:', error);
    throw error;
  }

  return data;
};

export const getSubscriptionPlans = async (planType?: 'individual' | 'business') => {
  let query = supabase
    .from('subscription_plans')
    .select('*')
    .eq('active', true)
    .order('price_monthly');

  if (planType) {
    query = query.eq('plan_type', planType);
  }

  const { data: plans, error } = await query;

  if (error) {
    console.error('Error fetching subscription plans:', error);
    throw error;
  }

  return plans || [];
};

export const createReceipt = async (receiptData: {
  user_id: string;
  amount: number;
  type: 'income' | 'expense';
  description: string;
  category?: string;
  date: string;
  file_url?: string;
}) => {
  const { data, error } = await supabase
    .from('receipts')
    .insert([receiptData])
    .select()
    .single();

  if (error) {
    console.error('Error creating receipt:', error);
    throw error;
  }

  return data;
};

export const getUserReceipts = async (userId: string, limit?: number) => {
  let query = supabase
    .from('receipts')
    .select('*')
    .eq('user_id', userId)
    .order('date', { ascending: false });

  if (limit) {
    query = query.limit(limit);
  }

  const { data: receipts, error } = await query;

  if (error) {
    console.error('Error fetching user receipts:', error);
    throw error;
  }

  return receipts || [];
};

export const updateReceipt = async (id: string, updates: Partial<Receipt>) => {
  const { data, error } = await supabase
    .from('receipts')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Error updating receipt:', error);
    throw error;
  }

  return data;
};

export const deleteReceipt = async (id: string) => {
  const { error } = await supabase
    .from('receipts')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting receipt:', error);
    throw error;
  }

  return true;
};

// File Upload Helper
export const uploadReceiptFile = async (file: File, userId: string) => {
  const fileExt = file.name.split('.').pop();
  const fileName = `${userId}/${Date.now()}.${fileExt}`;

  const { data, error } = await supabase.storage
    .from('receipts')
    .upload(fileName, file);

  if (error) {
    console.error('Error uploading file:', error);
    throw error;
  }

  // Get public URL
  const { data: { publicUrl } } = supabase.storage
    .from('receipts')
    .getPublicUrl(fileName);

  return publicUrl;
};

// Real-time subscriptions
export const subscribeToUserReceipts = (userId: string, callback: (payload: any) => void) => {
  return supabase
    .channel('user-receipts')
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'receipts',
        filter: `user_id=eq.${userId}`
      },
      callback
    )
    .subscribe();
};

export const subscribeToAuthChanges = (callback: (event: string, session: any) => void) => {
  return supabase.auth.onAuthStateChange(callback);
};
