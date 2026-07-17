'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface Task {
  id: string
  titre: string
  duree: string
  xp_valeur: number
  statut: string
}

export default function TaskCard({ task }: { task: Task }) {
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(task.statut === 'completed')
  const [xpPopup, setXpPopup] = useState<number | null>(null)
  const router = useRouter()

  const handleComplete = async () => {
    if (done || loading) return
    setLoading(true)
    try {
      const res = await fetch('/api/complete-task', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ taskId: task.id }),
      })
      const data = await res.json()
      if (res.ok) {
        setDone(true)
        setXpPopup(data.xpGagne)
        setTimeout(() => {
          setXpPopup(null)
          router.refresh()
        }, 1500)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className={`bg-white/10 rounded-xl p-4 flex items-center gap-3 transition-all relative ${
        done ? 'opacity-60' : 'cursor-pointer hover:bg-white/15'
      }`}
      onClick={handleComplete}
    >
      {xpPopup !== null && (
        <div className="absolute -top-6 right-4 text-yellow-400 font-bold text-sm animate-bounce">
          +{xpPopup} XP ⚡
        </div>
      )}
      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
        done ? 'bg-green-500 border-green-500 text-white' : loading ? 'border-purple-400 animate-pulse' : 'border-white/30'
      }`}>
        {done && <span className="text-xs">✓</span>}
        {loading && <span className="text-xs">...</span>}
      </div>
      <div className="flex-1">
        <p className={`text-white text-sm font-medium ${
          done ? 'line-through text-slate-400' : ''
        }`}>
          {task.titre}
        </p>
        <p className="text-slate-500 text-xs mt-0.5">
          {task.duree === 'court' ? '⏱ 15 min' : task.duree === 'moyen' ? '⏱ 30-60 min' : '⏱ 2h+'} · +{task.xp_valeur} XP
        </p>
      </div>
    </div>
  )
}
