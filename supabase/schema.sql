-- =============================================
-- RPG Objectif de Vie — Schema Supabase
-- =============================================

-- Profiles (étend auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  nom TEXT,
  email TEXT,
  axe_actif TEXT DEFAULT 'professionnel',
  profil_motivation TEXT DEFAULT 'progressif', -- visuel | emotionnel | progressif
  niveau INTEGER DEFAULT 1,
  xp_total INTEGER DEFAULT 0,
  xp_current INTEGER DEFAULT 0,
  streak INTEGER DEFAULT 0,
  character_type TEXT DEFAULT 'reel',  -- reel | fantastique
  character_subtype TEXT,              -- elfe | orc | robot | superhero | reptilien
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Objectifs (générés par Claude via onboarding)
CREATE TABLE IF NOT EXISTS public.objectifs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  axe TEXT NOT NULL, -- professionnel | physique | loisirs
  objectif_final TEXT NOT NULL,
  pourquoi TEXT,
  deadline TEXT,
  plan_annuel JSONB, -- {annee: [...objectifs]}
  plan_mensuel JSONB,
  plan_hebdo JSONB,
  actif BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tâches (générées par Claude)
CREATE TABLE IF NOT EXISTS public.taches (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  objectif_id UUID REFERENCES public.objectifs(id) ON DELETE CASCADE,
  titre TEXT NOT NULL,
  description TEXT,
  duree TEXT, -- court | moyen | long
  xp_valeur INTEGER DEFAULT 10,
  statut TEXT DEFAULT 'pending', -- pending | completed | skipped
  date_cible DATE,
  completed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Check-ins quotidiens
CREATE TABLE IF NOT EXISTS public.check_ins (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  date DATE DEFAULT CURRENT_DATE,
  energie INTEGER,   -- 1-10
  humeur INTEGER,    -- 1-10
  indicateur INTEGER, -- 1-10 (avancement axe)
  victoire TEXT,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, date)
);

-- Log XP (historique des gains)
CREATE TABLE IF NOT EXISTS public.xp_log (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  source TEXT, -- tache | checkin | bonus
  source_id UUID,
  xp_gagne INTEGER NOT NULL,
  niveau_avant INTEGER,
  niveau_apres INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- RLS (Row Level Security)
-- =============================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.objectifs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.taches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.check_ins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.xp_log ENABLE ROW LEVEL SECURITY;

-- Chaque user voit uniquement ses propres données
CREATE POLICY "users_own_profiles" ON public.profiles FOR ALL USING (auth.uid() = id);
CREATE POLICY "users_own_objectifs" ON public.objectifs FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "users_own_taches" ON public.taches FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "users_own_checkins" ON public.check_ins FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "users_own_xp_log" ON public.xp_log FOR ALL USING (auth.uid() = user_id);

-- Auto-créer le profil à l'inscription
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, nom)
  VALUES (NEW.id, NEW.email, COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- =============================================
-- MIGRATIONS (si tables déjà existantes)
-- Exécuter séparément si la DB est déjà créée :
-- ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS streak INTEGER DEFAULT 0;
-- ALTER TABLE public.check_ins ADD COLUMN IF NOT EXISTS indicateur INTEGER;
-- ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS character_type TEXT DEFAULT 'reel';
-- ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS character_subtype TEXT;
-- =============================================
