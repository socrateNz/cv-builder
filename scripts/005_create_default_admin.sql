-- Create default admin user
-- Note: This should be run after creating the first user account through the signup process
-- Replace 'snzogning0@gmail.com' with your actual admin email

-- First, you need to sign up with this email through the normal signup process
-- Then run this script to promote the user to admin

-- Insert admin user (replace with actual user ID after signup)
-- You can get the user ID from the auth.users table after signup
INSERT INTO public.admin_users (id, role, permissions)
SELECT 
  id,
  'super_admin',
  '["read", "write", "delete", "manage_users", "manage_templates", "manage_payments"]'::jsonb
FROM auth.users 
WHERE email = 'snzogning0@gmail.com'
ON CONFLICT (id) DO UPDATE SET
  role = 'super_admin',
  permissions = '["read", "write", "delete", "manage_users", "manage_templates", "manage_payments"]'::jsonb;

-- Alternative: Create admin user with specific UUID (if you know the user ID)
-- INSERT INTO public.admin_users (id, role, permissions) VALUES 
-- ('your-user-uuid-here', 'super_admin', '["read", "write", "delete", "manage_users", "manage_templates", "manage_payments"]'::jsonb)
-- ON CONFLICT (id) DO NOTHING;
