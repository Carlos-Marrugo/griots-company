# Guía Completa de Funciones de Administrador

## 🎯 Resumen

Este documento explica todas las funcionalidades disponibles para usuarios administradores en el sitio web de Griots Comunicaciones.

---

## 🔐 Acceso al Sistema

### Credenciales de Administrador Principal

\`\`\`
Email: admin@griots.com
Contraseña: Griots2024!Admin
\`\`\`

### Iniciar Sesión

1. Ve a `/auth/login` o haz clic en "Iniciar Sesión" en el header
2. Ingresa tus credenciales
3. Serás redirigido automáticamente según tu rol:
   - **Admin**: Panel de administración (`/admin`)
   - **Usuario normal**: Página de inicio (`/`)

---

## 🎨 Diferencias Visuales: Admin vs Usuario Normal

### Vista de Administrador

Cuando inicias sesión como admin, verás:

1. **Banner Naranja Superior**: Indica que estás en "Modo Administrador" con acceso al Panel de Control
2. **Botones de Agregar (+)**: Aparecen en todas las secciones donde puedes agregar contenido
3. **Botón "Iniciar Transmisión"**: En la sección de transmisiones en vivo
4. **Menú de Usuario**: Muestra badge "ADMIN" y opciones adicionales

### Vista de Usuario Normal

Los usuarios normales solo ven:
- Contenido público
- Botón de "Iniciar Sesión"
- Sin botones de administración

---

## 📋 Funcionalidades por Página

### 1. Página de Inicio (`/`)

#### Sección: Últimas Historias
- **Botón**: "Agregar Nueva Historia"
- **Función**: Abre diálogo para crear un nuevo post de blog
- **Campos**:
  - Título
  - Slug (URL amigable)
  - Extracto
  - Contenido completo
  - Categoría
  - Imagen de portada
  - Estado (Publicado/Borrador)

#### Sección: Transmisiones en Vivo
- **Botón Rojo**: "Iniciar Transmisión"
  - Inicia una transmisión en vivo inmediatamente
- **Botón Naranja**: "Programar Transmisión"
  - Programa una transmisión futura
  - **Campos**:
    - Título
    - Descripción
    - Fecha y hora
    - ID de video de YouTube
    - Duración estimada

---

### 2. Página de Historias/Blog (`/blog`)

#### Funcionalidades Admin
- **Botón**: "Agregar Nueva Historia" (en el hero)
- **Función**: Crear nuevos posts de blog
- **Características**:
  - Subida de imagen de portada
  - Editor de contenido
  - Sistema de categorías
  - Tags/etiquetas
  - Control de publicación

#### Contenido Dinámico
- Los posts se cargan desde la base de datos
- Se combinan con posts estáticos de ejemplo
- Filtrado por categoría
- Búsqueda por texto

---

### 3. Página de Portafolio (`/portfolio`)

#### Funcionalidades Admin
- **Botón**: "Agregar Nuevo Proyecto" (en el hero)
- **Campos del Proyecto**:
  - Título del proyecto
  - Categoría (Audiovisual, Editorial, Digital, Campañas, Formación)
  - Cliente
  - Año
  - Descripción
  - Imagen de portada
  - Galería de imágenes adicionales
  - URL de video (YouTube)
  - Resultados/impacto
  - Estado de publicación

#### Características
- Modal de vista previa de proyectos
- Filtrado por categoría
- Integración con base de datos

---

### 4. Página Quiénes Somos (`/about`)

#### Sección: Nuestro Equipo
- **Botón**: "Agregar Miembro del Equipo"
- **Campos**:
  - Nombre completo
  - Cargo/Rol
  - Biografía
  - Foto (300x300px recomendado)
  - Orden de aparición
  - Estado activo/inactivo

#### Características
- Fotos cuadradas para uniformidad
- Biografías cortas y descriptivas
- Control de orden de visualización

---

### 5. Página de Radio (`/radio`)

#### Funcionalidades Admin
- **Botón**: "Agregar Programa" (en la sección de programación)
- **Campos del Programa**:
  - Nombre del programa
  - Descripción
  - Día de la semana
  - Hora de inicio
  - Hora de fin
  - Presentador/Host
  - Estado activo

#### Panel de Control de Radio (desde `/admin`)
- Configurar URL del stream de radio
- Actualizar programa actual
- Cambiar presentador en vivo
- Activar/desactivar transmisión

---

### 6. Página de Transmisiones en Vivo (`/live`)

#### Funcionalidades Admin
- **Botón**: "Iniciar Transmisión" (botón rojo)
- **Botón**: "Programar Transmisión" (botón naranja)

#### Próximas Transmisiones
- Lista de transmisiones programadas
- Edición de transmisiones futuras
- Cancelación de eventos

---

## 🎛️ Panel de Administración (`/admin`)

### Acceso
- URL: `/admin`
- Solo accesible para usuarios con rol "admin"
- Redirige a login si no estás autenticado

### Secciones del Panel

#### 1. Control de Transmisiones
- **Iniciar/Detener Stream**: Control en tiempo real
- **Configurar YouTube ID**: ID del video en vivo
- **Título y Descripción**: Información de la transmisión
- **Estado**: Indicador visual de transmisión activa

#### 2. Control de Radio
- **URL del Stream**: Configurar fuente de audio
- **Programa Actual**: Actualizar en tiempo real
- **Presentador**: Cambiar host actual
- **Estado**: Activar/desactivar radio

#### 3. Gestión de Usuarios
- **Lista de Usuarios**: Ver todos los usuarios registrados
- **Cambiar Roles**: Convertir usuarios en admins y viceversa
- **Información**: Email y fecha de registro
- **Acciones**: Botones para cambiar rol

---

## 📝 Flujo de Trabajo Recomendado

### Para Agregar Contenido Nuevo

1. **Inicia sesión** como administrador
2. **Navega** a la página correspondiente
3. **Busca** el botón naranja con ícono "+"
4. **Completa** el formulario con toda la información
5. **Sube** las imágenes necesarias
6. **Revisa** la vista previa si está disponible
7. **Publica** o guarda como borrador

### Para Gestionar Transmisiones

1. **Planificación**:
   - Programa transmisiones futuras desde `/live`
   - Configura título, descripción y fecha

2. **Antes de Transmitir**:
   - Ve al panel de admin (`/admin`)
   - Configura el YouTube ID
   - Verifica el título y descripción

3. **Durante la Transmisión**:
   - Haz clic en "Iniciar Transmisión"
   - Monitorea el estado en el panel
   - La transmisión aparecerá automáticamente en `/live`

4. **Después de Transmitir**:
   - Haz clic en "Detener Transmisión"
   - El sistema volverá al estado "Próximamente"

### Para Gestionar Radio

1. **Configuración Inicial**:
   - Ve a `/admin`
   - Configura la URL del stream de radio
   - Activa la transmisión

2. **Actualización de Programación**:
   - Ve a `/radio`
   - Haz clic en "Agregar Programa"
   - Completa horarios y presentadores

3. **Durante Programas**:
   - Actualiza "Programa Actual" en el panel admin
   - Cambia el presentador según corresponda

---

## 🔒 Seguridad y Permisos

### Row Level Security (RLS)

Todas las tablas tienen políticas de seguridad:

- **Lectura**: Todos pueden ver contenido publicado
- **Escritura**: Solo admins pueden crear/editar
- **Eliminación**: Solo admins pueden eliminar

### Roles de Usuario

- **admin**: Acceso completo a todas las funciones
- **user**: Solo lectura de contenido público

### Cambiar Roles

Solo los administradores pueden cambiar roles:
1. Ve a `/admin`
2. Sección "Gestión de Usuarios"
3. Encuentra el usuario
4. Haz clic en "Hacer Admin" o "Hacer Usuario"

---

## 📊 Base de Datos

### Tablas Principales

1. **profiles**: Información de usuarios y roles
2. **blog_posts**: Posts del blog/historias
3. **portfolio_projects**: Proyectos del portafolio
4. **team_members**: Miembros del equipo
5. **radio_schedule**: Programación de radio
6. **streaming_sessions**: Transmisiones programadas
7. **radio_config**: Configuración de la radio

### Storage Buckets

1. **blog-images**: Imágenes de posts
2. **portfolio-images**: Imágenes de proyectos
3. **team-photos**: Fotos del equipo

---

## 🎨 Guía de Imágenes para Admins

### Dimensiones Recomendadas

| Tipo | Dimensión | Formato | Peso Máx |
|------|-----------|---------|----------|
| Banner Principal | 1920x1080px | JPG/PNG | 500KB |
| Post de Blog | 800x600px | JPG/PNG | 300KB |
| Proyecto Portafolio | 800x600px | JPG/PNG | 300KB |
| Foto de Equipo | 300x300px | JPG/PNG | 200KB |
| Logo Aliado | 400x200px | PNG | 100KB |

### Tips de Calidad

- Usa imágenes de alta resolución
- Optimiza antes de subir (usa TinyPNG o similar)
- Mantén consistencia en el estilo
- Usa fotos profesionales para el equipo

---

## 🚨 Solución de Problemas

### No veo los botones de administración

**Solución**:
1. Verifica que iniciaste sesión
2. Confirma que tu usuario tiene rol "admin" en la base de datos
3. Refresca la página (Ctrl+F5)
4. Limpia caché del navegador

### No puedo subir imágenes

**Solución**:
1. Verifica el tamaño del archivo (máx 5MB)
2. Usa formatos JPG o PNG
3. Verifica tu conexión a internet
4. Intenta con otra imagen

### La transmisión no aparece

**Solución**:
1. Verifica el YouTube ID en el panel admin
2. Confirma que el video está configurado como "En vivo"
3. Verifica que hiciste clic en "Iniciar Transmisión"
4. Refresca la página `/live`

### No puedo cambiar roles de usuarios

**Solución**:
1. Solo admins pueden cambiar roles
2. Verifica que estás en `/admin`
3. Refresca la lista de usuarios
4. Verifica la conexión a Supabase

---

## 📞 Soporte

Si encuentras problemas que no puedes resolver:

1. Revisa esta guía completa
2. Verifica la consola del navegador (F12) para errores
3. Contacta al equipo técnico con:
   - Descripción del problema
   - Pasos para reproducirlo
   - Capturas de pantalla
   - Mensajes de error

---

## ✅ Checklist de Administrador

### Diario
- [ ] Verificar transmisiones programadas
- [ ] Actualizar programa de radio actual
- [ ] Revisar comentarios/mensajes

### Semanal
- [ ] Publicar al menos 1 historia nueva
- [ ] Actualizar programación de radio
- [ ] Revisar y aprobar contenido pendiente

### Mensual
- [ ] Agregar nuevo proyecto al portafolio
- [ ] Actualizar información del equipo si hay cambios
- [ ] Revisar y actualizar aliados estratégicos
- [ ] Backup de contenido importante

---

## 🎓 Mejores Prácticas

1. **Contenido de Calidad**: Siempre revisa ortografía y gramática
2. **Imágenes Optimizadas**: Comprime antes de subir
3. **Información Completa**: Llena todos los campos relevantes
4. **Consistencia**: Mantén el mismo estilo en todo el contenido
5. **Actualización Regular**: Mantén el sitio fresco con contenido nuevo
6. **Backup**: Guarda copias de contenido importante
7. **Seguridad**: No compartas credenciales de admin

---

**Última actualización**: Enero 2025
**Versión**: 1.0
