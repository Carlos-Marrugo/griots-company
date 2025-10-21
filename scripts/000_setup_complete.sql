-- =====================================================
-- SCRIPT COMPLETO DE CONFIGURACIÓN DE BASE DE DATOS
-- Ejecuta este script en Supabase SQL Editor
-- =====================================================

-- 1. CREAR TABLA DE PERFILES CON ROLES
-- =====================================================
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('admin', 'user')),
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Habilitar Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Políticas de seguridad para profiles
CREATE POLICY "Los usuarios pueden ver su propio perfil"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Los usuarios pueden actualizar su propio perfil"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Los admins pueden ver todos los perfiles"
  ON profiles FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Los admins pueden actualizar cualquier perfil"
  ON profiles FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Función para crear perfil automáticamente al registrarse
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, role, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    'user',
    COALESCE(NEW.raw_user_meta_data->>'full_name', '')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger para crear perfil automáticamente
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 2. CREAR TABLAS DE CONTENIDO
-- =====================================================

-- Tabla de posts del blog
CREATE TABLE IF NOT EXISTS blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  excerpt TEXT,
  content TEXT NOT NULL,
  image_url TEXT,
  category TEXT NOT NULL,
  author_id UUID REFERENCES profiles(id),
  published BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Cualquiera puede ver posts publicados"
  ON blog_posts FOR SELECT
  USING (published = true);

CREATE POLICY "Los admins pueden hacer todo con posts"
  ON blog_posts FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Tabla de proyectos del portafolio
CREATE TABLE IF NOT EXISTS portfolio_projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  cover_image TEXT,
  gallery_images TEXT[],
  client TEXT,
  year INTEGER,
  video_url TEXT,
  published BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE portfolio_projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Cualquiera puede ver proyectos publicados"
  ON portfolio_projects FOR SELECT
  USING (published = true);

CREATE POLICY "Los admins pueden hacer todo con proyectos"
  ON portfolio_projects FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Tabla de miembros del equipo
CREATE TABLE IF NOT EXISTS team_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  bio TEXT,
  image_url TEXT,
  social_links JSONB,
  order_index INTEGER DEFAULT 0,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Cualquiera puede ver miembros activos"
  ON team_members FOR SELECT
  USING (active = true);

CREATE POLICY "Los admins pueden hacer todo con miembros"
  ON team_members FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Tabla de programación de radio
CREATE TABLE IF NOT EXISTS radio_schedule (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  day_of_week INTEGER NOT NULL CHECK (day_of_week BETWEEN 0 AND 6),
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  program_name TEXT NOT NULL,
  host TEXT NOT NULL,
  description TEXT,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE radio_schedule ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Cualquiera puede ver programación activa"
  ON radio_schedule FOR SELECT
  USING (active = true);

CREATE POLICY "Los admins pueden hacer todo con programación"
  ON radio_schedule FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Tabla de próximas transmisiones
CREATE TABLE IF NOT EXISTS upcoming_streams (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  scheduled_date TIMESTAMPTZ NOT NULL,
  youtube_video_id TEXT,
  thumbnail_url TEXT,
  status TEXT DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'live', 'completed', 'cancelled')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE upcoming_streams ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Cualquiera puede ver transmisiones programadas"
  ON upcoming_streams FOR SELECT
  USING (status != 'cancelled');

CREATE POLICY "Los admins pueden hacer todo con transmisiones"
  ON upcoming_streams FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Tabla de configuración de radio
CREATE TABLE IF NOT EXISTS radio_config (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  stream_url TEXT NOT NULL,
  is_live BOOLEAN DEFAULT false,
  current_program TEXT,
  current_host TEXT,
  listeners_count INTEGER DEFAULT 0,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE radio_config ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Cualquiera puede ver configuración de radio"
  ON radio_config FOR SELECT
  USING (true);

CREATE POLICY "Los admins pueden actualizar configuración de radio"
  ON radio_config FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Insertar configuración inicial de radio
INSERT INTO radio_config (stream_url, is_live, current_program, current_host)
VALUES ('https://stream.griots.com/radio', false, 'Programa de Prueba', 'DJ Griots')
ON CONFLICT DO NOTHING;

-- Tabla de sesiones de streaming
CREATE TABLE IF NOT EXISTS streaming_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  youtube_video_id TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  is_live BOOLEAN DEFAULT false,
  started_at TIMESTAMPTZ,
  ended_at TIMESTAMPTZ,
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE streaming_sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Cualquiera puede ver sesiones"
  ON streaming_sessions FOR SELECT
  USING (true);

CREATE POLICY "Los admins pueden hacer todo con sesiones"
  ON streaming_sessions FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- 3. CREAR BUCKETS DE STORAGE
-- =====================================================

-- Crear buckets si no existen
INSERT INTO storage.buckets (id, name, public)
VALUES 
  ('blog-images', 'blog-images', true),
  ('portfolio-images', 'portfolio-images', true),
  ('team-images', 'team-images', true)
ON CONFLICT (id) DO NOTHING;

-- Políticas de storage para blog-images
CREATE POLICY "Cualquiera puede ver imágenes de blog"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'blog-images');

CREATE POLICY "Los admins pueden subir imágenes de blog"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'blog-images' AND
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Los admins pueden eliminar imágenes de blog"
  ON storage.objects FOR DELETE
  USING (
    bucket_id = 'blog-images' AND
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Políticas de storage para portfolio-images
CREATE POLICY "Cualquiera puede ver imágenes de portafolio"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'portfolio-images');

CREATE POLICY "Los admins pueden subir imágenes de portafolio"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'portfolio-images' AND
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Los admins pueden eliminar imágenes de portafolio"
  ON storage.objects FOR DELETE
  USING (
    bucket_id = 'portfolio-images' AND
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Políticas de storage para team-images
CREATE POLICY "Cualquiera puede ver imágenes del equipo"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'team-images');

CREATE POLICY "Los admins pueden subir imágenes del equipo"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'team-images' AND
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Los admins pueden eliminar imágenes del equipo"
  ON storage.objects FOR DELETE
  USING (
    bucket_id = 'team-images' AND
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- =====================================================
-- CONFIGURACIÓN COMPLETADA
-- Ahora puedes crear el usuario admin manualmente
-- =====================================================
