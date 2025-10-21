-- Crear un usuario admin por defecto
-- IMPORTANTE: Después de ejecutar este script, debes crear el usuario en Supabase Auth
-- con el email: admin@griots.com y password: Griots2024!Admin

-- Insertar perfil de admin (se creará automáticamente cuando el usuario se registre)
-- Este script es solo para referencia de las credenciales

-- Credenciales de Admin:
-- Email: admin@griots.com
-- Password: Griots2024!Admin

-- Para crear el usuario admin:
-- 1. Ve a tu panel de Supabase
-- 2. Authentication > Users > Add User
-- 3. Email: admin@griots.com
-- 4. Password: Griots2024!Admin
-- 5. El trigger creará automáticamente el perfil con rol 'user'
-- 6. Luego ejecuta este UPDATE para hacerlo admin:

-- UPDATE profiles SET role = 'admin' WHERE email = 'admin@griots.com';
