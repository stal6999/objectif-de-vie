'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function CheckinPage() {
  const [energie, setEnergie] = useState(5)
  const [humeur, setHumeur] = useState(5)
  const [indicateur, setIndicateur] = useState(5)
  const [victoire, setVictoire] = useState('')
  const [apprentissage, setApprentissage] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [xpGagneResult, setXpGagneResult] = useState(0)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const xpPreview = 5 + (victoire.trim() ? 5 : 0)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/checkin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ energie, humeur, indicateur, victoire, apprentissage }),
      })
      const data = await res.json()
      if (res.ok) {
        setXpGagneResult(data.xpGagne)
        setSubmitted(true)
        setTimeout(() => router.push('/dashboard'), 2500)
      } else if (data.alreadyDone) {
        setError('Tu as déjà fait ton check-in aujourd\'hui. Reviens demain ! 😊')
      } else {
        setError('Une erreur est survenue. Réessaie.')
      }
    } catch {
      setError('Connexion impossible. Vérifie ta connexion.')
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
        <div className="text-center space-y-4">
          <div className="text-6xl animate-bounce">⭐</div>
          <h1 className="text-2xl font-bold text-white">Bravo !</h1>
          <p className="text-purple-300 text-lg font-bold">+{xpGagneResult} XP gagnés !</p>
          <p className="text-slate-400">Check-in enregistré. Retour au dashboard...</p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div className="max-w-lg mx-auto space-y-5">
        
        <div className="flex items-center gap-3 pt-4">
          <Link href="/dashboard" className="text-slate-400 hover:text-white">←</Link>
          <h1 className="text-white font-bold text-xl">Check-in du soir 📝</h1>
        </div>
        <p className="text-slate-400 text-sm">Prends 2 minutes pour noter ta journée. +{xpPreview} XP t&apos;attendent.</p>

        {error && (
          <div className="bg-red-500/20 border border-red-500/30 rounded-xl p-3 text-red-300 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div className="bg-white/10 rounded-2xl p-5 space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-white font-medium">🔋 Niveau d&apos;énergie</label>
              <span className="text-purple-300 font-bold text-lg">{energie}/10</span>
            </div>
            <input
              type="range" min="1" max="10" value={energie}
              onChange={e => setEnergie(Number(e.target.value))}
              className="w-full accent-purple-500"
            />
            <div className="flex justify-between text-xs text-slate-500">
              <span>Épuisé</span><span>Plein d&apos;énergie</span>
            </div>
          </div>

          <div className="bg-white/10 rounded-2xl p-5 space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-white font-medium">😊 Humeur générale</label>
              <span className="text-purple-300 font-bold text-lg">{humeur}/10</span>
            </div>
            <input
              type="range" min="1" max="10" value={humeur}
              onChange={e => setHumeur(Number(e.target.value))}
              className="w-full accent-purple-500"
            />
            <div className="flex justify-between text-xs text-slate-500">
              <span>Très bas</span><span>Excellent</span>
            </div>
          </div>

          <div className="bg-white/10 rounded-2xl p-5 space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-white font-medium">🔥 Avancement projet</label>
              <span className="text-purple-300 font-bold text-lg">{indicateur}/10</span>
            </div>
            <input
              type="range" min="1" max="10" value={indicateur}
              onChange={e => setIndicateur(Number(e.target.value))}
              className="w-full accent-purple-500"
            />
            <div className="flex justify-between text-xs text-slate-500">
              <span>Aucun progrès</span><span>En feu !</span>
            </div>
          </div>

          <div className="bg-white/10 rounded-2xl p-5 space-y-3">
            <label className="text-white font-medium">🏆 Ta victoire d&apos;aujourd&apos;hui</label>
            <textarea
              value={victoire}
              onChange={e => setVictoire(e.target.value)}
              placeholder="Même petite, note une victoire..."
              rows={3}
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-purple-400 resize-none text-sm"
            />
            {victoire.trim() && <p className="text-green-400 text-xs">+5 XP bonus ✓</p>}
          </div>

          <div className="bg-white/10 rounded-2xl p-5 space-y-3">
            <label className="text-white font-medium">💡 Ce que j&apos;ai appris <span className="text-slate-500 font-normal">(optionnel)</span></label>
            <textarea
              value={apprentissage}
              onChange={e => setApprentissage(e.target.value)}
              placeholder="Une insight, une leçon..."
              rows={2}
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-purple-400 resize-none text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white font-bold py-4 rounded-xl transition-colors text-lg"
          >
            {loading ? 'Enregistrement...' : `Valider mon check-in · +${xpPreview} XP ⚡`}
          </button>
        </form>
        <div className="h-6"></div>
      </div>
    </main>
  )
}
