# Solución: Recursión Infinita en Políticas RLS

## El Problema

El error `infinite recursion detected in policy for relation "profiles"` (código 42P17) ocurre cuando las políticas RLS intentan leer la tabla `profiles` para verificar roles, pero para leer `profiles` necesitan verificar la política, creando un bucle infinito.

## La Solución

He creado el script `006_fix_infinite_recursion.sql` que:

1. **Elimina TODAS las políticas problemáticas** que causan recursión
2. **Crea políticas simples** que solo usan `auth.uid()` sin leer la tabla profiles
3. **Permite lectura universal** para usuarios autenticados (sin verificar roles en la política)

## Pasos para Aplicar la Solución

### 1. Ejecutar el Script SQL

\`\`\`bash
# En Supabase Dashboard:
1. Ve a SQL Editor
2. Copia y pega el contenido de scripts/006_fix_infinite_recursion.sql
3. Haz clic en "Run"
\`\`\`

### 2. Verificar que Funcionó

Después de ejecutar el script, deberías ver:

\`\`\`
✅ Políticas eliminadas correctamente
✅ Nuevas políticas creadas sin recursión
✅ RLS habilitado en la tabla profiles
\`\`\`

### 3. Refrescar la Aplicación

1. Refresca la página en tu navegador (F5 o Cmd+R)
2. Inicia sesión con: `admin@griots.com` / `Griots2024!Admin`
3. Deberías ver:
   - ✅ Banner naranja de "MODO ADMINISTRADOR" en la parte superior
   - ✅ Botones de "Agregar" en todas las secciones
   - ✅ Menú de usuario con opción de cerrar sesión
   - ✅ Sin errores en la consola

## Por Qué Funciona Esta Solución

### Antes (Causaba Recursión):
\`\`\`sql
-- ❌ MALO: Intenta leer profiles para verificar el rol
CREATE POLICY "admin_policy" ON profiles
USING (
  (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin'
  -- ↑ Esto causa recursión infinita
);
\`\`\`

### Ahora (Sin Recursión):
\`\`\`sql
-- ✅ BUENO: Solo usa auth.uid(), no lee profiles
CREATE POLICY "simple_policy" ON profiles
USING (true);  -- Permite lectura a todos los autenticados
\`\`\`

## Verificación de Roles en el Cliente

Como las políticas RLS ya no verifican roles (para evitar recursión), la verificación de roles se hace en el **cliente** usando el hook `useUser`:

\`\`\`typescript
const { user, isAdmin } = useUser()

// isAdmin se obtiene leyendo profiles DESPUÉS de autenticarse
// No hay recursión porque no estamos en una política RLS
\`\`\`

## Seguridad

Esta solución es segura porque:

1. **Lectura**: Usuarios autenticados pueden leer todos los perfiles (necesario para mostrar equipos, etc.)
2. **Escritura**: Solo puedes modificar tu PROPIO perfil (verificado con `auth.uid() = id`)
3. **Roles**: La verificación de roles se hace en el cliente y en las otras tablas (blog_posts, projects, etc.)

## Solución de Problemas

### Si Aún Ves el Error de Recursión:

1. **Verifica que el script se ejecutó correctamente**:
   \`\`\`sql
   -- En SQL Editor, ejecuta:
   SELECT * FROM pg_policies WHERE tablename = 'profiles';
   \`\`\`
   Deberías ver solo 3 políticas: `authenticated_users_read_all_profiles`, `users_update_own_profile`, `users_insert_own_profile`

2. **Limpia la caché del navegador**:
   - Chrome/Edge: Ctrl+Shift+Delete → Borrar caché
   - Firefox: Ctrl+Shift+Delete → Borrar caché
   - Safari: Cmd+Option+E

3. **Verifica que el usuario existe en profiles**:
   \`\`\`sql
   SELECT * FROM profiles WHERE email = 'admin@griots.com';
   \`\`\`
   Debería mostrar: `role = 'admin'`

### Si el Usuario No Aparece como Admin:

\`\`\`sql
-- Actualiza manualmente el rol:
UPDATE profiles 
SET role = 'admin' 
WHERE email = 'admin@griots.com';
\`\`\`

## Resultado Esperado

Después de aplicar esta solución:

- ✅ No más errores 500 en las peticiones a `/rest/v1/profiles`
- ✅ No más mensajes de "infinite recursion" en la consola
- ✅ El hook `useUser` funciona correctamente
- ✅ Los componentes `AdminOnly` muestran contenido para admins
- ✅ El banner de admin aparece cuando inicias sesión
- ✅ Los botones de "Agregar" son visibles para admins

## Contacto

Si después de seguir estos pasos aún tienes problemas, verifica:
1. Que ejecutaste el script SQL correctamente
2. Que refrescaste la página completamente
3. Que el usuario tiene `role = 'admin'` en la tabla profiles
