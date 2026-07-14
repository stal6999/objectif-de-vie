'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

const QUESTIONS = [
  { id: 'objectif_final', label: 'Quel est ton objectif final ?', placeholder: 'Ex: Développer TC Expertise en une entreprise rentable...', type: 'textarea' },
  { id: 'pourquoi', label: 'Pourquoi cet objectif est important pour toi ?', placeholder: 'La motivation profonde derrière cet objectif...', type: 'textarea' },
  { id: 'deadline', label: 'Pour quand tu veux l\'atteindre ?', placeholder: 'Ex: Dans 12 mois, d\'ici décembre 2026...', type: 'text' },
  { id: 'point_depart', label: 'Où tu en es aujourd\'hui ?', placeholder: 'Décris ton point de départ concret...', type: 'textarea' },
  { id: 'etapes_percues', label: 'Selon toi, quelles sont les grandes étapes à franchir ?', placeholder: 'Liste tes étapes librement, sans ordre...', type: 'textarea' },
  { id: 'ressources', label: 'Quelles ressources tu as à disposition ?', placeholder: 'Temps par jour, budget, compétences, outils, personnes...', type: 'textarea' },
  { id: 'obstacle', label: 'Quel est ton plus gros obstacle ?', placeholder: 'Le frein principal que tu anticipes...', type: 'textarea' },
  { id: 'tentatives_passees', label: 'Tu as déjà essayé d\'atteindre cet objectif avant ?', placeholder: 'Si oui, qu\'est-ce qui a bloqué ?', type: 'textarea' },
  { id: 'rythme', label: 'Tu préfères avancer comment ?', placeholder: 'Progressivement / Intensément / De manière flexible...', type: 'text' },
  { id: 'indicateur_succes', label: 'Comment tu sauras que tu as réussi ?', placeholder: 'L\'indicateur concret de succès...', type: 'text' },
  { id: 'fierte', label: 'Quand tu réussis quelque chose, qu\'est-ce qui te rend le plus fier ?', placeholder: 'Voir le résultat visible / Recevoir une reconnaissance / Sentir que tu as progressé...', type: 'textarea' },
  { id: 'abandon', label: 'Qu\'est-ce qui te fait abandonner un projet en cours de route ?', placeholder: 'Manque de résultats visibles / Manque de soutien moral / Sentiment de stagner...', type: 'textarea' },
]

const AXES = [
  { id: 'professionnel', label: 'Professionnel', emoji: '🔥', desc: 'Carrière, business, projets' },
  { id: 'physique', label: 'Physique', emoji: '💪', desc: 'Sport, santé, bien-être' },
  { id: 'loisirs', label: 'Loisirs / Éveil', emoji: '🎨', desc: 'Passion, créativité, culture' },
]

export default function OnboardingPage() {
  const [step, setStep] = useState<'axe' | 'questions' | 'generation'>('axe')
  const [selectedAxe, setSelectedAxe] = useState('')
  const [currentQ, setCurrentQ] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const router = useRouter()

  const handleAxeSelect = (axe: string) => {
    setSelectedAxe(axe)
    setStep('questions')
  }

  const handleAnswer = (value: string) => {
    setAnswers(prev => ({ ...prev, [QUESTIONS[currentQ].id]: value }))
  }

  const handleNext = async () => {
    if (currentQ < QUESTIONS.length - 1) {
      setCurrentQ(prev => prev + 1)
    } else {
      setStep('generation')
      try {
        const res = await fetch('/api/generate-plan', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ axe: selectedAxe, answers }),
        })
        if (res.ok) router.push('/dashboard')
        else router.push('/dashboard')
      } catch {
        router.push('/dashboard')
      }
    }
  }

  const progress = ((currentQ + 1) / QUESTIONS.length) * 100

  if (step === 'axe') {
    return (
      <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
        <div className="max-w-lg w-full space-y-6">
          <div className="text-center">
            <div className="text-5xl mb-4">🗺️</div>
            <h1 className="text-2xl font-bold text-white">Choisis ton premier axe</h1>
            <p className="text-slate-400 mt-2">Sur quoi tu veux te concentrer en premier ?</p>
          </div>
          <div className="space-y-3">
            {AXES.map(axe => (
              <button
                key={axe.id}
                onClick={() => handleAxeSelect(axe.id)}
                className="w-full bg-white/10 hover:bg-white/20 border border-white/20 hover:border-purple-400 rounded-2xl p-5 text-left transition-all group"
              >
                <div className="flex items-center gap-4">
                  <span className="text-3xl">{axe.emoji}</span>
                  <div>
                    <div className="text-white font-bold text-lg group-hover:text-purple-300 transition-colors">{axe.label}</div>
                    <div className="text-slate-400 text-sm">{axe.desc}</div>
                  </div>
                  <div className="ml-auto text-slate-500 group-hover:text-purple-400 transition-colors">→</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </main>
    )
  }

  if (step === 'generation') {
    return (
      <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
        <div className="max-w-lg w-full text-center space-y-6">
          <div className="text-6xl animate-bounce">⚡</div>
          <h1 className="text-2xl font-bold text-white">Lola analyse tes réponses...</h1>
          <p className="text-slate-400">Elle construit ton plan personnalisé et génère tes premières tâches.</p>
          <div className="w-full bg-white/10 rounded-full h-2">
            <div className="bg-purple-500 h-2 rounded-full animate-pulse" style={{ width: '60%' }}></div>
          </div>
          <p className="text-slate-500 text-sm">Cela prend environ 10 secondes...</p>
        </div>
      </main>
    )
  }

  const q = QUESTIONS[currentQ]
  const currentAnswer = answers[q.id] || ''

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="max-w-lg w-full space-y-6">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Question {currentQ + 1} sur {QUESTIONS.length}</span>
            <span className="text-purple-400">{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-2">
            <div className="bg-purple-500 h-2 rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur rounded-2xl p-6 space-y-4">
          <h2 className="text-white font-bold text-xl leading-tight">{q.label}</h2>
          {q.type === 'textarea' ? (
            <textarea
              value={currentAnswer}
              onChange={e => handleAnswer(e.target.value)}
              placeholder={q.placeholder}
              rows={4}
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-purple-400 resize-none"
            />
          ) : (
            <input
              type="text"
              value={currentAnswer}
              onChange={e => handleAnswer(e.target.value)}
              placeholder={q.placeholder}
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-purple-400"
            />
          )}
        </div>

        <div className="flex gap-3">
          {currentQ > 0 && (
            <button
              onClick={() => setCurrentQ(prev => prev - 1)}
              className="flex-1 bg-white/10 hover:bg-white/20 text-white font-medium py-3 rounded-xl transition-colors"
            >
              ← Retour
            </button>
          )}
          <button
            onClick={handleNext}
            disabled={!currentAnswer.trim()}
            className="flex-1 bg-purple-600 hover:bg-purple-500 disabled:opacity-40 text-white font-bold py-3 rounded-xl transition-colors"
          >
            {currentQ < QUESTIONS.length - 1 ? 'Suivant →' : '⚡ Générer mon plan'}
          </button>
        </div>
      </div>
    </main>
  )
}
