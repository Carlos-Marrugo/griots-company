-- Arreglar políticas RLS para la tabla profiles
-- Este script soluciona el error 500 al intentar leer perfiles

-- Primero, eliminar las políticas existentes que pueden estar causando problemas
DROP POLICY IF EXISTS "Users can read all profiles" ON profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
DROP POLICY IF EXISTS "Admins can update any profile" ON profiles;

-- Crear políticas más permisivas que funcionen correctamente

-- 1. Permitir que CUALQUIER usuario autenticado pueda leer TODOS los perfiles
-- Esto es necesario para que el sistema funcione correctamente
CREATE POLICY "Authenticated users can read all profiles"
ON profiles FOR SELECT
TO authenticated
USING (true);

-- 2. Permitir que los usuarios actualicen su propio perfil
CREATE POLICY "Users can update own profile"
ON profiles FOR UPDATE
TO authenticated
USING (auth.uid() = id)
WITH CHECK (auth.uid() = id);

-- 3. Permitir que los admins actualicen cualquier perfil
CREATE POLICY "Admins can update any profile"
ON profiles FOR UPDATE
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM profiles
    WHERE profiles.id = auth.uid()
    AND profiles.role = 'admin'
  )
);

-- 4. Permitir que los admins inserten nuevos perfiles
CREATE POLICY "Admins can insert profiles"
ON profiles FOR INSERT
TO authenticated
WITH CHECK (
  EXISTS (
    SELECT 1 FROM profiles
    WHERE profiles.id = auth.uid()
    AND profiles.role = 'admin'
  )
);

-- Verificar que RLS esté habilitado
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Mensaje de confirmación
DO $$
BEGIN
  RAISE NOTICE 'Políticas RLS actualizadas correctamente para la tabla profiles';
END $$;
