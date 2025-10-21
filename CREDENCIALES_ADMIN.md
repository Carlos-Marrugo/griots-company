# Credenciales de Administrador

## Usuario Admin Principal

**Email:** `admin@griots.com`  
**Contraseña:** `Griots2024!Admin`

## Pasos para Configurar el Admin

1. **Ejecutar los scripts SQL en orden:**
   - `001_create_profiles_and_roles.sql` (ya ejecutado)
   - `002_create_content_tables.sql` (nuevo)
   - `003_create_admin_user.sql` (referencia)

2. **Crear el usuario en Supabase:**
   - Ve a tu panel de Supabase: https://supabase.com/dashboard
   - Authentication > Users > "Add User"
   - Email: `admin@griots.com`
   - Password: `Griots2024!Admin`
   - Confirma el email automáticamente

3. **Convertir el usuario en admin:**
   \`\`\`sql
   UPDATE profiles 
   SET role = 'admin' 
   WHERE email = 'admin@griots.com';
   \`\`\`

## Funcionalidades del Admin

Una vez iniciada sesión como admin, podrás:

- ✅ **Iniciar/detener transmisiones en vivo**
- ✅ **Agregar nuevas historias/blog posts** con imágenes
- ✅ **Agregar proyectos al portafolio** con categorías y galerías
- ✅ **Gestionar miembros del equipo** con fotos y roles
- ✅ **Programar horarios de radio** por día y hora
- ✅ **Agregar próximas transmisiones** con fechas y descripciones
- ✅ **Registrar nuevos administradores**
- ✅ **Gestionar usuarios y roles**

## Crear Más Administradores

Como admin, puedes registrar nuevos administradores desde:
- Panel de Admin > Gestión de Usuarios > Cambiar Rol a "Admin"

O directamente en la base de datos:
\`\`\`sql
UPDATE profiles 
SET role = 'admin' 
WHERE email = 'nuevo-admin@ejemplo.com';
\`\`\`

## Seguridad

- Cambia la contraseña después del primer inicio de sesión
- No compartas las credenciales de admin
- Usa contraseñas fuertes para nuevos admins
- Revisa regularmente los usuarios con rol de admin
