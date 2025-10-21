# Guía del Administrador - Griots Comunicaciones

Esta guía explica cómo usar el sistema de administración para gestionar transmisiones en vivo, radio y usuarios.

## 🔐 ACCESO AL SISTEMA

### Iniciar Sesión
1. Ve a: `https://tu-dominio.com/auth/login`
2. Ingresa tu email y contraseña de administrador
3. Serás redirigido automáticamente al panel de administración

### Primera Configuración
Antes de usar el sistema, debes ejecutar los scripts SQL para crear las tablas necesarias:

1. Ve a la carpeta `/scripts/` del proyecto
2. Ejecuta los siguientes scripts en orden:
   - `001_create_profiles_and_roles.sql` - Crea tablas de perfiles y roles
   
Los scripts crean:
- Tabla `profiles` con roles de usuario (admin/user)
- Tabla `streaming_sessions` para gestionar transmisiones
- Tabla `radio_config` para configuración de radio
- Políticas de seguridad (Row Level Security)

---

## 👨‍💼 PANEL DE ADMINISTRACIÓN (/admin)

El panel tiene tres secciones principales:

### 1. 🎥 Control de Transmisiones en Vivo

**Iniciar una transmisión:**
1. Ingresa el **ID del video de YouTube** (ejemplo: `dQw4w9WgXcQ`)
2. Escribe el **título** de la transmisión
3. Agrega una **descripción** (opcional)
4. Haz clic en **"Iniciar Transmisión"**

**Detener una transmisión:**
- Haz clic en **"Detener Transmisión"** en la transmisión activa

**Notas:**
- Solo puede haber una transmisión activa a la vez
- El ID de YouTube se encuentra en la URL: `youtube.com/watch?v=ID_AQUI`
- La transmisión aparecerá automáticamente en `/live` para todos los usuarios

---

### 2. 📻 Control de Radio

**Configurar la radio:**
1. Ingresa la **URL del stream de audio** (ejemplo: `https://streaming.radio.com/stream`)
2. Escribe el **nombre del programa actual**
3. Ingresa el **nombre del presentador**
4. Marca **"Radio en vivo"** si está transmitiendo
5. Haz clic en **"Actualizar Configuración"**

**Formatos de audio soportados:**
- MP3 Stream (`.mp3`)
- AAC Stream (`.aac`)
- OGG Stream (`.ogg`)
- HLS Stream (`.m3u8`)

**Proveedores de streaming recomendados:**
- Shoutcast
- Icecast
- Radio.co
- Live365
- Zeno.FM

---

### 3. 👥 Gestión de Usuarios

**Ver usuarios:**
- Lista de todos los usuarios registrados con su email y rol

**Cambiar rol de usuario:**
1. Encuentra el usuario en la lista
2. Haz clic en **"Cambiar a Admin"** o **"Cambiar a Usuario"**
3. El cambio es inmediato

**Roles disponibles:**
- **Admin**: Acceso completo al panel de administración
- **User**: Acceso solo a contenido público

---

## 🎬 GESTIÓN DE TRANSMISIONES EN VIVO

### Conectar con YouTube

**Opción 1: Transmisión de YouTube existente**
1. Crea una transmisión en YouTube Studio
2. Copia el ID del video de la URL
3. Ingresa el ID en el panel de admin
4. Los usuarios verán la transmisión en `/live`

**Opción 2: Transmitir desde software externo**
1. Configura OBS Studio o similar
2. Conecta con tu cuenta de YouTube
3. Inicia la transmisión en YouTube
4. Copia el ID del video en el panel de admin

**Configuración recomendada de OBS:**
- Resolución: 1920x1080 (Full HD)
- Bitrate: 4500-6000 kbps
- Encoder: x264
- Preset: veryfast
- Keyframe interval: 2 segundos

---

## 📻 GESTIÓN DE RADIO

### Configurar Streaming de Audio

**Paso 1: Obtener URL de Stream**
- Contrata un servicio de streaming de audio
- Obtén la URL del stream (ejemplo: `https://stream.radio.com:8000/live`)

**Paso 2: Configurar en el Panel**
- Ingresa la URL en "URL del Stream"
- Configura el programa y presentador actual
- Activa "Radio en vivo"

**Paso 3: Programación**
La programación semanal se configura en el código:
- Archivo: `components/radio/radio-schedule.tsx`
- Edita los horarios y programas según tu parrilla

### Actualizar Información en Vivo
- Cambia el programa y presentador cuando inicie un nuevo show
- Los usuarios verán la actualización inmediatamente

---

## 🔒 SEGURIDAD

### Mejores Prácticas

**Contraseñas:**
- Usa contraseñas fuertes (mínimo 12 caracteres)
- Combina mayúsculas, minúsculas, números y símbolos
- No compartas credenciales de admin

**Gestión de Usuarios:**
- Revisa periódicamente la lista de usuarios
- Elimina cuentas inactivas
- Solo otorga rol de admin a personas de confianza

**Transmisiones:**
- Verifica el contenido antes de iniciar transmisiones
- Monitorea el chat durante transmisiones en vivo
- Ten un plan de contingencia para problemas técnicos

---

## 🐛 SOLUCIÓN DE PROBLEMAS

### La transmisión no se muestra
- Verifica que el ID de YouTube sea correcto
- Asegúrate de que la transmisión esté pública o no listada
- Revisa que la transmisión esté activa en YouTube

### La radio no reproduce
- Verifica que la URL del stream sea correcta
- Comprueba que el servidor de streaming esté activo
- Prueba la URL directamente en el navegador
- Verifica el formato de audio (debe ser compatible con navegadores)

### No puedo acceder al panel de admin
- Verifica que tu cuenta tenga rol de "admin"
- Limpia la caché del navegador
- Intenta cerrar sesión y volver a iniciar
- Contacta al administrador del sistema

### Los cambios no se guardan
- Verifica tu conexión a internet
- Revisa que Supabase esté configurado correctamente
- Comprueba las variables de entorno
- Revisa la consola del navegador para errores

---

## 📊 ESTADÍSTICAS Y MONITOREO

### Métricas Importantes

**Transmisiones:**
- Número de transmisiones realizadas
- Duración promedio
- Visualizaciones (desde YouTube Analytics)

**Radio:**
- Tiempo de transmisión
- Oyentes simultáneos (desde tu proveedor de streaming)

**Usuarios:**
- Total de usuarios registrados
- Usuarios activos
- Distribución de roles

---

## 🚀 PRÓXIMOS PASOS

### Funcionalidades Futuras
- Dashboard con estadísticas en tiempo real
- Programación automática de transmisiones
- Sistema de notificaciones para usuarios
- Integración con redes sociales
- Chat moderado para transmisiones
- Archivo de transmisiones pasadas

---

## 📞 SOPORTE

Si necesitas ayuda adicional:
1. Revisa esta guía completa
2. Consulta la documentación técnica en `README.md`
3. Revisa los logs del navegador (F12 > Console)
4. Contacta al equipo de desarrollo

---

## ✅ CHECKLIST DEL ADMINISTRADOR

### Configuración Inicial
- [ ] Ejecutar scripts SQL de base de datos
- [ ] Crear cuenta de administrador
- [ ] Configurar URL de streaming de radio
- [ ] Probar transmisión de prueba en YouTube
- [ ] Verificar que todas las páginas carguen correctamente

### Tareas Diarias
- [ ] Revisar transmisiones programadas
- [ ] Actualizar información de radio (programa/presentador)
- [ ] Monitorear usuarios nuevos
- [ ] Verificar que el streaming funcione correctamente

### Tareas Semanales
- [ ] Revisar y actualizar contenido del blog
- [ ] Actualizar portafolio con nuevos proyectos
- [ ] Revisar métricas de audiencia
- [ ] Hacer backup de la base de datos

### Tareas Mensuales
- [ ] Auditar usuarios y roles
- [ ] Revisar y optimizar imágenes
- [ ] Actualizar información de contacto si es necesario
- [ ] Planificar contenido para el próximo mes
