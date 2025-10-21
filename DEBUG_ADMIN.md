# Guía de Debugging para Problemas de Admin

## Problema: No se detecta el rol de administrador

Si has iniciado sesión pero no ves las funciones de administrador, sigue estos pasos:

### 1. Verifica los logs en la consola del navegador

Abre las herramientas de desarrollador (F12) y busca mensajes que empiecen con `[v0]`:

\`\`\`
[v0] Attempting login with email: admin@griots.com
[v0] Login successful, user ID: xxx-xxx-xxx
[v0] Profile data: { role: "admin" }
[v0] Is admin: true
[v0] Redirecting to /admin
\`\`\`

### 2. Verifica que el usuario tenga el rol correcto en Supabase

1. Ve a tu proyecto de Supabase
2. Abre el **Table Editor**
3. Selecciona la tabla `profiles`
4. Busca tu usuario por email
5. Verifica que la columna `role` tenga el valor `"admin"` (no `"user"`)

### 3. Si el rol está vacío o es "user", actualízalo manualmente:

\`\`\`sql
UPDATE profiles 
SET role = 'admin' 
WHERE email = 'tu-email@ejemplo.com';
\`\`\`

### 4. Verifica que el ID del usuario en `profiles` coincida con el ID en `auth.users`

En Supabase SQL Editor:

\`\`\`sql
-- Ver usuarios de auth
SELECT id, email FROM auth.users;

-- Ver perfiles
SELECT id, email, role FROM profiles;

-- Si no coinciden, actualiza el perfil
UPDATE profiles 
SET id = (SELECT id FROM auth.users WHERE email = 'tu-email@ejemplo.com')
WHERE email = 'tu-email@ejemplo.com';
\`\`\`

### 5. Cierra sesión y vuelve a iniciar sesión

Después de hacer cambios en la base de datos:
1. Haz clic en tu avatar en el header
2. Selecciona "Cerrar Sesión"
3. Vuelve a iniciar sesión con tus credenciales

### 6. Verifica los logs después de iniciar sesión

Deberías ver en la consola:

\`\`\`
[v0] useUser: Fetching user data
[v0] useUser: User fetched: xxx-xxx-xxx
[v0] useUser: Profile data: { id: "xxx", email: "admin@griots.com", role: "admin" }
[v0] useUser: Is admin: true
[v0] AdminOnly: isLoading: false isAdmin: true
\`\`\`

### 7. Si aún no funciona, verifica las políticas RLS

En Supabase SQL Editor:

\`\`\`sql
-- Verifica que puedas leer tu propio perfil
SELECT * FROM profiles WHERE id = auth.uid();
\`\`\`

Si esto no devuelve resultados, las políticas RLS pueden estar bloqueando el acceso.

### 8. Solución rápida: Deshabilitar RLS temporalmente (solo para testing)

**⚠️ ADVERTENCIA: Solo para desarrollo, NUNCA en producción**

\`\`\`sql
ALTER TABLE profiles DISABLE ROW LEVEL SECURITY;
\`\`\`

Después de verificar que funciona, vuelve a habilitar RLS:

\`\`\`sql
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
\`\`\`

### 9. Contacto de soporte

Si después de seguir todos estos pasos aún tienes problemas:
1. Copia todos los logs de la consola que empiecen con `[v0]`
2. Toma una captura de pantalla de la tabla `profiles` en Supabase
3. Comparte esta información para obtener ayuda específica

## Logs esperados para un admin exitoso

\`\`\`
[v0] Attempting login with email: admin@griots.com
[v0] Login successful, user ID: abc-123-def
[v0] Profile data: { role: "admin" }
[v0] User role: admin
[v0] Is admin: true
[v0] Redirecting to /admin
[v0] useUser: Auth state changed, event: SIGNED_IN
[v0] useUser: Profile updated: { id: "abc-123-def", email: "admin@griots.com", role: "admin" }
[v0] AdminOnly: isLoading: false isAdmin: true
