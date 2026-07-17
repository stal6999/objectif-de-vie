import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createServerSupabaseClient } from '@/lib/supabase-server'
import TaskCard from '@/components/TaskCard'

const CHARACTER_STATES = ['🧒', '🧑', '👨', '👨‍💼', '🧔‍♂️', '👨‍🦳', '🧙‍♂️', '⚔️', '🦸‍♂️', '👑']

function getXPForNextLevel(niveau: number): number {
  if (niveau <= 10) return 100
  if (niveau <= 20) return 250
  if (niveau <= 30) return 500
  if (niveau <= 40) return 1000
  return 2500
}

export default async function DashboardPage() {
  const supabase = await createServerSupabaseClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  const today = new Date().toISOString().split('T')[0]
  const { data: tasks } = await supabase
    .from('taches')
    .select('*')
    .eq('user_id', user.id)
    .or(`date_cible.eq.${today},date_cible.is.null`)
    .order('created_at', { ascending: true })

  const niveau = profile?.niveau ?? 1
  const xp = profile?.xp_current ?? 0
  const xpTotal = profile?.xp_total ?? 0
  const userName = profile?.nom ?? user.email?.split('@')[0] ?? 'Aventurier'
  const axeActif = profile?.axe_actif ?? 'professionnel'
  const axeLabel = axeActif === 'professionnel' ? '🔥 Professionnel' : axeActif === 'physique' ? '💪 Physique' : '🎨 Loisirs'
  const hasTasks = tasks && tasks.length > 0

  const xpForNextLevel = getXPForNextLevel(niveau)
  const xpProgress = Math.min((xp / xpForNextLevel) * 100, 100)
  const completedTasks = tasks?.filter((t: { statut: string }) => t.statut === 'completed').length ?? 0
  const characterState = CHARACTER_STATES[Math.min(Math.floor(niveau / 5), CHARACTER_STATES.length - 1)]
  const streak = profile?.streak ?? 0

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div className="max-w-lg mx-auto space-y-4">

        <div className="flex items-center justify-between pt-4">
          <div>
            <h1 className="text-white font-bold text-lg">Bonjour {userName} 👋</h1>
            <p className="text-slate-400 text-sm">Axe actif : {axeLabel}</p>
          </div>
          <Link href="/checkin" className="bg-purple-600 text-white text-sm font-medium px-3 py-2 rounded-xl">
            Check-in 📝
          </Link>
        </div>

        {/* Personnage + Niveau */}
        <div className="bg-white/10 backdrop-blur rounded-2xl p-5 flex items-center gap-4">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-4xl shadow-lg shadow-purple-500/30 flex-shrink-0">
            {characterState}
          </div>
          <div className="flex-1 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-white font-bold">Niveau {niveau}</span>
              <span className="text-purple-300 text-sm">{xp} / {xpForNextLevel} XP</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${xpProgress}%` }}
              ></div>
            </div>
            <p className="text-slate-400 text-xs">
              {completedTasks}/{tasks?.length ?? 0} tâches · {xpForNextLevel - xp} XP avant niveau {niveau + 1}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/10 rounded-xl p-3 text-center">
            <div className="text-2xl font-bold text-purple-400">{xpTotal}</div>
            <div className="text-slate-400 text-xs mt-1">XP total</div>
          </div>
          <div className="bg-white/10 rounded-xl p-3 text-center">
            <div className="text-2xl font-bold text-green-400">{completedTasks}</div>
            <div className="text-slate-400 text-xs mt-1">Tâches ✅</div>
          </div>
          <div className="bg-white/10 rounded-xl p-3 text-center">
            <div className="text-2xl font-bold text-yellow-400">🔥 {streak}</div>
            <div className="text-slate-400 text-xs mt-1">Jours</div>
          </div>
        </div>

        {/* Tâches */}
        <div className="space-y-2">
          <h2 className="text-white font-bold text-lg">Tâches du jour</h2>

          {!hasTasks ? (
            <div className="bg-white/10 rounded-2xl p-6 text-center space-y-3">
              <div className="text-4xl">🗺️</div>
              <p className="text-slate-300 font-medium">Aucune tâche pour le moment</p>
              <p className="text-slate-400 text-sm">Complète l&apos;onboarding pour générer tes premières tâches</p>
              <Link
                href="/onboarding"
                className="inline-block mt-2 bg-purple-600 hover:bg-purple-500 text-white font-bold px-5 py-2.5 rounded-xl transition-colors"
              >
                Commencer l&apos;onboarding →
              </Link>
            </div>
          ) : (
            tasks.map((task: { id: string; titre: string; duree: string; xp_valeur: number; statut: string }) => (
              <TaskCard key={task.id} task={task} />
            ))
          )}
        </div>

        {/* Bottom nav */}
        <div className="fixed bottom-0 left-0 right-0 bg-slate-900/90 backdrop-blur border-t border-white/10 p-4">
          <div className="max-w-lg mx-auto flex justify-around">
            <Link href="/dashboard" className="flex flex-col items-center gap-1 text-purple-400">
              <span className="text-xl">🏠</span><span className="text-xs">Accueil</span>
            </Link>
            <Link href="/checkin" className="flex flex-col items-center gap-1 text-slate-500">
              <span className="text-xl">📝</span><span className="text-xs">Check-in</span>
            </Link>
            <Link href="/profile" className="flex flex-col items-center gap-1 text-slate-500">
              <span className="text-xl">👤</span><span className="text-xs">Profil</span>
            </Link>
          </div>
        </div>
        <div className="h-20"></div>
      </div>
    </main>
  )
}
