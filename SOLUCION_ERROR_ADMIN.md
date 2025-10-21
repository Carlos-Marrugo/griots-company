# Solución al Error de Detección de Admin

## Problema Identificado

El error `500 Internal Server Error` al intentar leer la tabla `profiles` se debe a que las políticas de Row Level Security (RLS) en Supabase están bloqueando el acceso, incluso para usuarios autenticados que intentan leer su propio perfil.

## Solución Paso a Paso

### 1. Ejecutar el Script de Corrección de RLS

Debes ejecutar el script `scripts/005_fix_rls_policies.sql` en Supabase:

1. Ve a tu proyecto en Supabase Dashboard
2. Navega a **SQL Editor**
3. Copia y pega el contenido del archivo `scripts/005_fix_rls_policies.sql`
4. Haz clic en **Run** para ejecutar el script

Este script:
- Elimina las políticas RLS problemáticas
- Crea nuevas políticas más permisivas
- Permite que usuarios autenticados lean todos los perfiles
- Mantiene la seguridad para actualizaciones e inserciones

### 2. Verificar que el Usuario Tiene un Perfil

Después de ejecutar el script, verifica en Supabase:

1. Ve a **Table Editor** → **profiles**
2. Busca tu usuario por email o ID
3. Verifica que el campo `role` sea `'admin'`

Si no existe el perfil, créalo manualmente:

\`\`\`sql
INSERT INTO profiles (id, email, role)
VALUES (
  'TU_USER_ID_AQUI',  -- Obtén esto de Authentication → Users
  'tu-email@ejemplo.com',
  'admin'
);
\`\`\`

### 3. Limpiar Caché y Recargar

1. Cierra sesión completamente
2. Limpia el caché del navegador (Ctrl+Shift+Delete)
3. Recarga la página (Ctrl+F5)
4. Inicia sesión nuevamente

### 4. Verificar los Logs en la Consola

Abre la consola del navegador (F12) y busca estos mensajes:

✅ **Correcto:**
\`\`\`
[v0] useUser: Usuario obtenido: [ID] [email]
[v0] useUser: Perfil obtenido exitosamente: {id, email, role: 'admin'}
[v0] useUser: Rol del usuario: admin
[v0] useUser: ¿Es admin?: true
[v0] AdminOnly: isLoading: false isAdmin: true
\`\`\`

❌ **Incorrecto:**
\`\`\`
[v0] useUser: ERROR al obtener perfil: {...}
[v0] AdminOnly: isLoading: false isAdmin: false
\`\`\`

### 5. Funcionalidades que Deberías Ver Como Admin

Una vez que el sistema detecte correctamente que eres admin, deberías ver:

1. **Banner naranja en la parte superior** con el mensaje "Modo Administrador"
2. **Menú de usuario** con:
   - Tu email
   - Etiqueta "Administrador"
   - Opción "Panel de Admin"
   - Opción "Cerrar Sesión" (en rojo)
3. **Botones de "Agregar"** en todas las secciones:
   - "Agregar Historia" en la página de Blog
   - "Agregar Proyecto" en Portafolio
   - "Agregar Miembro" en Quiénes Somos
   - "Agregar Programa" en Radio
   - "Agregar Transmisión" en En Vivo

## Solución de Problemas Adicionales

### Si Aún No Funciona Después del Script

1. **Verifica las políticas RLS manualmente:**
   \`\`\`sql
   SELECT * FROM pg_policies WHERE tablename = 'profiles';
   \`\`\`

2. **Desactiva temporalmente RLS para probar:**
   \`\`\`sql
   ALTER TABLE profiles DISABLE ROW LEVEL SECURITY;
   \`\`\`
   
   ⚠️ **IMPORTANTE:** Esto es solo para pruebas. Vuelve a activarlo después:
   \`\`\`sql
   ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
   \`\`\`

3. **Verifica que el usuario esté autenticado:**
   - Ve a Supabase Dashboard → Authentication → Users
   - Confirma que tu usuario existe y está activo

### Si el Menú de Usuario No Aparece

El componente `UserMenu` ya está implementado correctamente en el header. Si no lo ves:

1. Verifica que estés en una página que use el layout principal
2. Recarga la página con Ctrl+F5
3. Revisa la consola del navegador por errores

## Contacto de Soporte

Si después de seguir todos estos pasos el problema persiste, revisa:
- Los logs completos de la consola del navegador
- Los logs de Supabase en Dashboard → Logs
- Verifica que todas las variables de entorno estén configuradas correctamente
