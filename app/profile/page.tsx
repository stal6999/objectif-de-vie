import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createServerSupabaseClient } from '@/lib/supabase-server'
import LogoutButton from '@/components/LogoutButton'
import UniversalAvatar from '@/components/UniversalAvatar'

const MOTIVATION_LABELS: Record<string, { icon: string; label: string; desc: string }> = {
  visuel: { icon: '👁️', label: 'Visuel', desc: 'Tu es motivé par les transformations visibles et les animations.' },
  emotionnel: { icon: '💬', label: 'Émotionnel', desc: 'Les messages personnalisés et le soutien te donnent de l\'élan.' },
  progressif: { icon: '✅', label: 'Progressif', desc: 'Les barres de progression et les % cochés te dopent.' },
}

const AXE_LABELS: Record<string, { icon: string; label: string }> = {
  professionnel: { icon: '🔥', label: 'Professionnel' },
  physique: { icon: '💪', label: 'Physique' },
  loisirs: { icon: '🎨', label: 'Loisirs' },
}

export default async function ProfilePage() {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  const { count: totalTaches } = await supabase
    .from('taches')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', user.id)
    .eq('statut', 'completed')

  const { count: totalCheckins } = await supabase
    .from('check_ins')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', user.id)

  const niveau = profile?.niveau ?? 1
  const xpTotal = profile?.xp_total ?? 0
  const streak = profile?.streak ?? 0
  const userName = profile?.nom ?? user.email?.split('@')[0] ?? 'Aventurier'
  const axeActif = profile?.axe_actif ?? 'professionnel'
  const profilMotivation = profile?.profil_motivation ?? null
  const axeInfo = AXE_LABELS[axeActif] ?? { icon: '🔥', label: axeActif }
  const motivationInfo = profilMotivation ? MOTIVATION_LABELS[profilMotivation] : null

  const niveauLabel = niveau <= 10 ? 'Débutant' : niveau <= 20 ? 'Apprenti' : niveau <= 30 ? 'Confirmé' : niveau <= 40 ? 'Expert' : 'Maître'

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div className="max-w-lg mx-auto space-y-5">
        
        <div className="flex items-center justify-between pt-4">
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="text-slate-400 hover:text-white">←</Link>
            <h1 className="text-white font-bold text-xl">Mon Profil</h1>
          </div>
          <LogoutButton />
        </div>

        {/* Personnage */}
        <div className="bg-white/10 rounded-2xl p-6 flex flex-col items-center space-y-4">
          <UniversalAvatar 
            characterType={profile?.character_type}
            characterSubtype={profile?.character_subtype}
            niveau={niveau} 
            size={140} 
          />
          <div className="text-center">
            <h2 className="text-white font-bold text-xl">{userName}</h2>
            <p className="text-purple-300">Niveau {niveau} · {niveauLabel}</p>
            <p className="text-slate-500 text-sm mt-1">{user.email}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="bg-white/10 rounded-2xl p-5 space-y-3">
          <h3 className="text-white font-bold">📊 Statistiques</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/10 rounded-xl p-3 text-center">
              <div className="text-xl font-bold text-purple-400">{xpTotal}</div>
              <div className="text-slate-400 text-xs">XP Total</div>
            </div>
            <div className="bg-white/10 rounded-xl p-3 text-center">
              <div className="text-xl font-bold text-green-400">{totalTaches ?? 0}</div>
              <div className="text-slate-400 text-xs">Tâches complétées</div>
            </div>
            <div className="bg-white/10 rounded-xl p-3 text-center">
              <div className="text-xl font-bold text-yellow-400">🔥 {streak}</div>
              <div className="text-slate-400 text-xs">Jours consécutifs</div>
            </div>
            <div className="bg-white/10 rounded-xl p-3 text-center">
              <div className="text-xl font-bold text-blue-400">{totalCheckins ?? 0}</div>
              <div className="text-slate-400 text-xs">Check-ins</div>
            </div>
          </div>
        </div>

        {/* Axe actif */}
        <div className="bg-white/10 rounded-2xl p-5 space-y-3">
          <h3 className="text-white font-bold">🎯 Axe actif</h3>
          <div className="flex items-center gap-3 bg-purple-500/20 border border-purple-500/30 rounded-xl p-3">
            <span className="text-2xl">{axeInfo.icon}</span>
            <div>
              <div className="text-white font-medium">{axeInfo.label}</div>
            </div>
          </div>
        </div>

        {/* Profil motivation */}
        <div className="bg-white/10 rounded-2xl p-5 space-y-3">
          <h3 className="text-white font-bold">💡 Profil de motivation</h3>
          {motivationInfo ? (
            <div className="flex items-start gap-3 bg-white/5 rounded-xl p-3">
              <span className="text-2xl">{motivationInfo.icon}</span>
              <div>
                <div className="text-white font-medium">{motivationInfo.label}</div>
                <div className="text-slate-400 text-sm mt-1">{motivationInfo.desc}</div>
              </div>
            </div>
          ) : (
            <>
              <p className="text-slate-400 text-sm">Complète l&apos;onboarding pour découvrir ton profil.</p>
              <Link href="/onboarding" className="block text-center bg-purple-600 hover:bg-purple-500 text-white font-medium py-2 rounded-xl transition-colors text-sm">
                Compléter l&apos;onboarding →
              </Link>
            </>
          )}
        </div>

        <div className="h-20"></div>
      </div>

      {/* Bottom nav */}
      <div className="fixed bottom-0 left-0 right-0 bg-slate-900/90 backdrop-blur border-t border-white/10 p-4">
        <div className="max-w-lg mx-auto flex justify-around">
          <Link href="/dashboard" className="flex flex-col items-center gap-1 text-slate-500">
            <span className="text-xl">🏠</span><span className="text-xs">Accueil</span>
          </Link>
          <Link href="/checkin" className="flex flex-col items-center gap-1 text-slate-500">
            <span className="text-xl">📝</span><span className="text-xs">Check-in</span>
          </Link>
          <Link href="/profile" className="flex flex-col items-center gap-1 text-purple-400">
            <span className="text-xl">👤</span><span className="text-xs">Profil</span>
          </Link>
        </div>
      </div>
    </main>
  )
}
