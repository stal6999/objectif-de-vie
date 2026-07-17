'use client'

import React from 'react'

interface CharacterAvatarProps {
  niveau: number
  size?: number
  className?: string
}

function getEvolutionState(niveau: number): number {
  if (niveau <= 4) return 0
  if (niveau <= 9) return 1
  if (niveau <= 14) return 2
  if (niveau <= 19) return 3
  if (niveau <= 24) return 4
  if (niveau <= 29) return 5
  if (niveau <= 34) return 6
  if (niveau <= 39) return 7
  if (niveau <= 44) return 8
  return 9
}

const EVOLUTION_LABELS = [
  "L'Adolescent", "L'Éveillé", "L'Apprenti", "Le Sérieux",
  "Le Professionnel", "L'Expert", "Le Confirmé", "Le Leader",
  "Le Maître", "La Légende"
]

// ─── Helpers partagés ───────────────────────────────────────────────────────

/** Visage humain de base : ovale + oreilles + traits communs */
function BaseFace({
  skinTone = '#F5C5A3',
  eyeColor = '#4A6FA5',
  mouthCurve = 0,          // 0 = neutre, + = sourire, - = froncement
  browRaise = 0,           // 0 = neutre, + = surpris, - = froncé
}: {
  skinTone?: string
  eyeColor?: string
  mouthCurve?: number
  browRaise?: number
}) {
  const browY = 108 + browRaise
  return (
    <g>
      {/* Oreilles gauche */}
      <ellipse cx="48" cy="148" rx="10" ry="14" fill={skinTone} />
      <ellipse cx="48" cy="148" rx="6" ry="9" fill="#E8A882" opacity="0.5" />
      {/* Oreilles droite */}
      <ellipse cx="152" cy="148" rx="10" ry="14" fill={skinTone} />
      <ellipse cx="152" cy="148" rx="6" ry="9" fill="#E8A882" opacity="0.5" />
      {/* Ovale du visage */}
      <ellipse cx="100" cy="148" rx="52" ry="62" fill={skinTone} />
      {/* Ombre sous le menton */}
      <ellipse cx="100" cy="205" rx="38" ry="8" fill="#D4956A" opacity="0.25" />

      {/* Sourcil gauche */}
      <path
        d={`M 68 ${browY} Q 78 ${browY - 5 - browRaise} 88 ${browY + 1}`}
        stroke="#5C3D1E"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Sourcil droit */}
      <path
        d={`M 112 ${browY + 1} Q 122 ${browY - 5 - browRaise} 132 ${browY}`}
        stroke="#5C3D1E"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Œil gauche — blanc */}
      <ellipse cx="80" cy="133" rx="12" ry="9" fill="white" />
      {/* Œil gauche — iris */}
      <circle cx="80" cy="133" r="6" fill={eyeColor} />
      {/* Œil gauche — pupille */}
      <circle cx="80" cy="133" r="3" fill="#1a1a1a" />
      {/* Œil gauche — reflet */}
      <circle cx="83" cy="130" r="1.5" fill="white" opacity="0.9" />
      {/* Paupière gauche */}
      <path d="M 68 133 Q 80 124 92 133" stroke="#C8956A" strokeWidth="1.2" fill="none" />

      {/* Œil droit — blanc */}
      <ellipse cx="120" cy="133" rx="12" ry="9" fill="white" />
      {/* Œil droit — iris */}
      <circle cx="120" cy="133" r="6" fill={eyeColor} />
      {/* Œil droit — pupille */}
      <circle cx="120" cy="133" r="3" fill="#1a1a1a" />
      {/* Œil droit — reflet */}
      <circle cx="123" cy="130" r="1.5" fill="white" opacity="0.9" />
      {/* Paupière droite */}
      <path d="M 108 133 Q 120 124 132 133" stroke="#C8956A" strokeWidth="1.2" fill="none" />

      {/* Nez */}
      <path
        d="M 100 140 L 95 160 Q 100 164 105 160 L 100 140"
        fill="#D4956A"
        opacity="0.5"
      />
      <path
        d="M 92 162 Q 96 166 100 164 Q 104 166 108 162"
        stroke="#C07850"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />

      {/* Bouche */}
      <path
        d={`M 88 175 Q 94 ${175 + mouthCurve * 6} 100 ${175 + mouthCurve * 4} Q 106 ${175 + mouthCurve * 6} 112 175`}
        stroke="#C07850"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      {/* Lèvre inférieure légère */}
      <path
        d={`M 90 175 Q 100 ${178 + mouthCurve * 4} 110 175`}
        stroke="#D4956A"
        strokeWidth="1"
        fill="none"
        strokeLinecap="round"
        opacity="0.5"
      />
    </g>
  )
}

// ─── État 0 — L'Adolescent (Niv 1-4) ────────────────────────────────────────
function renderState0(): React.ReactNode {
  return (
    <g>
      {/* Fond sombre violet */}
      <defs>
        <linearGradient id="bg0" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a1a2e" />
          <stop offset="100%" stopColor="#16213e" />
        </linearGradient>
      </defs>
      <rect width="200" height="280" fill="url(#bg0)" />

      {/* T-shirt gris, légèrement voûté — épaules basses */}
      <path
        d="M 28 280 L 28 235 Q 40 220 60 215 L 80 210 Q 100 208 120 210 L 140 215 Q 160 220 172 235 L 172 280 Z"
        fill="#7a7a8a"
      />
      {/* Col rond */}
      <ellipse cx="100" cy="213" rx="22" ry="8" fill="#6a6a7a" />
      {/* Plis du t-shirt */}
      <path d="M 70 230 Q 75 250 72 270" stroke="#5a5a6a" strokeWidth="1.5" fill="none" opacity="0.5" />
      <path d="M 130 230 Q 125 250 128 270" stroke="#5a5a6a" strokeWidth="1.5" fill="none" opacity="0.5" />

      {/* Cou */}
      <rect x="86" y="205" width="28" height="18" rx="6" fill="#F5C5A3" />

      {/* Visage avec expression incertaine */}
      <BaseFace eyeColor="#5A7A9A" mouthCurve={-0.3} browRaise={-2} />

      {/* Cheveux bruns en désordre */}
      {/* Masse principale */}
      <path
        d="M 52 120 Q 55 80 100 75 Q 145 80 148 120 Q 150 100 145 85 Q 135 60 100 58 Q 65 60 55 85 Q 50 100 52 120 Z"
        fill="#3D2B1F"
      />
      {/* Mèche sur le front (désordonnée) */}
      <path
        d="M 78 85 Q 82 95 88 100 Q 84 90 90 82 Q 86 92 95 98 Q 88 86 92 78"
        fill="#4A3525"
      />
      <path
        d="M 90 78 Q 95 88 100 92 Q 96 80 103 76"
        fill="#3D2B1F"
      />
      {/* Mèche rebelle droite */}
      <path
        d="M 118 80 Q 125 90 122 100 Q 130 85 135 95 Q 132 80 138 88"
        fill="#4A3525"
        opacity="0.8"
      />
      {/* Volumes latéraux */}
      <path
        d="M 52 118 Q 48 105 50 90 Q 55 72 65 68 Q 58 80 58 95 Q 55 108 58 120 Z"
        fill="#3D2B1F"
      />
      <path
        d="M 148 118 Q 152 105 150 90 Q 145 72 135 68 Q 142 80 142 95 Q 145 108 142 120 Z"
        fill="#3D2B1F"
      />
    </g>
  )
}

// ─── État 1 — L'Éveillé (Niv 5-9) ───────────────────────────────────────────
function renderState1(): React.ReactNode {
  return (
    <g>
      <defs>
        <linearGradient id="bg1" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#16213e" />
          <stop offset="100%" stopColor="#0d1b34" />
        </linearGradient>
        <radialGradient id="aura1" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#7B2FBE" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#7B2FBE" stopOpacity="0" />
        </radialGradient>
        <filter id="blur1">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>
      <rect width="200" height="280" fill="url(#bg1)" />

      {/* Aura violette très subtile */}
      <ellipse cx="100" cy="160" rx="80" ry="90" fill="url(#aura1)" filter="url(#blur1)" opacity="0.6" />

      {/* T-shirt bleu marine, posture droite — épaules légèrement relevées */}
      <path
        d="M 25 280 L 25 232 Q 38 216 62 212 L 82 208 Q 100 206 118 208 L 138 212 Q 162 216 175 232 L 175 280 Z"
        fill="#1e3a5f"
      />
      {/* Col rond */}
      <ellipse cx="100" cy="211" rx="22" ry="8" fill="#17304f" />
      {/* Plis légers */}
      <path d="M 68 225 Q 72 245 70 268" stroke="#163050" strokeWidth="1.2" fill="none" opacity="0.4" />
      <path d="M 132 225 Q 128 245 130 268" stroke="#163050" strokeWidth="1.2" fill="none" opacity="0.4" />

      {/* Cou */}
      <rect x="86" y="203" width="28" height="17" rx="6" fill="#F5C5A3" />

      {/* Visage légèrement plus assuré */}
      <BaseFace eyeColor="#4A6FA5" mouthCurve={0.1} browRaise={0} />

      {/* Cheveux bruns légèrement coiffés */}
      <path
        d="M 52 118 Q 54 78 100 74 Q 146 78 148 118 Q 150 98 146 83 Q 136 60 100 58 Q 64 60 54 83 Q 50 98 52 118 Z"
        fill="#3D2B1F"
      />
      {/* Côté gauche plus propre */}
      <path
        d="M 52 115 Q 49 100 52 85 Q 57 70 65 65 Q 57 78 58 95 Q 57 108 60 118 Z"
        fill="#3D2B1F"
      />
      {/* Côté droit */}
      <path
        d="M 148 115 Q 151 100 148 85 Q 143 70 135 65 Q 143 78 142 95 Q 143 108 140 118 Z"
        fill="#3D2B1F"
      />
      {/* Légère mèche sur le côté — plus ordonnée */}
      <path
        d="M 72 82 Q 78 90 82 98 Q 78 85 86 80"
        fill="#4A3525"
        opacity="0.7"
      />
      {/* Dégradé brillance cheveux */}
      <path
        d="M 80 68 Q 100 63 118 68 Q 108 64 100 63 Q 92 64 80 68 Z"
        fill="#5C4030"
        opacity="0.6"
      />
    </g>
  )
}

// ─── État 2 — L'Apprenti (Niv 10-14) ────────────────────────────────────────
function renderState2(): React.ReactNode {
  return (
    <g>
      <defs>
        <linearGradient id="bg2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0f3460" />
          <stop offset="100%" stopColor="#0a1628" />
        </linearGradient>
        {/* Bâtiments stylisés */}
        <linearGradient id="building2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a4a80" />
          <stop offset="100%" stopColor="#0d2540" />
        </linearGradient>
        <radialGradient id="aura2" cx="50%" cy="55%" r="45%">
          <stop offset="0%" stopColor="#7B2FBE" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#7B2FBE" stopOpacity="0" />
        </radialGradient>
        <filter id="blur2">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>
      <rect width="200" height="280" fill="url(#bg2)" />

      {/* Ville stylisée — arrière-plan */}
      {/* Bâtiments */}
      <rect x="0" y="180" width="30" height="100" fill="url(#building2)" opacity="0.7" />
      <rect x="5" y="160" width="20" height="120" fill="#1a4a80" opacity="0.5" />
      <rect x="28" y="190" width="25" height="90" fill="url(#building2)" opacity="0.6" />
      <rect x="145" y="170" width="30" height="110" fill="url(#building2)" opacity="0.7" />
      <rect x="150" y="155" width="20" height="125" fill="#1a4a80" opacity="0.5" />
      <rect x="170" y="185" width="30" height="95" fill="url(#building2)" opacity="0.6" />
      {/* Fenêtres */}
      {[0,1,2,3,4].map(i => (
        <React.Fragment key={i}>
          <rect x="9" y={164 + i*14} width="5" height="6" fill="#FFD700" opacity="0.6" rx="1" />
          <rect x="17" y={164 + i*14} width="5" height="6" fill="#FFD700" opacity="0.4" rx="1" />
          <rect x="154" y={158 + i*14} width="5" height="6" fill="#FFD700" opacity="0.6" rx="1" />
          <rect x="163" y={158 + i*14} width="5" height="6" fill="#FFD700" opacity="0.4" rx="1" />
        </React.Fragment>
      ))}
      {/* Sol / horizon */}
      <rect x="0" y="260" width="200" height="20" fill="#071020" opacity="0.8" />

      {/* Aura halo violet */}
      <ellipse cx="100" cy="155" rx="75" ry="85" fill="url(#aura2)" filter="url(#blur2)" />

      {/* Chemise bleue décontractée — col ouvert */}
      <path
        d="M 22 280 L 22 230 Q 36 213 62 208 L 80 204 Q 100 202 120 204 L 138 208 Q 164 213 178 230 L 178 280 Z"
        fill="#2c5f8a"
      />
      {/* Col ouvert en V */}
      <path d="M 88 208 L 100 225 L 112 208" fill="#1e4a6e" />
      <path d="M 88 208 L 80 204" stroke="#1e4a6e" strokeWidth="2" fill="none" />
      <path d="M 112 208 L 120 204" stroke="#1e4a6e" strokeWidth="2" fill="none" />
      {/* Pli central chemise */}
      <path d="M 100 225 L 100 280" stroke="#1e4a6e" strokeWidth="1.5" fill="none" opacity="0.4" />

      {/* Cou */}
      <rect x="87" y="201" width="26" height="16" rx="5" fill="#F5C5A3" />

      {/* Visage souriant */}
      <BaseFace eyeColor="#3D7AB5" mouthCurve={0.5} browRaise={1} />

      {/* Cheveux bruns bien coiffés côté */}
      <path
        d="M 52 116 Q 54 76 100 72 Q 146 76 148 116 Q 148 96 144 81 Q 134 58 100 56 Q 66 58 56 81 Q 52 96 52 116 Z"
        fill="#3D2B1F"
      />
      {/* Raie sur le côté gauche */}
      <path
        d="M 65 68 Q 70 78 72 90 Q 68 78 74 70 Q 70 80 76 88"
        fill="#2A1A0F"
        opacity="0.5"
      />
      {/* Volume cheveux structuré */}
      <path
        d="M 52 112 Q 49 97 52 82 Q 57 68 66 63 Q 58 76 59 92 Q 58 106 62 115 Z"
        fill="#3D2B1F"
      />
      <path
        d="M 148 112 Q 151 97 148 82 Q 143 68 134 63 Q 142 76 141 92 Q 142 106 138 115 Z"
        fill="#3D2B1F"
      />
      {/* Brillance */}
      <path
        d="M 72 66 Q 90 61 110 63 Q 95 59 100 60 Q 86 60 72 66 Z"
        fill="#5C4030"
        opacity="0.5"
      />
    </g>
  )
}

// ─── État 3 — Le Sérieux (Niv 15-19) ─────────────────────────────────────────
function renderState3(): React.ReactNode {
  return (
    <g>
      <defs>
        <linearGradient id="bg3" x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor="#1a2a4a" />
          <stop offset="100%" stopColor="#0e1e38" />
        </linearGradient>
        <linearGradient id="office3" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#243550" />
          <stop offset="100%" stopColor="#1a2a44" />
        </linearGradient>
        <radialGradient id="aura3" cx="50%" cy="55%" r="50%">
          <stop offset="0%" stopColor="#8B3FD8" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#8B3FD8" stopOpacity="0" />
        </radialGradient>
        <filter id="blur3">
          <feGaussianBlur stdDeviation="12" />
        </filter>
      </defs>
      <rect width="200" height="280" fill="url(#bg3)" />

      {/* Open space stylisé — fenêtres de bureau */}
      <rect x="0" y="60" width="40" height="80" fill="url(#office3)" opacity="0.6" rx="2" />
      <rect x="3" y="63" width="16" height="35" fill="#2E4A70" opacity="0.5" rx="1" />
      <rect x="21" y="63" width="16" height="35" fill="#2E4A70" opacity="0.5" rx="1" />
      <rect x="3" y="101" width="16" height="35" fill="#3A5A80" opacity="0.4" rx="1" />
      <rect x="21" y="101" width="16" height="35" fill="#263850" opacity="0.4" rx="1" />
      <rect x="160" y="60" width="40" height="80" fill="url(#office3)" opacity="0.6" rx="2" />
      <rect x="163" y="63" width="16" height="35" fill="#3A5A80" opacity="0.5" rx="1" />
      <rect x="181" y="63" width="16" height="35" fill="#2E4A70" opacity="0.5" rx="1" />
      <rect x="163" y="101" width="16" height="35" fill="#2E4A70" opacity="0.4" rx="1" />
      <rect x="181" y="101" width="16" height="35" fill="#3A5A80" opacity="0.4" rx="1" />
      {/* Ligne de sol bureau */}
      <rect x="0" y="250" width="200" height="30" fill="#0a1828" opacity="0.6" />

      {/* Aura violet moyen */}
      <ellipse cx="100" cy="155" rx="80" ry="90" fill="url(#aura3)" filter="url(#blur3)" />

      {/* Chemise blanche boutonnée col fermé */}
      <path
        d="M 20 280 L 20 228 Q 34 210 62 205 L 80 201 Q 100 199 120 201 L 138 205 Q 166 210 180 228 L 180 280 Z"
        fill="#f0f0f8"
      />
      {/* Col chemise fermé */}
      <path d="M 84 205 L 100 215 L 116 205" fill="#e0e0ee" stroke="#c0c0d8" strokeWidth="1" />
      <path d="M 88 205 L 88 215 Q 94 220 100 221 Q 106 220 112 215 L 112 205" fill="#dcdcec" />
      {/* Boutons */}
      <circle cx="100" cy="225" r="2" fill="#b0b0c8" />
      <circle cx="100" cy="238" r="2" fill="#b0b0c8" />
      <circle cx="100" cy="251" r="2" fill="#b0b0c8" />
      {/* Pli central */}
      <path d="M 100 220 L 100 280" stroke="#d0d0e0" strokeWidth="1" fill="none" opacity="0.4" />

      {/* Cou */}
      <rect x="87" y="198" width="26" height="16" rx="5" fill="#F5C5A3" />

      {/* Badge au poignet — côté droit */}
      <rect x="168" y="252" width="18" height="12" rx="3" fill="#2a5a9a" />
      <rect x="170" y="254" width="14" height="8" rx="2" fill="#3a7acc" opacity="0.8" />
      <rect x="168" y="248" width="18" height="4" rx="2" fill="#1a3a6a" />

      {/* Visage déterminé */}
      <BaseFace eyeColor="#2A5A9A" mouthCurve={0} browRaise={-1.5} />

      {/* Cheveux bruns coupe nette */}
      <path
        d="M 52 113 Q 55 73 100 70 Q 145 73 148 113 Q 148 93 143 78 Q 133 56 100 54 Q 67 56 57 78 Q 52 93 52 113 Z"
        fill="#3D2B1F"
      />
      {/* Coupe nette — côtés rasés */}
      <path
        d="M 52 113 Q 50 100 52 88 Q 55 78 60 72 Q 55 82 56 95 Q 55 105 58 113 Z"
        fill="#2A1A0F"
      />
      <path
        d="M 148 113 Q 150 100 148 88 Q 145 78 140 72 Q 145 82 144 95 Q 145 105 142 113 Z"
        fill="#2A1A0F"
      />
      {/* Côtés plus courts (ligne rasée) */}
      <path
        d="M 52 113 Q 50 108 52 102 Q 54 96 58 92 Q 55 100 56 108 Q 54 112 52 113 Z"
        fill="#1a0e08"
      />
      <path
        d="M 148 113 Q 150 108 148 102 Q 146 96 142 92 Q 145 100 144 108 Q 146 112 148 113 Z"
        fill="#1a0e08"
      />
      {/* Dessus propre et structuré */}
      <path
        d="M 62 75 Q 80 65 100 63 Q 120 65 138 75 Q 120 68 100 67 Q 80 68 62 75 Z"
        fill="#4A3525"
        opacity="0.5"
      />
    </g>
  )
}

// ─── État 4 — Le Professionnel (Niv 20-24) ────────────────────────────────────
function renderState4(): React.ReactNode {
  return (
    <g>
      <defs>
        <linearGradient id="bg4" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#2a2a1a" />
          <stop offset="50%" stopColor="#1a1a0e" />
          <stop offset="100%" stopColor="#0e0e08" />
        </linearGradient>
        <linearGradient id="gold4" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFD700" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#FFA500" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="aura4" cx="50%" cy="55%" r="50%">
          <stop offset="0%" stopColor="#9B5FE8" stopOpacity="0.35" />
          <stop offset="40%" stopColor="#9B5FE8" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#FFD700" stopOpacity="0.05" />
        </radialGradient>
        <radialGradient id="goldGlow4" cx="50%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#FFD700" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#FFD700" stopOpacity="0" />
        </radialGradient>
        <filter id="blur4">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>
      <rect width="200" height="280" fill="url(#bg4)" />

      {/* Lumière dorée — immeuble de bureaux */}
      <rect width="200" height="280" fill="url(#goldGlow4)" />
      {/* Façade immeuble stylisée */}
      {[0,1,2,3,4,5,6].map(i => (
        <React.Fragment key={i}>
          <rect x="0" y={20 + i*36} width="28" height="28" fill="#2a2010" opacity="0.5" rx="2" />
          <rect x="3" y={23 + i*36} width="10" height="22" fill="#FFD700" opacity={0.08 + Math.random()*0.08} rx="1" />
          <rect x="15" y={23 + i*36} width="10" height="22" fill="#FFD700" opacity={0.06 + Math.random()*0.08} rx="1" />
          <rect x="172" y={20 + i*36} width="28" height="28" fill="#2a2010" opacity="0.5" rx="2" />
          <rect x="175" y={23 + i*36} width="10" height="22" fill="#FFD700" opacity={0.06 + Math.random()*0.08} rx="1" />
          <rect x="187" y={23 + i*36} width="10" height="22" fill="#FFD700" opacity={0.08 + Math.random()*0.08} rx="1" />
        </React.Fragment>
      ))}

      {/* Aura violet + or */}
      <ellipse cx="100" cy="155" rx="85" ry="95" fill="url(#aura4)" filter="url(#blur4)" />

      {/* Veste de costume grise */}
      <path
        d="M 18 280 L 18 225 Q 32 206 62 200 L 78 196 Q 100 194 122 196 L 138 200 Q 168 206 182 225 L 182 280 Z"
        fill="#7a7a8a"
      />
      {/* Revers de la veste */}
      <path d="M 80 200 L 100 220 L 120 200 L 112 196 L 100 210 L 88 196 Z" fill="#6a6a7a" />
      {/* Chemise blanche en dessous */}
      <path d="M 88 196 L 100 210 L 112 196 L 108 194 L 100 207 L 92 194 Z" fill="#f5f5ff" />
      {/* Poche veste */}
      <rect x="130" y="215" width="18" height="12" rx="2" fill="#6a6a7a" />
      <rect x="132" y="214" width="14" height="3" rx="1" fill="#8a8a9a" />
      {/* Plis veste */}
      <path d="M 60 220 Q 55 245 58 270" stroke="#6a6a7a" strokeWidth="2" fill="none" opacity="0.4" />
      <path d="M 140 220 Q 145 245 142 270" stroke="#6a6a7a" strokeWidth="2" fill="none" opacity="0.4" />

      {/* Cou */}
      <rect x="87" y="193" width="26" height="16" rx="5" fill="#F5C5A3" />

      {/* Visage souriant assuré */}
      <BaseFace eyeColor="#2A5A9A" mouthCurve={0.6} browRaise={0.5} />

      {/* Cheveux soignés, tempes légèrement grisonnantes */}
      <path
        d="M 52 112 Q 54 72 100 69 Q 146 72 148 112 Q 147 92 142 77 Q 132 55 100 53 Q 68 55 58 77 Q 53 92 52 112 Z"
        fill="#3D2B1F"
      />
      {/* Tempes grisonnantes */}
      <path
        d="M 52 112 Q 50 100 51 88 Q 53 77 58 70 Q 53 80 54 94 Q 53 106 56 112 Z"
        fill="#8A8A9A"
        opacity="0.6"
      />
      <path
        d="M 148 112 Q 150 100 149 88 Q 147 77 142 70 Q 147 80 146 94 Q 147 106 144 112 Z"
        fill="#8A8A9A"
        opacity="0.6"
      />
      {/* Dessus brun structuré */}
      <path
        d="M 60 74 Q 78 64 100 62 Q 122 64 140 74 Q 122 68 100 67 Q 78 68 60 74 Z"
        fill="#4A3525"
        opacity="0.5"
      />
      {/* Brillance */}
      <path
        d="M 82 65 Q 100 60 118 65"
        stroke="#6A5040"
        strokeWidth="2"
        fill="none"
        opacity="0.4"
      />
    </g>
  )
}

// ─── État 5 — L'Expert (Niv 25-29) ───────────────────────────────────────────
function renderState5(): React.ReactNode {
  return (
    <g>
      <defs>
        <linearGradient id="bg5" x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor="#FF6B35" stopOpacity="0.3" />
          <stop offset="30%" stopColor="#2D1B69" />
          <stop offset="100%" stopColor="#0a0a1a" />
        </linearGradient>
        <linearGradient id="sunset5" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FF4500" stopOpacity="0.15" />
          <stop offset="40%" stopColor="#FF6B35" stopOpacity="0.08" />
          <stop offset="100%" stopColor="transparent" />
        </linearGradient>
        <radialGradient id="aura5" cx="50%" cy="55%" r="50%">
          <stop offset="0%" stopColor="#FFD700" stopOpacity="0.3" />
          <stop offset="50%" stopColor="#9B5FE8" stopOpacity="0.25" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
        <filter id="blur5">
          <feGaussianBlur stdDeviation="16" />
        </filter>
      </defs>
      <rect width="200" height="280" fill="url(#bg5)" />
      <rect width="200" height="280" fill="url(#sunset5)" />

      {/* Skyline coucher de soleil */}
      {/* Soleil couchant */}
      <circle cx="100" cy="240" r="45" fill="#FF6B35" opacity="0.2" />
      <circle cx="100" cy="240" r="30" fill="#FFD700" opacity="0.1" />
      {/* Bâtiments silhouette */}
      <rect x="0" y="195" width="18" height="85" fill="#1a1a2e" opacity="0.9" />
      <rect x="15" y="175" width="15" height="105" fill="#1a1a2e" opacity="0.9" />
      <rect x="28" y="210" width="20" height="70" fill="#1a1a2e" opacity="0.9" />
      <rect x="155" y="185" width="18" height="95" fill="#1a1a2e" opacity="0.9" />
      <rect x="170" y="165" width="15" height="115" fill="#1a1a2e" opacity="0.9" />
      <rect x="182" y="200" width="18" height="80" fill="#1a1a2e" opacity="0.9" />
      {/* Fenêtres brillantes */}
      {[0,1,2].map(i => (
        <React.Fragment key={i}>
          <rect x="17" y={178 + i*14} width="5" height="8" fill="#FFD700" opacity="0.4" rx="1" />
          <rect x="172" y={168 + i*14} width="5" height="8" fill="#FFD700" opacity="0.4" rx="1" />
        </React.Fragment>
      ))}

      {/* Aura dorée + violette */}
      <ellipse cx="100" cy="150" rx="88" ry="100" fill="url(#aura5)" filter="url(#blur5)" />

      {/* Costume complet bleu nuit */}
      <path
        d="M 16 280 L 16 222 Q 30 202 62 196 L 78 192 Q 100 190 122 192 L 138 196 Q 170 202 184 222 L 184 280 Z"
        fill="#1a1a3a"
      />
      {/* Revers costume */}
      <path d="M 78 196 L 100 218 L 122 196 L 114 192 L 100 212 L 86 192 Z" fill="#141430" />
      {/* Chemise blanche */}
      <path d="M 88 192 L 100 210 L 112 192 L 106 190 L 100 207 L 94 190 Z" fill="#f5f5ff" />
      {/* Cravate fine — bordeaux */}
      <path d="M 97 210 L 100 215 L 103 210 L 101 207 L 99 207 Z" fill="#8B1A2F" />
      <path d="M 99 215 L 100 265 L 101 215 Z" fill="#8B1A2F" />
      {/* Bouton */}
      <circle cx="100" cy="220" r="1.5" fill="#d0d0d0" />
      {/* Plis costume */}
      <path d="M 55 215 Q 50 240 53 265" stroke="#141430" strokeWidth="2" fill="none" opacity="0.5" />
      <path d="M 145 215 Q 150 240 147 265" stroke="#141430" strokeWidth="2" fill="none" opacity="0.5" />

      {/* Cou */}
      <rect x="87" y="189" width="26" height="16" rx="5" fill="#F5C5A3" />

      {/* Visage regard puissant */}
      <BaseFace eyeColor="#1A4A8A" mouthCurve={0.2} browRaise={-1} />

      {/* Cheveux gris argenté aux tempes */}
      <path
        d="M 52 110 Q 54 70 100 67 Q 146 70 148 110 Q 147 90 141 75 Q 131 53 100 51 Q 69 53 59 75 Q 53 90 52 110 Z"
        fill="#4A3A2A"
      />
      {/* Tempes gris argenté prononcées */}
      <path
        d="M 52 110 Q 50 97 51 85 Q 53 74 58 68 Q 53 78 54 92 Q 53 104 56 110 Z"
        fill="#B0B0C0"
        opacity="0.85"
      />
      <path
        d="M 148 110 Q 150 97 149 85 Q 147 74 142 68 Q 147 78 146 92 Q 147 104 144 110 Z"
        fill="#B0B0C0"
        opacity="0.85"
      />
      {/* Dessus brun-gris */}
      <path
        d="M 62 73 Q 80 63 100 61 Q 120 63 138 73 Q 120 67 100 66 Q 80 67 62 73 Z"
        fill="#5A4A3A"
        opacity="0.7"
      />
    </g>
  )
}

// ─── État 6 — Le Confirmé (Niv 30-34) ────────────────────────────────────────
function renderState6(): React.ReactNode {
  return (
    <g>
      <defs>
        <linearGradient id="bg6" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#1a1008" />
          <stop offset="50%" stopColor="#120e08" />
          <stop offset="100%" stopColor="#0a0806" />
        </linearGradient>
        <radialGradient id="goldCenter6" cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#FFD700" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#FFD700" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="aura6" cx="50%" cy="55%" r="50%">
          <stop offset="0%" stopColor="#FFD700" stopOpacity="0.4" />
          <stop offset="60%" stopColor="#FFD700" stopOpacity="0.15" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
        <filter id="blur6">
          <feGaussianBlur stdDeviation="18" />
        </filter>
        <filter id="glow6">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <rect width="200" height="280" fill="url(#bg6)" />
      <rect width="200" height="280" fill="url(#goldCenter6)" />

      {/* Bâtiment luxueux — colonnes et marbre */}
      <rect x="0" y="0" width="32" height="280" fill="#1a1208" opacity="0.7" />
      <rect x="168" y="0" width="32" height="280" fill="#1a1208" opacity="0.7" />
      {/* Colonnes */}
      <rect x="4" y="40" width="12" height="240" fill="#241C0A" rx="2" />
      <rect x="20" y="40" width="8" height="240" fill="#2E2410" rx="2" />
      <rect x="176" y="40" width="12" height="240" fill="#241C0A" rx="2" />
      <rect x="172" y="40" width="8" height="240" fill="#2E2410" rx="2" />
      {/* Lumières dorées des colonnes */}
      <rect x="4" y="40" width="12" height="3" fill="#FFD700" opacity="0.5" rx="1" />
      <rect x="176" y="40" width="12" height="3" fill="#FFD700" opacity="0.5" rx="1" />
      {[0,1,2,3,4].map(i => (
        <React.Fragment key={i}>
          <rect x="4" y={60 + i*44} width="12" height="8" fill="#FFD700" opacity="0.15" rx="1" />
          <rect x="176" y={60 + i*44} width="12" height="8" fill="#FFD700" opacity="0.15" rx="1" />
        </React.Fragment>
      ))}

      {/* Aura dorée pulsante */}
      <ellipse cx="100" cy="150" rx="90" ry="105" fill="url(#aura6)" filter="url(#blur6)" />

      {/* Costume charcoal premium */}
      <path
        d="M 14 280 L 14 220 Q 28 198 62 192 L 78 188 Q 100 186 122 188 L 138 192 Q 172 198 186 220 L 186 280 Z"
        fill="#2D2D35"
      />
      {/* Revers large premium */}
      <path d="M 76 192 L 100 216 L 124 192 L 116 188 L 100 210 L 84 188 Z" fill="#222230" />
      {/* Chemise blanche luxe */}
      <path d="M 88 188 L 100 208 L 112 188 L 106 186 L 100 205 L 94 186 Z" fill="#f8f8ff" />
      {/* Pochette de costume blanche */}
      <path d="M 54 210 L 70 210 L 68 222 L 56 222 Z" fill="#f0f0f8" opacity="0.9" />
      <path d="M 56 210 L 58 206 L 62 208 L 64 204 L 68 208 L 68 210" stroke="#e0e0f0" strokeWidth="1.5" fill="none" />
      {/* Montre luxe */}
      <rect x="168" y="240" width="20" height="14" rx="3" fill="#2A2010" />
      <rect x="170" y="242" width="16" height="10" rx="2" fill="#1A1008" />
      <circle cx="178" cy="247" r="5" fill="#1a1008" stroke="#FFD700" strokeWidth="1" />
      <path d="M 178 244 L 178 247 L 181 247" stroke="#FFD700" strokeWidth="0.8" fill="none" />
      <rect x="168" y="237" width="20" height="3" rx="1" fill="#3A2A18" />
      <rect x="168" y="254" width="20" height="3" rx="1" fill="#3A2A18" />

      {/* Cou */}
      <rect x="87" y="185" width="26" height="16" rx="5" fill="#F5C5A3" />

      {/* Visage — autorité naturelle */}
      <BaseFace
        eyeColor="#1A3A7A"
        mouthCurve={0.3}
        browRaise={-0.5}
      />

      {/* Cheveux gris distingué */}
      <path
        d="M 52 108 Q 54 68 100 65 Q 146 68 148 108 Q 147 88 140 73 Q 130 51 100 49 Q 70 51 60 73 Q 53 88 52 108 Z"
        fill="#7A7A8A"
      />
      {/* Volume latéral gris élégant */}
      <path
        d="M 52 108 Q 50 95 51 83 Q 53 72 58 66 Q 53 76 54 90 Q 53 102 56 108 Z"
        fill="#9A9AAA"
      />
      <path
        d="M 148 108 Q 150 95 149 83 Q 147 72 142 66 Q 147 76 146 90 Q 147 102 144 108 Z"
        fill="#9A9AAA"
      />
      {/* Dessus gris élégant */}
      <path
        d="M 62 71 Q 80 61 100 59 Q 120 61 138 71 Q 120 65 100 64 Q 80 65 62 71 Z"
        fill="#8A8A9A"
        opacity="0.7"
      />
      {/* Brillance argentée */}
      <path
        d="M 78 63 Q 100 57 122 63"
        stroke="#BABACA"
        strokeWidth="2"
        fill="none"
        opacity="0.5"
      />
    </g>
  )
}

// ─── État 7 — Le Leader (Niv 35-39) ──────────────────────────────────────────
function renderState7(): React.ReactNode {
  return (
    <g>
      <defs>
        <linearGradient id="bg7" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#05050f" />
          <stop offset="100%" stopColor="#0a0a20" />
        </linearGradient>
        <radialGradient id="aura7" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#FFD700" stopOpacity="0.55" />
          <stop offset="50%" stopColor="#FFD700" stopOpacity="0.2" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
        <filter id="blur7">
          <feGaussianBlur stdDeviation="20" />
        </filter>
        <filter id="softGlow7">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <rect width="200" height="280" fill="url(#bg7)" />

      {/* Panorama ville de nuit */}
      {/* Silhouettes bâtiments */}
      <rect x="0" y="160" width="22" height="120" fill="#0d0d22" />
      <rect x="8" y="140" width="14" height="140" fill="#0d0d22" />
      <rect x="20" y="170" width="18" height="110" fill="#0d0d22" />
      <rect x="36" y="150" width="12" height="130" fill="#0d0d22" />
      <rect x="152" y="155" width="14" height="125" fill="#0d0d22" />
      <rect x="163" y="135" width="20" height="145" fill="#0d0d22" />
      <rect x="178" y="165" width="22" height="115" fill="#0d0d22" />
      {/* Lumières fenêtres scintillantes */}
      {[
        {x:2,y:143},{x:10,y:143},{x:2,y:157},{x:10,y:157},{x:2,y:171},{x:10,y:171},
        {x:22,y:153},{x:30,y:153},{x:22,y:167},{x:30,y:167},
        {x:154,y:158},{x:162,y:158},{x:154,y:172},{x:162,y:172},
        {x:165,y:138},{x:174,y:138},{x:165,y:152},{x:174,y:152},{x:165,y:166},{x:174,y:166},
        {x:180,y:168},{x:188,y:168},{x:180,y:182},{x:188,y:182},
      ].map((pt, i) => (
        <rect key={i} x={pt.x} y={pt.y} width="5" height="5" fill="#FFD700" opacity={0.3 + (i % 3) * 0.15} rx="1" />
      ))}
      {/* Reflets dans le sol */}
      <rect x="0" y="255" width="200" height="25" fill="#080818" opacity="0.9" />
      {[10,30,165,185].map((x, i) => (
        <rect key={i} x={x} y="255" width="5" height="25" fill="#FFD700" opacity="0.08" />
      ))}

      {/* Aura dorée intense + particules */}
      <ellipse cx="100" cy="145" rx="95" ry="110" fill="url(#aura7)" filter="url(#blur7)" />
      {/* Particules flottantes */}
      {[
        {cx:60,cy:100,r:2.5},{cx:145,cy:90,r:2},{cx:40,cy:140,r:1.5},
        {cx:162,cy:130,r:2},{cx:55,cy:175,r:1.5},{cx:150,cy:170,r:2.5},
        {cx:75,cy:80,r:1.5},{cx:128,cy:78,r:2},{cx:170,cy:155,r:1.5},
        {cx:35,cy:120,r:2},{cx:165,cy:108,r:1.5},
      ].map((p, i) => (
        <circle key={i} cx={p.cx} cy={p.cy} r={p.r} fill="#FFD700" opacity={0.5 + (i % 3) * 0.15} filter="url(#softGlow7)" />
      ))}

      {/* Costume sombre haut de gamme */}
      <path
        d="M 12 280 L 12 218 Q 26 196 62 189 L 78 185 Q 100 183 122 185 L 138 189 Q 174 196 188 218 L 188 280 Z"
        fill="#181820"
      />
      {/* Revers costume */}
      <path d="M 76 189 L 100 214 L 124 189 L 116 185 L 100 208 L 84 185 Z" fill="#10101A" />
      {/* Chemise blanche */}
      <path d="M 88 185 L 100 207 L 112 185 L 106 183 L 100 203 L 94 183 Z" fill="#f8f8ff" />
      {/* Pin de revers doré */}
      <circle cx="78" cy="203" r="4" fill="#FFD700" filter="url(#softGlow7)" />
      <circle cx="78" cy="203" r="2.5" fill="#FFA500" />
      <circle cx="78" cy="203" r="1" fill="#FFD700" />
      {/* Éclat du pin */}
      <path d="M 78 197 L 78 199 M 84 203 L 82 203 M 78 207 L 78 209 M 72 203 L 74 203" stroke="#FFD700" strokeWidth="0.8" opacity="0.7" />

      {/* Cou */}
      <rect x="87" y="182" width="26" height="16" rx="5" fill="#F5C5A3" />

      {/* Visage regard de leader */}
      <BaseFace eyeColor="#102A6A" mouthCurve={0.15} browRaise={-0.8} />

      {/* Cheveux gris argenté — coupe parfaite */}
      <path
        d="M 52 106 Q 54 66 100 63 Q 146 66 148 106 Q 147 86 139 71 Q 129 49 100 47 Q 71 49 61 71 Q 53 86 52 106 Z"
        fill="#9A9AAA"
      />
      <path
        d="M 52 106 Q 50 93 51 81 Q 53 70 58 64 Q 53 74 54 88 Q 53 100 56 106 Z"
        fill="#AAAABB"
      />
      <path
        d="M 148 106 Q 150 93 149 81 Q 147 70 142 64 Q 147 74 146 88 Q 147 100 144 106 Z"
        fill="#AAAABB"
      />
      <path
        d="M 63 69 Q 80 59 100 57 Q 120 59 137 69 Q 120 63 100 62 Q 80 63 63 69 Z"
        fill="#BABABC"
        opacity="0.7"
      />
      {/* Brillance argentée marquée */}
      <path
        d="M 76 61 Q 100 55 124 61"
        stroke="#DADADF"
        strokeWidth="2.5"
        fill="none"
        opacity="0.6"
      />
    </g>
  )
}

// ─── État 8 — Le Maître (Niv 40-44) ──────────────────────────────────────────
function renderState8(): React.ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id="bg8" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stopColor="#1a0a2e" />
          <stop offset="60%" stopColor="#0a0518" />
          <stop offset="100%" stopColor="#050208" />
        </radialGradient>
        <radialGradient id="nebula8" cx="30%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#6B2FBE" stopOpacity="0.35" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
        <radialGradient id="nebula8b" cx="70%" cy="60%" r="50%">
          <stop offset="0%" stopColor="#2F4FBE" stopOpacity="0.25" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
        <radialGradient id="aura8" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#FFD700" stopOpacity="0.7" />
          <stop offset="45%" stopColor="#FFD700" stopOpacity="0.3" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
        <filter id="blur8">
          <feGaussianBlur stdDeviation="22" />
        </filter>
        <filter id="glow8">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <rect width="200" height="280" fill="url(#bg8)" />
      <rect width="200" height="280" fill="url(#nebula8)" />
      <rect width="200" height="280" fill="url(#nebula8b)" />

      {/* Étoiles */}
      {[
        {cx:15,cy:20},{cx:40,cy:8},{cx:75,cy:15},{cx:125,cy:12},{cx:158,cy:25},{cx:185,cy:10},
        {cx:8,cy:55},{cx:32,cy:70},{cx:170,cy:48},{cx:192,cy:65},{cx:22,cy:100},{cx:180,cy:90},
        {cx:12,cy:140},{cx:190,cy:135},{cx:28,cy:170},{cx:175,cy:168},{cx:10,cy:210},{cx:188,cy:200},
        {cx:55,cy:8},{cx:145,cy:5},{cx:100,cy:20},{cx:168,cy:80},{cx:35,cy:130},{cx:165,cy:220},
      ].map((s, i) => (
        <circle key={i} cx={s.cx} cy={s.cy} r={i % 4 === 0 ? 1.5 : 1} fill="white" opacity={0.4 + (i % 5) * 0.12} />
      ))}

      {/* Aura dorée brillante */}
      <ellipse cx="100" cy="140" rx="100" ry="115" fill="url(#aura8)" filter="url(#blur8)" />

      {/* Couronne de lumière subtile */}
      {[0,1,2,3,4,5,6,7].map(i => {
        const angle = (i / 8) * Math.PI * 2 - Math.PI / 2
        const r1 = 38, r2 = 50
        return (
          <line
            key={i}
            x1={100 + r1 * Math.cos(angle)}
            y1={68 + r1 * Math.sin(angle)}
            x2={100 + r2 * Math.cos(angle)}
            y2={68 + r2 * Math.sin(angle)}
            stroke="#FFD700"
            strokeWidth="1.5"
            opacity="0.5"
            filter="url(#glow8)"
          />
        )
      })}
      <circle cx="100" cy="68" r="36" fill="none" stroke="#FFD700" strokeWidth="0.8" opacity="0.3" />

      {/* Tenue prestige noire avec détails dorés */}
      <path
        d="M 10 280 L 10 215 Q 24 192 62 185 L 78 181 Q 100 179 122 181 L 138 185 Q 176 192 190 215 L 190 280 Z"
        fill="#0e0e14"
      />
      {/* Bordures dorées de la veste */}
      <path d="M 62 185 L 40 215 L 28 280" stroke="#FFD700" strokeWidth="1.5" fill="none" opacity="0.6" />
      <path d="M 138 185 L 160 215 L 172 280" stroke="#FFD700" strokeWidth="1.5" fill="none" opacity="0.6" />
      {/* Revers avec bord doré */}
      <path d="M 76 185 L 100 212 L 124 185 L 116 181 L 100 206 L 84 181 Z" fill="#080810" />
      <path d="M 76 185 L 100 212" stroke="#FFD700" strokeWidth="1.5" fill="none" opacity="0.7" />
      <path d="M 124 185 L 100 212" stroke="#FFD700" strokeWidth="1.5" fill="none" opacity="0.7" />
      {/* Chemise noire avec bord doré */}
      <path d="M 90 181 L 100 205 L 110 181 L 106 179 L 100 201 L 94 179 Z" fill="#1a1a25" />
      {/* Détails dorés — épaulettes subtiles */}
      <path d="M 62 185 Q 80 181 100 180 Q 120 181 138 185" stroke="#FFD700" strokeWidth="1.5" fill="none" opacity="0.5" />
      {/* Bouton doré */}
      <circle cx="100" cy="218" r="3" fill="#FFD700" opacity="0.8" filter="url(#glow8)" />

      {/* Cou */}
      <rect x="87" y="178" width="26" height="16" rx="5" fill="#F5C5A3" />

      {/* Visage — sérénité absolue */}
      <BaseFace eyeColor="#0A1A5A" mouthCurve={0.2} browRaise={1} />

      {/* Cheveux blanc argenté */}
      <path
        d="M 52 104 Q 54 64 100 61 Q 146 64 148 104 Q 147 84 138 69 Q 128 47 100 45 Q 72 47 62 69 Q 53 84 52 104 Z"
        fill="#D0D0E0"
      />
      <path
        d="M 52 104 Q 50 91 51 79 Q 53 68 58 62 Q 53 72 54 86 Q 53 98 56 104 Z"
        fill="#E0E0F0"
      />
      <path
        d="M 148 104 Q 150 91 149 79 Q 147 68 142 62 Q 147 72 146 86 Q 147 98 144 104 Z"
        fill="#E0E0F0"
      />
      {/* Dessus brillant */}
      <path
        d="M 64 67 Q 80 57 100 55 Q 120 57 136 67 Q 120 61 100 60 Q 80 61 64 67 Z"
        fill="#EEEEFC"
        opacity="0.8"
      />
      <path
        d="M 80 58 Q 100 53 120 58"
        stroke="white"
        strokeWidth="2"
        fill="none"
        opacity="0.7"
      />
    </g>
  )
}

// ─── État 9 — La Légende (Niv 45-50) ─────────────────────────────────────────
function renderState9(): React.ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id="bg9" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stopColor="#3A2800" />
          <stop offset="40%" stopColor="#1A1200" />
          <stop offset="100%" stopColor="#050400" />
        </radialGradient>
        <radialGradient id="divineLight9" cx="50%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#FFD700" stopOpacity="0.55" />
          <stop offset="50%" stopColor="#FFD700" stopOpacity="0.2" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
        <radialGradient id="aura9" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#FFD700" stopOpacity="0.9" />
          <stop offset="40%" stopColor="#FFD700" stopOpacity="0.5" />
          <stop offset="75%" stopColor="#FFA500" stopOpacity="0.2" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
        <filter id="blur9">
          <feGaussianBlur stdDeviation="25" />
        </filter>
        <filter id="glow9">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="softGlow9">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <rect width="200" height="280" fill="url(#bg9)" />
      <rect width="200" height="280" fill="url(#divineLight9)" />

      {/* Rayons divins dorés */}
      {[0,1,2,3,4,5,6,7,8,9,10,11].map(i => {
        const angle = (i / 12) * Math.PI * 2 - Math.PI / 2
        const len = 90 + (i % 3) * 20
        return (
          <line
            key={i}
            x1={100}
            y1={80}
            x2={100 + len * Math.cos(angle)}
            y2={80 + len * Math.sin(angle)}
            stroke="#FFD700"
            strokeWidth={i % 3 === 0 ? 2 : 1}
            opacity={i % 3 === 0 ? 0.4 : 0.2}
            filter="url(#blur9)"
          />
        )
      })}

      {/* Aura maximale */}
      <ellipse cx="100" cy="135" rx="110" ry="130" fill="url(#aura9)" filter="url(#blur9)" />

      {/* Particules abondantes */}
      {[
        {cx:35,cy:55,r:3},{cx:168,cy:50,r:2.5},{cx:22,cy:95,r:2},{cx:180,cy:88,r:2.5},
        {cx:28,cy:140,r:3},{cx:174,cy:135,r:2},{cx:42,cy:185,r:2.5},{cx:160,cy:182,r:3},
        {cx:58,cy:42,r:2},{cx:145,cy:38,r:2.5},{cx:75,cy:28,r:1.5},{cx:128,cy:25,r:2},
        {cx:15,cy:65,r:1.5},{cx:186,cy:70,r:2},{cx:20,cy:170,r:1.5},{cx:182,cy:165,r:2},
      ].map((p, i) => (
        <circle key={i} cx={p.cx} cy={p.cy} r={p.r} fill="#FFD700" opacity={0.6 + (i % 4) * 0.1} filter="url(#softGlow9)" />
      ))}

      {/* Couronne épurée */}
      {/* Base de la couronne */}
      <path
        d="M 72 48 L 72 62 L 80 55 L 88 65 L 100 52 L 112 65 L 120 55 L 128 62 L 128 48 Z"
        fill="none"
        stroke="#FFD700"
        strokeWidth="2"
        filter="url(#glow9)"
        opacity="0.9"
      />
      {/* Remplissage subtil couronne */}
      <path
        d="M 72 48 L 72 62 L 80 55 L 88 65 L 100 52 L 112 65 L 120 55 L 128 62 L 128 48 Z"
        fill="#FFD700"
        opacity="0.15"
      />
      {/* Gemmes couronne */}
      <circle cx="100" cy="50" r="4" fill="#FFD700" filter="url(#glow9)" opacity="0.95" />
      <circle cx="80" cy="56" r="3" fill="#FFA500" filter="url(#softGlow9)" opacity="0.8" />
      <circle cx="120" cy="56" r="3" fill="#FFA500" filter="url(#softGlow9)" opacity="0.8" />
      <circle cx="72" cy="52" r="2" fill="#FFD700" opacity="0.7" />
      <circle cx="128" cy="52" r="2" fill="#FFD700" opacity="0.7" />

      {/* Tenue légendaire noire et or */}
      <path
        d="M 8 280 L 8 212 Q 22 188 62 181 L 78 177 Q 100 175 122 177 L 138 181 Q 178 188 192 212 L 192 280 Z"
        fill="#080808"
      />
      {/* Broderies et symboles dorés */}
      {/* Bordures épaulières */}
      <path d="M 62 181 Q 82 177 100 176 Q 118 177 138 181" stroke="#FFD700" strokeWidth="2" fill="none" filter="url(#softGlow9)" opacity="0.8" />
      {/* Lignes de costume */}
      <path d="M 62 181 L 38 212 L 22 280" stroke="#FFD700" strokeWidth="2" fill="none" opacity="0.6" filter="url(#softGlow9)" />
      <path d="M 138 181 L 162 212 L 178 280" stroke="#FFD700" strokeWidth="2" fill="none" opacity="0.6" filter="url(#softGlow9)" />
      {/* Revers avec symboles */}
      <path d="M 76 181 L 100 208 L 124 181 L 116 177 L 100 202 L 84 177 Z" fill="#060606" />
      <path d="M 76 181 L 100 208" stroke="#FFD700" strokeWidth="2" fill="none" filter="url(#softGlow9)" opacity="0.85" />
      <path d="M 124 181 L 100 208" stroke="#FFD700" strokeWidth="2" fill="none" filter="url(#softGlow9)" opacity="0.85" />
      {/* Symbole central tenue (rune stylisée) */}
      <path d="M 96 220 L 100 213 L 104 220 M 96 220 L 104 220 M 98 220 L 98 228 L 102 228 L 102 220" stroke="#FFD700" strokeWidth="1.2" fill="none" opacity="0.7" filter="url(#softGlow9)" />
      {/* Motif sur les épaules */}
      <path d="M 50 195 Q 55 192 62 190" stroke="#FFD700" strokeWidth="1.2" fill="none" opacity="0.5" />
      <path d="M 150 195 Q 145 192 138 190" stroke="#FFD700" strokeWidth="1.2" fill="none" opacity="0.5" />

      {/* Cou */}
      <rect x="87" y="174" width="26" height="16" rx="5" fill="#F5C5A3" />

      {/* Visage — transcendance */}
      <BaseFace eyeColor="#0A0A2A" mouthCurve={0.3} browRaise={1.5} />
      {/* Yeux légèrement lumineux — surbrillance */}
      <circle cx="80" cy="133" r="7" fill="none" stroke="#FFD700" strokeWidth="0.5" opacity="0.4" filter="url(#softGlow9)" />
      <circle cx="120" cy="133" r="7" fill="none" stroke="#FFD700" strokeWidth="0.5" opacity="0.4" filter="url(#softGlow9)" />

      {/* Cheveux blanc lumineux */}
      <path
        d="M 52 102 Q 54 62 100 59 Q 146 62 148 102 Q 147 82 137 67 Q 127 45 100 43 Q 73 45 63 67 Q 53 82 52 102 Z"
        fill="#F0F0FF"
        filter="url(#softGlow9)"
      />
      <path
        d="M 52 102 Q 50 89 51 77 Q 53 66 58 60 Q 53 70 54 84 Q 53 96 56 102 Z"
        fill="white"
        opacity="0.9"
        filter="url(#softGlow9)"
      />
      <path
        d="M 148 102 Q 150 89 149 77 Q 147 66 142 60 Q 147 70 146 84 Q 147 96 144 102 Z"
        fill="white"
        opacity="0.9"
        filter="url(#softGlow9)"
      />
      {/* Dessus blanc éclatant */}
      <path
        d="M 65 65 Q 82 55 100 53 Q 118 55 135 65 Q 118 59 100 58 Q 82 59 65 65 Z"
        fill="white"
        opacity="0.9"
      />
      <path
        d="M 78 56 Q 100 50 122 56"
        stroke="white"
        strokeWidth="3"
        fill="none"
        opacity="0.9"
        filter="url(#glow9)"
      />
    </g>
  )
}

// ─── Tableau des renderers ────────────────────────────────────────────────────

const STATE_RENDERERS = [
  renderState0,
  renderState1,
  renderState2,
  renderState3,
  renderState4,
  renderState5,
  renderState6,
  renderState7,
  renderState8,
  renderState9,
]

// ─── Composant principal ──────────────────────────────────────────────────────

export default function CharacterAvatar({
  niveau,
  size = 200,
  className = '',
}: CharacterAvatarProps) {
  const state = getEvolutionState(niveau)
  const label = EVOLUTION_LABELS[state]

  return (
    <div className={className}>
      <svg
        viewBox="0 0 200 280"
        width={size}
        height={size * 1.4}
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: 'block' }}
      >
        {STATE_RENDERERS[state]()}
      </svg>
      <p className="text-center text-xs text-purple-300 mt-1 font-medium">{label}</p>
    </div>
  )
}
