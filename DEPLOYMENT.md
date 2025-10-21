# Guía de Despliegue - Griots Comunicaciones

## Opciones de Despliegue

### 1. Vercel (Recomendado)

Vercel es la plataforma ideal para este proyecto Next.js con las siguientes ventajas:

- **Despliegue automático** desde GitHub
- **Optimización automática** de imágenes y assets
- **Edge Functions** para mejor rendimiento global
- **Soporte nativo** para transmisiones y streaming
- **SSL gratuito** y CDN global
- **Dominio personalizado** incluido

#### Pasos para desplegar en Vercel:

1. **Conectar con GitHub**
   - Haz clic en "Publish" en v0 o sube el código a GitHub
   - Ve a [vercel.com](https://vercel.com) e inicia sesión
   - Haz clic en "New Project"
   - Importa tu repositorio de GitHub

2. **Configurar Variables de Entorno**
   - En el dashboard de Vercel, ve a Settings → Environment Variables
   - Agrega las siguientes variables:
     \`\`\`
     SUPABASE_SUPABASE_NEXT_PUBLIC_SUPABASE_URL=tu_url_supabase
     SUPABASE_NEXT_PUBLIC_SUPABASE_ANON_KEY_ANON_KEY=tu_clave_anonima
     NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=https://tu-dominio.com
     \`\`\`

3. **Configurar Dominio Personalizado**
   - Ve a Settings → Domains
   - Agrega tu dominio personalizado
   - Configura los registros DNS según las instrucciones de Vercel
   - Vercel configurará automáticamente SSL

4. **Desplegar**
   - Haz clic en "Deploy"
   - Vercel construirá y desplegará tu aplicación automáticamente
   - Cada push a la rama principal desplegará automáticamente

#### Costos de Vercel:
- **Plan Hobby**: Gratis (perfecto para comenzar)
  - Despliegues ilimitados
  - 100 GB de ancho de banda
  - Dominio personalizado incluido
  
- **Plan Pro**: $20/mes (recomendado para producción)
  - Todo lo del plan Hobby
  - Mejor rendimiento
  - Soporte prioritario
  - Analytics avanzados

### 2. Otras Opciones de Despliegue

#### Netlify
- Similar a Vercel
- Buen soporte para Next.js
- Plan gratuito disponible
- Configuración de dominio personalizado

#### Railway
- Excelente para aplicaciones con base de datos
- $5/mes aproximadamente
- Fácil configuración
- Buen rendimiento

#### DigitalOcean App Platform
- $12/mes aproximadamente
- Control total sobre la infraestructura
- Escalabilidad flexible

## Configuración de Dominio Personalizado

### Pasos generales:

1. **Comprar dominio** (si no lo tienes)
   - Recomendados: Namecheap, GoDaddy, Google Domains
   - Costo: $10-15/año

2. **Configurar DNS**
   - Agrega un registro A apuntando a la IP de tu servidor
   - O agrega un registro CNAME apuntando a tu dominio de Vercel
   
   Ejemplo para Vercel:
   \`\`\`
   Tipo: CNAME
   Nombre: @
   Valor: cname.vercel-dns.com
   \`\`\`

3. **Esperar propagación DNS** (puede tomar hasta 48 horas)

## Configuración de Supabase

1. **Crear proyecto en Supabase**
   - Ve a [supabase.com](https://supabase.com)
   - Crea un nuevo proyecto
   - Guarda las credenciales

2. **Ejecutar scripts SQL**
   - Ve a SQL Editor en Supabase
   - Ejecuta el script `scripts/001_create_profiles_and_roles.sql`
   - Esto creará todas las tablas necesarias

3. **Crear primer usuario admin**
   \`\`\`sql
   -- Después de registrar un usuario, actualiza su rol a admin
   UPDATE profiles 
   SET role = 'admin' 
   WHERE email = 'tu-email@ejemplo.com';
   \`\`\`

## Configuración de Streaming

### YouTube Live
1. Habilita transmisiones en vivo en tu canal de YouTube
2. Obtén el ID del video en vivo
3. Los admins pueden iniciar transmisiones desde `/admin`

### Radio Streaming
1. Configura un servidor de streaming (Icecast/Shoutcast)
2. Opciones recomendadas:
   - **Azuracast**: Gratis, auto-hospedado
   - **Radio.co**: $10-30/mes, gestionado
   - **Live365**: Desde $15/mes
3. Actualiza la URL del stream en el panel de admin

## Monitoreo y Mantenimiento

### Métricas importantes:
- Tiempo de carga de página
- Errores de servidor
- Uso de ancho de banda
- Oyentes/espectadores concurrentes

### Herramientas recomendadas:
- **Vercel Analytics**: Incluido en planes Pro
- **Google Analytics**: Gratis
- **Sentry**: Monitoreo de errores

## Seguridad

### Checklist de seguridad:
- ✅ Variables de entorno configuradas correctamente
- ✅ RLS (Row Level Security) habilitado en Supabase
- ✅ SSL/HTTPS configurado
- ✅ Políticas de CORS configuradas
- ✅ Rate limiting en APIs
- ✅ Validación de formularios

## Backup y Recuperación

### Supabase:
- Backups automáticos diarios (incluidos en plan gratuito)
- Exportación manual disponible

### Código:
- Repositorio en GitHub (backup automático)
- Tags de versión para releases importantes

## Soporte y Recursos

- **Documentación Next.js**: https://nextjs.org/docs
- **Documentación Vercel**: https://vercel.com/docs
- **Documentación Supabase**: https://supabase.com/docs
- **Comunidad Vercel**: https://vercel.com/community

## Costos Estimados Mensuales

### Configuración Básica (Gratis - $25/mes):
- Vercel Hobby: Gratis
- Supabase Free: Gratis
- Dominio: ~$1/mes (anual)
- Total: ~$1/mes

### Configuración Profesional ($50-100/mes):
- Vercel Pro: $20/mes
- Supabase Pro: $25/mes
- Dominio: ~$1/mes
- Radio Streaming: $15-30/mes
- Total: $61-76/mes

### Configuración Empresarial ($200+/mes):
- Vercel Enterprise: Personalizado
- Supabase Team: $599/mes
- CDN adicional
- Streaming dedicado
