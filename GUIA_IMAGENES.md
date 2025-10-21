# Guía de Imágenes para Griots Comunicaciones

Esta guía detalla todas las imágenes que necesitas reemplazar con tus propias fotos, incluyendo las dimensiones exactas y ubicaciones.

## 🎬 PÁGINA DE INICIO (/)

### 1. Banner Principal / Hero Section
- **Archivo**: `/public/hero-video.mp4` (video) o `/public/caribbean-landscape-with-film-production-crew.jpg` (imagen de respaldo)
- **Dimensiones recomendadas**: 
  - Video: 1920x1080px (Full HD) o 3840x2160px (4K)
  - Imagen: 1920x1080px mínimo
- **Formato**: MP4 para video, JPG/PNG para imagen
- **Descripción**: Video o imagen de fondo del banner principal. Debe mostrar producción audiovisual o paisaje caribeño
- **Ubicación en código**: `components/sections/hero-section.tsx`

### 2. Logos de Aliados/Partners
- **Archivos**: 
  - `/public/funsarep-logo.jpg` - 400x200px
  - `/public/ipcc-logo-representation.png` - 400x200px
  - `/public/fundaci-n-santo-domingo-logo.jpg` - 400x200px
  - `/public/generic-global-partnership-logo.png` - 400x200px
- **Dimensiones**: 400x200px (proporción 2:1)
- **Formato**: PNG con fondo transparente (recomendado) o JPG
- **Descripción**: Logos de organizaciones aliadas
- **Ubicación en código**: `components/sections/partners-section.tsx`

---

## 👥 PÁGINA QUIÉNES SOMOS (/about)

### 3. Imagen de Historia/Equipo en Producción
- **Archivo**: `/public/caribbean-landscape-with-film-production-crew.jpg`
- **Dimensiones**: 600x400px (proporción 3:2)
- **Formato**: JPG/PNG
- **Descripción**: Foto del equipo trabajando en producción o imagen representativa de la empresa
- **Ubicación en código**: `app/about/page.tsx` (línea ~150)

### 4. Fotos del Equipo (4 personas)
- **Archivos**: Actualmente usando placeholders
  - Miembro 1: `/public/team/maria-gonzalez.jpg`
  - Miembro 2: `/public/team/carlos-mendoza.jpg`
  - Miembro 3: `/public/team/ana-rodriguez.jpg`
  - Miembro 4: `/public/team/luis-herrera.jpg`
- **Dimensiones**: 300x300px (cuadradas, 1:1)
- **Formato**: JPG/PNG
- **Descripción**: Fotos profesionales de los miembros del equipo, preferiblemente con fondo neutro
- **Ubicación en código**: `app/about/page.tsx` (línea ~250)
- **Nota**: Debes actualizar también los nombres, roles y biografías en el código

---

## 📁 PÁGINA PORTAFOLIO (/portfolio)

### 5. Imágenes de Proyectos
Actualmente hay 8 proyectos de ejemplo. Cada uno necesita:
- **Dimensiones**: 800x600px (proporción 4:3)
- **Formato**: JPG/PNG
- **Archivos sugeridos**:
  - `/public/projects/documental-caribe-1.jpg`
  - `/public/projects/campana-agua-limpia.jpg`
  - `/public/projects/formacion-lideres.jpg`
  - `/public/projects/estrategia-digital-ong.jpg`
  - `/public/projects/serie-web-juventud.jpg`
  - `/public/projects/campana-educacion.jpg`
  - `/public/projects/documental-memoria.jpg`
  - `/public/projects/podcast-voces.jpg`
- **Ubicación en código**: `app/portfolio/page.tsx`

---

## 📝 PÁGINA BLOG (/blog)

### 6. Imágenes de Artículos
- **Dimensiones**: 800x500px (proporción 16:10)
- **Formato**: JPG/PNG
- **Archivos actuales**:
  - `/public/caribbean-documentary.jpg`
  - `/public/social-campaign-water.jpg`
  - `/public/behind-the-scenes-documentary-caribbean.jpg`
  - `/public/community-communication-project.jpg`
- **Ubicación en código**: `app/blog/page.tsx`

---

## 📻 PÁGINA RADIO (/radio)

### 7. Imagen de Radio/Estudio
- **Archivo**: `/public/radio-studio.jpg`
- **Dimensiones**: 1200x600px (proporción 2:1)
- **Formato**: JPG/PNG
- **Descripción**: Foto del estudio de radio o equipo de transmisión
- **Ubicación en código**: `app/radio/page.tsx`

---

## 🎥 PÁGINA TRANSMISIONES EN VIVO (/live)

### 8. Imagen de Transmisión
- **Archivo**: `/public/live-streaming-setup.jpg`
- **Dimensiones**: 1200x675px (proporción 16:9)
- **Formato**: JPG/PNG
- **Descripción**: Setup de transmisión en vivo o evento siendo transmitido
- **Ubicación en código**: `app/live/page.tsx`

---

## 📱 ICONOS Y LOGOS

### 9. Logo de Griots
- **Archivos**:
  - `/public/logo.svg` o `/public/logo.png` - Logo principal
  - `/public/favicon.ico` - 32x32px (icono del navegador)
  - `/public/icon-192.png` - 192x192px (PWA)
  - `/public/icon-512.png` - 512x512px (PWA)
- **Formato**: SVG (recomendado) o PNG con fondo transparente
- **Ubicación en código**: `components/layout/header.tsx` y `app/layout.tsx`

---

## 🎨 RECOMENDACIONES GENERALES

### Calidad de Imagen
- Usa imágenes de alta resolución (mínimo 72 DPI para web, 150 DPI ideal)
- Optimiza el tamaño de archivo (usa herramientas como TinyPNG o Squoosh)
- Mantén los archivos JPG bajo 500KB y PNG bajo 1MB cuando sea posible

### Estilo Visual
- Mantén coherencia en el estilo fotográfico (colores cálidos del Caribe)
- Usa iluminación natural cuando sea posible
- Incluye elementos que representen la identidad caribeña
- Fotos del equipo: fondo neutro, buena iluminación, expresión profesional pero cercana

### Formato de Nombres
- Usa nombres descriptivos en minúsculas
- Separa palabras con guiones: `equipo-produccion.jpg`
- Evita espacios y caracteres especiales
- Incluye el tipo de contenido: `proyecto-`, `team-`, `blog-`

---

## 📋 CHECKLIST DE IMÁGENES

- [ ] Video/Imagen hero principal (1920x1080px)
- [ ] 4 logos de aliados (400x200px cada uno)
- [ ] Imagen equipo en producción (600x400px)
- [ ] 4 fotos del equipo (300x300px cada una)
- [ ] 8 imágenes de proyectos (800x600px cada una)
- [ ] 4 imágenes de blog (800x500px cada una)
- [ ] Imagen estudio de radio (1200x600px)
- [ ] Imagen transmisión en vivo (1200x675px)
- [ ] Logo principal (SVG o PNG)
- [ ] Favicon e iconos PWA (32px, 192px, 512px)

---

## 🔧 CÓMO REEMPLAZAR LAS IMÁGENES

1. **Prepara tus imágenes** con las dimensiones indicadas
2. **Nombra los archivos** según la guía
3. **Sube las imágenes** a la carpeta `/public/` correspondiente
4. **Actualiza el código** si cambiaste los nombres de archivo
5. **Verifica** que las imágenes se vean correctamente en todas las páginas

Para subir imágenes al proyecto:
- Coloca los archivos en la carpeta `public/` del proyecto
- Las imágenes estarán disponibles en la ruta `/nombre-archivo.jpg`
- No necesitas reiniciar el servidor de desarrollo
