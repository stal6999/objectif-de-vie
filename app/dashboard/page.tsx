'use client'
import { useState } from 'react'
import Link from 'next/link'

const DEMO_TASKS = [
  { id: '1', titre: 'Définir les 3 offres principales de TC Expertise', duree: 'moyen', xp_valeur: 25, statut: 'pending' },
  { id: '2', titre: 'Rédiger la page d\'accueil du site web', duree: 'long', xp_valeur: 50, statut: 'pending' },
  { id: '3', titre: 'Contacter 5 prospects potentiels', duree: 'moyen', xp_valeur: 25, statut: 'pending' },
  { id: '4', titre: 'Créer un profil LinkedIn professionnel', duree: 'court', xp_valeur: 10, statut: 'pending' },
  { id: '5', titre: 'Définir ton tarif horaire', duree: 'court', xp_valeur: 10, statut: 'pending' },
]

const CHARACTER_STATES = ['🧒', '🧑', '👨', '👨‍💼', '🧔‍♂️', '👨‍🦳', '🧙‍♂️', '⚔️', '🦸‍♂️', '👑']

export default function DashboardPage() {
  const [tasks, setTasks] = useState(DEMO_TASKS)
  const [xp, setXp] = useState(0)
  const [niveau, setNiveau] = useState(1)

  const xpForNextLevel = niveau <= 10 ? 100 : niveau <= 20 ? 250 : 500
  const xpProgress = (xp % xpForNextLevel) / xpForNextLevel * 100
  const completedTasks = tasks.filter(t => t.statut === 'completed').length
  const characterState = CHARACTER_STATES[Math.min(Math.floor(niveau / 5), CHARACTER_STATES.length - 1)]

  const completeTask = (taskId: string) => {
    const task = tasks.find(t => t.id === taskId)
    if (!task || task.statut === 'completed') return

    const xpGained = task.xp_valeur
    const newXp = xp + xpGained
    const leveledUp = newXp >= xpForNextLevel

    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, statut: 'completed' } : t))
    setXp(leveledUp ? newXp - xpForNextLevel : newXp)
    if (leveledUp) setNiveau(prev => prev + 1)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div className="max-w-lg mx-auto space-y-4">

        <div className="flex items-center justify-between pt-4">
          <div>
            <h1 className="text-white font-bold text-lg">Bonjour Christophe 👋</h1>
            <p className="text-slate-400 text-sm">Axe actif : 🔥 Professionnel</p>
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
              {completedTasks}/{tasks.length} tâches · {xpForNextLevel - xp} XP avant niveau {niveau + 1}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/10 rounded-xl p-3 text-center">
            <div className="text-2xl font-bold text-purple-400">{xp}</div>
            <div className="text-slate-400 text-xs mt-1">XP total</div>
          </div>
          <div className="bg-white/10 rounded-xl p-3 text-center">
            <div className="text-2xl font-bold text-green-400">{completedTasks}</div>
            <div className="text-slate-400 text-xs mt-1">Tâches ✅</div>
          </div>
          <div className="bg-white/10 rounded-xl p-3 text-center">
            <div className="text-2xl font-bold text-yellow-400">🔥 1</div>
            <div className="text-slate-400 text-xs mt-1">Jours</div>
          </div>
        </div>

        {/* Tâches */}
        <div className="space-y-2">
          <h2 className="text-white font-bold text-lg">Tâches du jour</h2>
          {tasks.map(task => (
            <div
              key={task.id}
              className={`bg-white/10 rounded-xl p-4 flex items-center gap-3 transition-all ${task.statut === 'completed' ? 'opacity-60' : ''}`}
            >
              <button
                onClick={() => completeTask(task.id)}
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                  task.statut === 'completed' ? 'bg-green-500 border-green-500 text-white' : 'border-white/30 hover:border-purple-400'
                }`}
              >
                {task.statut === 'completed' && <span className="text-xs">✓</span>}
              </button>
              <div className="flex-1">
                <p className={`text-white text-sm font-medium ${task.statut === 'completed' ? 'line-through text-slate-400' : ''}`}>
                  {task.titre}
                </p>
                <p className="text-slate-500 text-xs mt-0.5">
                  {task.duree === 'court' ? '⏱ 15 min' : task.duree === 'moyen' ? '⏱ 30-60 min' : '⏱ 2h+'} · +{task.xp_valeur} XP
                </p>
              </div>
            </div>
          ))}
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
