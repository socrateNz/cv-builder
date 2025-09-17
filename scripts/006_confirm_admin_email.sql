-- Script pour confirmer automatiquement l'email de l'admin
-- À exécuter après avoir créé le compte admin@cvbuilder.com

-- Confirmer l'email de l'admin
UPDATE auth.users 
SET email_confirmed_at = NOW(), 
    confirmed_at = NOW()
WHERE email = 'admin@cvbuilder.com';

-- Mettre à jour le profil utilisateur
UPDATE public.user_profiles 
SET updated_at = NOW()
WHERE user_id = (
    SELECT id FROM auth.users WHERE email = 'admin@cvbuilder.com'
);

-- Ajouter l'utilisateur à la table admin_users s'il n'y est pas déjà
INSERT INTO public.admin_users (user_id, role, created_at)
SELECT 
    id,
    'super_admin',
    NOW()
FROM auth.users 
WHERE email = 'admin@cvbuilder.com'
AND id NOT IN (SELECT user_id FROM public.admin_users);
