-- =====================================================
-- SOLUCIÓN DEFINITIVA: Eliminar recursión infinita en RLS
-- =====================================================
-- Este script elimina TODAS las políticas problemáticas
-- y crea políticas simples que NO causan recursión

-- Paso 1: Eliminar TODAS las políticas existentes de profiles
DROP POLICY IF EXISTS "Users can view all profiles" ON profiles;
DROP POLICY IF EXISTS "Users can view own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
DROP POLICY IF EXISTS "Admins can update any profile" ON profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON profiles;
DROP POLICY IF EXISTS "Enable read access for authenticated users" ON profiles;
DROP POLICY IF EXISTS "Enable insert for authenticated users" ON profiles;
DROP POLICY IF EXISTS "Enable update for users based on id" ON profiles;

-- Paso 2: Crear políticas SIMPLES sin recursión
-- IMPORTANTE: Estas políticas NO intentan leer la tabla profiles

-- Permitir que usuarios autenticados lean TODOS los perfiles
-- (No verificamos roles aquí para evitar recursión)
CREATE POLICY "authenticated_users_read_all_profiles"
ON profiles FOR SELECT
TO authenticated
USING (true);

-- Permitir que usuarios autenticados actualicen su PROPIO perfil
CREATE POLICY "users_update_own_profile"
ON profiles FOR UPDATE
TO authenticated
USING (auth.uid() = id)
WITH CHECK (auth.uid() = id);

-- Permitir que usuarios autenticados inserten su PROPIO perfil
CREATE POLICY "users_insert_own_profile"
ON profiles FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = id);

-- Paso 3: Verificar que RLS esté habilitado
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- INSTRUCCIONES:
-- =====================================================
-- 1. Ejecuta este script en el SQL Editor de Supabase
-- 2. Refresca la página en tu navegador
-- 3. El error de recursión infinita debería desaparecer
-- 4. Ahora deberías poder ver el banner de admin y los botones
-- =====================================================
