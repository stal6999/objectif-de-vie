import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createServerSupabaseClient } from '@/lib/supabase-server'

export default async function Home() {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (user) redirect('/dashboard')

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex flex-col items-center justify-center p-4">
      <div className="max-w-2xl w-full text-center space-y-8">
        
        <div className="space-y-4">
          <div className="text-6xl">⚔️</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white">
            Objectif de Vie
          </h1>
          <p className="text-xl text-purple-200">
            Transforme tes objectifs en aventure épique.
          </p>
          <p className="text-slate-400 max-w-md mx-auto">
            Chaque tâche accomplie fait évoluer ton personnage. 
            L&apos;addiction au jeu devient moteur de réussite dans la vraie vie.
          </p>
        </div>

        <div className="flex justify-center">
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-6xl shadow-2xl shadow-purple-500/30">
            🧑
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur">
            <div className="text-2xl mb-2">🔥</div>
            <div className="text-white font-medium text-sm">Professionnel</div>
            <div className="text-slate-400 text-xs mt-1">Carrière &amp; Projets</div>
          </div>
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur">
            <div className="text-2xl mb-2">💪</div>
            <div className="text-white font-medium text-sm">Physique</div>
            <div className="text-slate-400 text-xs mt-1">Sport &amp; Santé</div>
          </div>
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur">
            <div className="text-2xl mb-2">🎨</div>
            <div className="text-white font-medium text-sm">Loisirs</div>
            <div className="text-slate-400 text-xs mt-1">Passion &amp; Éveil</div>
          </div>
        </div>

        <div className="space-y-3">
          <Link
            href="/auth/signup"
            className="block w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-4 px-8 rounded-xl transition-colors text-lg"
          >
            Commencer mon aventure →
          </Link>
          <Link
            href="/auth/login"
            className="block w-full bg-white/10 hover:bg-white/20 text-white font-medium py-3 px-8 rounded-xl transition-colors"
          >
            J&apos;ai déjà un compte
          </Link>
        </div>

        <p className="text-slate-500 text-sm">
          Gratuit · 50 niveaux · Personnage qui évolue avec toi
        </p>
      </div>
    </main>
  )
}
