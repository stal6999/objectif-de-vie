'use client'
import { useState } from 'react'

export type CharacterType = 'reel' | 'fantastique'
export type FantastiqueSubtype = 'elfe' | 'orc' | 'robot' | 'superhero' | 'reptilien'

interface CharacterSelectorProps {
  onSelect: (type: CharacterType, subtype?: FantastiqueSubtype) => void
  currentType?: CharacterType
  currentSubtype?: FantastiqueSubtype
}

const SUBTYPES: {
  key: FantastiqueSubtype
  icon: string
  label: string
  desc: string
  bg: string
  border: string
}[] = [
  { key: 'elfe', icon: '🧝', label: 'Elfe', desc: 'Magie et agilité', bg: 'bg-green-600/30', border: 'border-green-500/50' },
  { key: 'orc', icon: '💚', label: 'Orc', desc: 'Force brute', bg: 'bg-green-900/40', border: 'border-green-700/50' },
  { key: 'robot', icon: '🤖', label: 'Robot', desc: 'Mécanique et puissance', bg: 'bg-slate-600/40', border: 'border-slate-400/50' },
  { key: 'superhero', icon: '⚡', label: 'Super-héros', desc: 'Pouvoirs et justice', bg: 'bg-blue-600/30', border: 'border-yellow-400/50' },
  { key: 'reptilien', icon: '🦎', label: 'Reptilien', desc: 'Instinct et survie', bg: 'bg-indigo-800/40', border: 'border-violet-500/50' },
]

export default function CharacterSelector({ onSelect, currentType, currentSubtype }: CharacterSelectorProps) {
  const [step, setStep] = useState<1 | 2>(1)
  const [selectedType, setSelectedType] = useState<CharacterType | null>(currentType ?? null)

  function handleTypeSelect(type: CharacterType) {
    setSelectedType(type)
    if (type === 'reel') {
      onSelect('reel')
    } else {
      setStep(2)
    }
  }

  function handleSubtypeSelect(subtype: FantastiqueSubtype) {
    onSelect('fantastique', subtype)
  }

  return (
    <div className="space-y-4">
      {step === 1 && (
        <>
          <p className="text-slate-300 text-sm text-center">Choisis ton type de personnage</p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Réel */}
            <button
              onClick={() => handleTypeSelect('reel')}
              className={`flex flex-col items-center gap-3 p-6 rounded-2xl border transition-all text-left
                ${currentType === 'reel'
                  ? 'bg-purple-600/40 border-purple-400'
                  : 'bg-white/10 border-white/10 hover:bg-white/20 hover:border-purple-500/50'
                }`}
            >
              <span className="text-5xl">👤</span>
              <div className="text-center">
                <div className="text-white font-bold text-lg">Réel</div>
                <div className="text-slate-300 text-sm mt-1">Un humain qui grandit de l&apos;ado au professionnel légendaire</div>
              </div>
            </button>

            {/* Fantastique */}
            <button
              onClick={() => handleTypeSelect('fantastique')}
              className={`flex flex-col items-center gap-3 p-6 rounded-2xl border transition-all text-left
                ${currentType === 'fantastique'
                  ? 'bg-purple-600/40 border-purple-400'
                  : 'bg-white/10 border-white/10 hover:bg-white/20 hover:border-purple-500/50'
                }`}
            >
              <span className="text-5xl">✨</span>
              <div className="text-center">
                <div className="text-white font-bold text-lg">Fantastique</div>
                <div className="text-slate-300 text-sm mt-1">Elfe, Orc, Robot, Super-héros, Reptilien — choisir ta créature</div>
              </div>
            </button>
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setStep(1)}
              className="text-slate-400 hover:text-white text-sm flex items-center gap-1 transition-colors"
            >
              ← Retour
            </button>
            <p className="text-slate-300 text-sm">Choisis ta créature fantastique</p>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {SUBTYPES.map((s) => (
              <button
                key={s.key}
                onClick={() => handleSubtypeSelect(s.key)}
                className={`flex items-center gap-4 p-4 rounded-2xl border transition-all
                  ${s.bg} ${s.border}
                  ${currentSubtype === s.key ? 'ring-2 ring-white/50' : 'hover:brightness-125'}
                `}
              >
                <span className="text-4xl">{s.icon}</span>
                <div className="text-left">
                  <div className="text-white font-bold">{s.label}</div>
                  <div className="text-slate-300 text-sm">{s.desc}</div>
                </div>
                {currentSubtype === s.key && (
                  <span className="ml-auto text-white text-lg">✓</span>
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
