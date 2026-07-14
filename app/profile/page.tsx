import Link from 'next/link'

export default function ProfilePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div className="max-w-lg mx-auto space-y-5">
        
        <div className="flex items-center gap-3 pt-4">
          <Link href="/dashboard" className="text-slate-400 hover:text-white">←</Link>
          <h1 className="text-white font-bold text-xl">Mon Profil</h1>
        </div>

        {/* Personnage */}
        <div className="bg-white/10 rounded-2xl p-6 flex flex-col items-center space-y-4">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-5xl shadow-xl shadow-purple-500/30">
            🧑
          </div>
          <div className="text-center">
            <h2 className="text-white font-bold text-xl">Christophe</h2>
            <p className="text-purple-300">Niveau 1 · Débutant</p>
          </div>
        </div>

        {/* Stats */}
        <div className="bg-white/10 rounded-2xl p-5 space-y-3">
          <h3 className="text-white font-bold">📊 Statistiques</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/10 rounded-xl p-3 text-center">
              <div className="text-xl font-bold text-purple-400">0</div>
              <div className="text-slate-400 text-xs">XP Total</div>
            </div>
            <div className="bg-white/10 rounded-xl p-3 text-center">
              <div className="text-xl font-bold text-green-400">0</div>
              <div className="text-slate-400 text-xs">Tâches complétées</div>
            </div>
            <div className="bg-white/10 rounded-xl p-3 text-center">
              <div className="text-xl font-bold text-yellow-400">0</div>
              <div className="text-slate-400 text-xs">Jours consécutifs</div>
            </div>
            <div className="bg-white/10 rounded-xl p-3 text-center">
              <div className="text-xl font-bold text-blue-400">0</div>
              <div className="text-slate-400 text-xs">Check-ins</div>
            </div>
          </div>
        </div>

        {/* Axe actif */}
        <div className="bg-white/10 rounded-2xl p-5 space-y-3">
          <h3 className="text-white font-bold">🎯 Axe actif</h3>
          <div className="flex items-center gap-3 bg-purple-500/20 border border-purple-500/30 rounded-xl p-3">
            <span className="text-2xl">🔥</span>
            <div>
              <div className="text-white font-medium">Professionnel</div>
              <div className="text-slate-400 text-sm">TC Expertise & Énergie</div>
            </div>
          </div>
        </div>

        {/* Profil motivation */}
        <div className="bg-white/10 rounded-2xl p-5 space-y-3">
          <h3 className="text-white font-bold">💡 Profil de motivation</h3>
          <p className="text-slate-400 text-sm">Complète l&apos;onboarding pour découvrir ton profil.</p>
          <Link href="/onboarding" className="block text-center bg-purple-600 hover:bg-purple-500 text-white font-medium py-2 rounded-xl transition-colors text-sm">
            Compléter l&apos;onboarding →
          </Link>
        </div>

        <div className="h-20"></div>
      </div>
    </main>
  )
}
