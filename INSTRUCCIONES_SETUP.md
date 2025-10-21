# 🚀 Instrucciones de Configuración - Griots Comunicaciones

## Paso 1: Ejecutar el Script SQL en Supabase

1. **Abre tu proyecto de Supabase**
   - Ve a [https://supabase.com/dashboard](https://supabase.com/dashboard)
   - Selecciona tu proyecto

2. **Abre el SQL Editor**
   - En el menú lateral, haz clic en "SQL Editor"
   - Haz clic en "New query"

3. **Copia y pega el script**
   - Abre el archivo `scripts/000_setup_complete.sql`
   - Copia TODO el contenido
   - Pégalo en el SQL Editor de Supabase

4. **Ejecuta el script**
   - Haz clic en el botón "Run" (o presiona Ctrl+Enter)
   - Espera a que termine (debería tomar unos segundos)
   - Verás un mensaje de éxito

## Paso 2: Crear el Usuario Administrador

Ahora necesitas crear tu usuario admin manualmente en Supabase:

1. **Ve a Authentication**
   - En el menú lateral de Supabase, haz clic en "Authentication"
   - Haz clic en "Users"

2. **Crea un nuevo usuario**
   - Haz clic en "Add user" → "Create new user"
   - Ingresa:
     - **Email**: `admin@griots.com` (o el email que prefieras)
     - **Password**: `Griots2024!Admin` (o la contraseña que prefieras)
   - Marca la opción "Auto Confirm User" ✅
   - Haz clic en "Create user"

3. **Asignar rol de admin**
   - Una vez creado el usuario, copia su UUID (ID)
   - Ve al SQL Editor nuevamente
   - Ejecuta este comando (reemplaza `TU_USER_ID` con el UUID que copiaste):

\`\`\`sql
UPDATE profiles 
SET role = 'admin', full_name = 'Administrador Griots'
WHERE id = 'TU_USER_ID';
\`\`\`

## Paso 3: Verificar la Configuración

1. **Verifica las tablas**
   - Ve a "Table Editor" en Supabase
   - Deberías ver estas tablas:
     - ✅ profiles
     - ✅ blog_posts
     - ✅ portfolio_projects
     - ✅ team_members
     - ✅ radio_schedule
     - ✅ upcoming_streams
     - ✅ radio_config
     - ✅ streaming_sessions

2. **Verifica el storage**
   - Ve a "Storage" en Supabase
   - Deberías ver estos buckets:
     - ✅ blog-images
     - ✅ portfolio-images
     - ✅ team-images

3. **Verifica el usuario admin**
   - Ve a "Table Editor" → "profiles"
   - Busca tu usuario
   - Verifica que el campo `role` sea `admin`

## Paso 4: Probar el Login

1. **Ve a tu sitio web**
   - Abre tu aplicación en el navegador
   - Ve a `/auth/login`

2. **Inicia sesión**
   - Email: `admin@griots.com` (o el que creaste)
   - Password: `Griots2024!Admin` (o la que creaste)
   - Haz clic en "Iniciar Sesión"

3. **Verifica el acceso**
   - Deberías ser redirigido a `/admin`
   - Deberías ver el panel de administración
   - En el header, deberías ver tu email con un badge "ADMIN"

## 🎉 ¡Listo!

Ahora puedes:
- ✅ Iniciar sesión como administrador
- ✅ Agregar nuevas historias al blog
- ✅ Agregar proyectos al portafolio
- ✅ Agregar miembros al equipo
- ✅ Programar transmisiones
- ✅ Configurar la radio
- ✅ Registrar nuevos administradores

## 🆘 Solución de Problemas

### Error: "Invalid login credentials"
- Verifica que el usuario exista en Authentication → Users
- Verifica que el usuario esté confirmado (Auto Confirm User)
- Verifica que la contraseña sea correcta

### Error: "relation profiles does not exist"
- El script SQL no se ejecutó correctamente
- Vuelve a ejecutar el script completo en SQL Editor

### No puedo ver el panel de admin
- Verifica que el campo `role` en la tabla `profiles` sea `admin`
- Ejecuta: `SELECT * FROM profiles WHERE email = 'tu@email.com';`
- Si el role no es `admin`, ejecuta: `UPDATE profiles SET role = 'admin' WHERE email = 'tu@email.com';`

### Las imágenes no se suben
- Verifica que los buckets de storage existan
- Verifica que las políticas de storage estén creadas
- Revisa la consola del navegador para ver errores específicos

## 📧 Credenciales por Defecto

**Email**: `admin@griots.com`  
**Password**: `Griots2024!Admin`

⚠️ **IMPORTANTE**: Cambia estas credenciales después del primer login por seguridad.

## 🔐 Crear Más Administradores

Una vez que hayas iniciado sesión como admin:

1. Ve al panel de administración (`/admin`)
2. En la sección "Gestión de Usuarios"
3. Busca el usuario que quieres hacer admin
4. Haz clic en "Cambiar a Admin"

O desde SQL Editor:

\`\`\`sql
UPDATE profiles 
SET role = 'admin'
WHERE email = 'nuevo-admin@email.com';
