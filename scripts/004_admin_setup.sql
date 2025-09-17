-- Create admin role and permissions
CREATE TABLE IF NOT EXISTS public.admin_users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT DEFAULT 'admin',
  permissions JSONB DEFAULT '["read", "write", "delete"]',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS for admin_users
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

-- Admin users can manage themselves and other admins
CREATE POLICY "admin_users_select" ON public.admin_users FOR SELECT USING (auth.uid() = id OR auth.uid() IN (SELECT id FROM public.admin_users));
CREATE POLICY "admin_users_insert" ON public.admin_users FOR INSERT WITH CHECK (auth.uid() IN (SELECT id FROM public.admin_users));
CREATE POLICY "admin_users_update" ON public.admin_users FOR UPDATE USING (auth.uid() IN (SELECT id FROM public.admin_users));
CREATE POLICY "admin_users_delete" ON public.admin_users FOR DELETE USING (auth.uid() IN (SELECT id FROM public.admin_users));

-- Create admin policies for existing tables
-- CV Templates - admins can manage all templates
CREATE POLICY "admin_cv_templates_all" ON public.cv_templates FOR ALL USING (auth.uid() IN (SELECT id FROM public.admin_users));

-- Payments - admins can view all payments
CREATE POLICY "admin_payments_select" ON public.payments FOR SELECT USING (auth.uid() IN (SELECT id FROM public.admin_users));

-- CVs - admins can view all CVs
CREATE POLICY "admin_cvs_select" ON public.cvs FOR SELECT USING (auth.uid() IN (SELECT id FROM public.admin_users));

-- Profiles - admins can view all profiles
CREATE POLICY "admin_profiles_select" ON public.profiles FOR SELECT USING (auth.uid() IN (SELECT id FROM public.admin_users));
