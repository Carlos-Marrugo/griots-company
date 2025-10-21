# Griots Comunicaciones & Producciones

Sitio web oficial de Griots Comunicaciones & Producciones - Empresa de comunicación y producción audiovisual del Caribe colombiano.

## Características

- **Sistema de Autenticación**: Login con Supabase y roles de usuario (admin/user)
- **Panel de Administración**: Control de transmisiones en vivo y gestión de radio
- **Transmisiones en Vivo**: Sistema integrado con YouTube para streaming en vivo
- **Radio en Vivo**: Reproductor de radio con programación semanal
- **Portafolio Interactivo**: Galería de proyectos con filtros y modales
- **Blog de Historias**: Contenido sobre storytelling y comunicación comunitaria
- **SEO Optimizado**: Metadata completa, structured data y sitemap
- **Diseño Responsive**: Optimizado para todos los dispositivos
- **Tema Caribeño**: Paleta de colores inspirada en la identidad regional

## Tecnologías

- **Framework**: Next.js 15 con App Router
- **Base de Datos**: Supabase (PostgreSQL)
- **Autenticación**: Supabase Auth con Row Level Security
- **Estilos**: Tailwind CSS v4
- **Componentes**: shadcn/ui
- **Tipografía**: Geist Sans & Geist Mono
- **SEO**: Next.js Metadata API + Structured Data

## Estructura del Proyecto

\`\`\`
├── app/
│   ├── page.tsx              # Página de inicio
│   ├── about/                # Quiénes somos
│   ├── services/             # Servicios
│   ├── portfolio/            # Portafolio de proyectos
│   ├── blog/                 # Blog de historias
│   ├── contact/              # Contacto
│   ├── live/                 # Transmisiones en vivo
│   ├── social/               # Redes sociales
│   ├── admin/                # Panel de administración
│   ├── login/                # Página de login
│   └── api/                  # API routes
├── components/
│   ├── layout/               # Header y Footer
│   ├── sections/             # Secciones reutilizables
│   ├── social-media/         # Componentes de redes sociales
│   ├── seo/                  # Componentes SEO
│   └── ui/                   # Componentes UI base
├── lib/
│   ├── supabase/             # Cliente Supabase
│   ├── seo/                  # Utilidades SEO
│   └── youtube-api.ts        # Integración con YouTube
├── middleware.ts             # Protección de rutas admin
├── scripts/                  # Scripts SQL para Supabase
└── public/                   # Assets e imágenes
\`\`\`

## Configuración

### Variables de Entorno

El proyecto requiere las siguientes variables de entorno (ya configuradas en v0):

\`\`\`env
# Supabase
SUPABASE_SUPABASE_URL=tu_url_supabase
SUPABASE_SUPABASE_NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_clave_anonima
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=https://tu-dominio.com

# YouTube (opcional)
YOUTUBE_API_KEY=tu_api_key_aqui
NEXT_PUBLIC_YOUTUBE_CHANNEL_ID=tu_channel_id_aqui
\`\`\`

### Instalación Local

\`\`\`bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Construir para producción
npm run build

# Iniciar servidor de producción
npm start
\`\`\`

### Configuración de Supabase

1. **Crear proyecto en Supabase**
   - Ve a [supabase.com](https://supabase.com) y crea un proyecto
   - Guarda las credenciales (URL y anon key)

2. **Ejecutar scripts SQL**
   - Ve a SQL Editor en Supabase
   - Ejecuta el script `scripts/001_create_profiles_and_roles.sql`
   - Esto creará las tablas necesarias y políticas de seguridad

3. **Crear primer usuario admin**
   \`\`\`sql
   -- Después de registrar un usuario, actualiza su rol a admin
   UPDATE profiles 
   SET role = 'admin' 
   WHERE email = 'tu-email@ejemplo.com';
   \`\`\`

## Funcionalidades Principales

### 1. Sistema de Autenticación
- Login/registro con email y contraseña
- Roles de usuario (admin/user)
- Row Level Security (RLS) en Supabase
- Middleware para proteger rutas administrativas
- Gestión de sesiones con cookies

### 2. Panel de Administración (Solo Admins)
- **Control de Transmisiones**: Iniciar/detener streams de YouTube
- **Gestión de Radio**: Actualizar URL del stream, programa actual y presentador
- **Administración de Usuarios**: Ver y gestionar roles de usuarios

### 3. Transmisiones en Vivo
- Detección automática de streams activos
- Reproductor integrado de YouTube
- Indicador de estado en vivo
- Programación de eventos

### 4. Radio en Vivo
- Reproductor de audio HTML5
- Controles de play/pause y volumen
- Información del programa actual
- Programación semanal detallada
- Indicador de estado en vivo

### 5. Portafolio
- Filtros por categoría
- Modales con detalles de proyecto
- Galería de imágenes
- Información de clientes

### 6. Blog
- Sistema de categorías
- Búsqueda de artículos
- Páginas individuales de artículos
- Artículos relacionados

### 7. SEO y Posicionamiento
- Metadata completa en todas las páginas
- Keywords optimizados para búsqueda
- Structured Data (Schema.org)
- Sitemap.xml y robots.txt
- Open Graph y Twitter Cards
- Manifest.json para PWA

## Roles y Permisos

### Usuario Regular (user)
- Ver contenido público
- Acceder a transmisiones en vivo
- Escuchar radio
- Contactar a través de formularios

### Administrador (admin)
- Todo lo anterior +
- Acceder al panel de administración (`/admin`)
- Iniciar/detener transmisiones en vivo
- Actualizar información de radio
- Gestionar usuarios y roles

## Personalización

### Colores del Tema

Los colores se definen en `app/globals.css`:

\`\`\`css
--primary: 25 60% 45%;        /* Terracota */
--secondary: 180 65% 50%;     /* Turquesa */
--accent: 40 85% 60%;         /* Dorado */
\`\`\`

### Contenido

El contenido se puede actualizar en:
- Servicios: `app/services/page.tsx`
- Portafolio: `app/portfolio/page.tsx`
- Blog: `app/blog/page.tsx`
- Información de empresa: `app/about/page.tsx`
- Programación de radio: `components/sections/live-stream-section.tsx`

## Despliegue

### Vercel (Recomendado)

Vercel es la plataforma ideal para este proyecto. Ver `DEPLOYMENT.md` para instrucciones detalladas.

**Pasos rápidos:**

1. Haz clic en "Publish" en v0 o sube el código a GitHub
2. Ve a [vercel.com](https://vercel.com) e importa tu repositorio
3. Configura las variables de entorno de Supabase
4. Despliega

**Costos estimados:**
- Plan Hobby (Gratis): Perfecto para comenzar
- Plan Pro ($20/mes): Recomendado para producción

### Configuración de Dominio Personalizado

1. Compra un dominio (ej: griots.com.co)
2. En Vercel, ve a Settings → Domains
3. Agrega tu dominio y configura los registros DNS
4. Vercel configurará automáticamente SSL

Ver `DEPLOYMENT.md` para más detalles sobre:
- Otras opciones de hosting
- Configuración de streaming
- Monitoreo y mantenimiento
- Seguridad y backups

## Estructura de Base de Datos

### Tabla: profiles
- `id` (UUID): ID del usuario
- `email` (TEXT): Email del usuario
- `role` (TEXT): Rol (admin/user)
- `created_at` (TIMESTAMP): Fecha de creación

### Tabla: live_streams
- `id` (UUID): ID del stream
- `is_live` (BOOLEAN): Estado del stream
- `youtube_video_id` (TEXT): ID del video de YouTube
- `title` (TEXT): Título del stream
- `description` (TEXT): Descripción
- `started_at` (TIMESTAMP): Inicio del stream
- `ended_at` (TIMESTAMP): Fin del stream

### Tabla: radio_config
- `id` (UUID): ID de configuración
- `stream_url` (TEXT): URL del stream de radio
- `is_live` (BOOLEAN): Estado de la radio
- `current_show` (TEXT): Programa actual
- `current_host` (TEXT): Presentador actual
- `updated_at` (TIMESTAMP): Última actualización

## Seguridad

- ✅ Row Level Security (RLS) habilitado en todas las tablas
- ✅ Middleware para proteger rutas administrativas
- ✅ Validación de roles en el servidor
- ✅ Variables de entorno seguras
- ✅ SSL/HTTPS en producción
- ✅ Políticas de CORS configuradas

## Soporte

Para preguntas o soporte, contacta a:
- Email: hola@griots.com.co
- WhatsApp: +57 300 123 4567

## Documentación Adicional

- `DEPLOYMENT.md`: Guía completa de despliegue
- `scripts/`: Scripts SQL para configurar Supabase

## Licencia

© 2025 Griots Comunicaciones & Producciones. Todos los derechos reservados.
