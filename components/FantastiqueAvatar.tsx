'use client'
import React from 'react'

export type FantastiqueSubtype = 'elfe' | 'orc' | 'robot' | 'superhero' | 'reptilien'

interface FantastiqueAvatarProps {
  subtype: FantastiqueSubtype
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

// ─── ELFE ───────────────────────────────────────────────────────────────────

function ElfeBase({ state }: { state: number }) {
  const skinColor = '#E8D5B0'
  const hairColors = ['#7DAF7D','#6BA06B','#5A9B5A','#4A8B4A','#5AAA5A','#6EC06E','#8AD08A','#A0E0A0','#C0F0C0','#E0FFE0']
  const hairColor = hairColors[state]
  const bgColors = [
    ['#1a2e1a','#0d1a0d'], ['#1a3a1a','#0d200d'], ['#1a4a2a','#0a2a15'],
    ['#1a3a2a','#0d2a1a'], ['#1a4a1a','#0d3a0d'], ['#1a5a2a','#0a3a15'],
    ['#1a4a3a','#0a2a25'], ['#0d2a1a','#060f0a'], ['#0d1a2a','#060a0f'],
    ['#1a0a2a','#0d0615']
  ]
  const auraOpacity = Math.min(state * 0.1, 0.9)
  const auraColors = ['none','#4af04a','#3ae03a','#5af05a','#afd040','#5af08a','#aaee44','#ffd700','#00ffaa','#ffffff']
  const outfitColors = ['#8B6914','#2d7a2d','#1a5a2a','#2a4a1a','#3a5a1a','#1a3a2a','#2a3a1a','#1a2a1a','#f0e0ff','#ffffff']
  const [bg1, bg2] = bgColors[state]
  const aura = auraColors[state]

  return (
    <>
      <defs>
        <linearGradient id={`e${state}bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={bg1}/>
          <stop offset="100%" stopColor={bg2}/>
        </linearGradient>
        {aura !== 'none' && (
          <radialGradient id={`e${state}aura`} cx="50%" cy="60%">
            <stop offset="0%" stopColor={aura} stopOpacity={auraOpacity}/>
            <stop offset="100%" stopColor={aura} stopOpacity="0"/>
          </radialGradient>
        )}
        <filter id={`e${state}glow`}>
          <feGaussianBlur stdDeviation="3" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      {/* Background */}
      <rect width="200" height="280" fill={`url(#e${state}bg)`}/>
      {/* Forest trees silhouette */}
      {[20,40,60,140,160,180].map((x,i) => (
        <ellipse key={i} cx={x} cy={state>=5?30:50} rx={18+i%3*5} ry={40+i%2*20} fill="#0a1a0a" opacity="0.6"/>
      ))}
      {/* Aura */}
      {aura !== 'none' && <ellipse cx="100" cy="160" rx="90" ry="110" fill={`url(#e${state}aura)`}/>}
      {/* Magic particles at high levels */}
      {state >= 6 && [30,70,130,170,60,140].map((x,i) => (
        <circle key={i} cx={x} cy={40+i*20} r={2+i%2} fill={aura} opacity={0.4+i*0.1}/>
      ))}
      {/* Neck */}
      <rect x="88" y="175" width="24" height="30" rx="5" fill={skinColor}/>
      {/* Outfit */}
      <path d={`M55,280 Q60,200 80,190 Q100,185 120,190 Q140,200 145,280Z`} fill={outfitColors[state]}/>
      {state >= 4 && <path d="M75,195 Q100,185 125,195 L130,210 Q100,200 70,210Z" fill={state>=7?"#FFD700":"#5a5a2a"} opacity="0.8"/>}
      {/* Shoulder armor at higher levels */}
      {state >= 3 && <>
        <ellipse cx="70" cy="195" rx="18" ry="10" fill={state>=6?"#C0C0C0":"#5a7a2a"} opacity="0.9"/>
        <ellipse cx="130" cy="195" rx="18" ry="10" fill={state>=6?"#C0C0C0":"#5a7a2a"} opacity="0.9"/>
      </>}
      {/* Face */}
      <ellipse cx="100" cy="130" rx="52" ry="58" fill={skinColor}/>
      {/* Ears (pointy elf ears) */}
      <path d="M50,120 Q35,110 38,100 Q45,115 52,120Z" fill={skinColor}/>
      <path d="M150,120 Q165,110 162,100 Q155,115 148,120Z" fill={skinColor}/>
      {/* Eyes */}
      <ellipse cx="82" cy="125" rx="10" ry="7" fill="#fff"/>
      <ellipse cx="118" cy="125" rx="10" ry="7" fill="#fff"/>
      <ellipse cx="82" cy="126" rx="6" ry="5" fill="#2a8a2a"/>
      <ellipse cx="118" cy="126" rx="6" ry="5" fill="#2a8a2a"/>
      <circle cx="80" cy="124" r="2" fill="#000"/>
      <circle cx="116" cy="124" r="2" fill="#000"/>
      <circle cx="81" cy="123" r="1" fill="#fff" opacity="0.7"/>
      <circle cx="117" cy="123" r="1" fill="#fff" opacity="0.7"/>
      {/* Eyebrows */}
      <path d="M73,115 Q82,111 91,115" stroke="#5a7a3a" strokeWidth="2" fill="none"/>
      <path d="M109,115 Q118,111 127,115" stroke="#5a7a3a" strokeWidth="2" fill="none"/>
      {/* Nose */}
      <path d="M97,130 Q100,140 103,130" stroke="#c0a080" strokeWidth="1.5" fill="none"/>
      {/* Mouth */}
      <path d={`M88,150 Q100,${state>=2?157:155} 112,150`} stroke="#c08080" strokeWidth="2" fill="none"/>
      {/* Hair */}
      <ellipse cx="100" cy="90" rx="54" ry="45" fill={hairColor}/>
      <path d="M48,110 Q40,130 45,160 Q50,140 55,130Z" fill={hairColor}/>
      <path d="M152,110 Q160,130 155,160 Q150,140 145,130Z" fill={hairColor}/>
      {/* Elaborate braids at higher levels */}
      {state >= 1 && <>
        <path d="M52,120 Q45,150 48,180" stroke={hairColor} strokeWidth="8" fill="none" strokeLinecap="round"/>
        <path d="M148,120 Q155,150 152,180" stroke={hairColor} strokeWidth="8" fill="none" strokeLinecap="round"/>
      </>}
      {/* Crown/headpiece at high levels */}
      {state >= 6 && <>
        <path d="M65,80 L75,65 L85,78 L100,60 L115,78 L125,65 L135,80" stroke="#C0C0C0" strokeWidth="3" fill="none"/>
        <circle cx="100" cy="60" r="5" fill="#7FFF00" opacity="0.9"/>
      </>}
      {/* Gemme frontale */}
      {state >= 3 && <ellipse cx="100" cy="95" rx="5" ry="4" fill={state>=8?"#ffffff":"#7FFF00"} opacity="0.9" filter={`url(#e${state}glow)`}/>}
      {/* Title badge */}
      {state >= 8 && <path d="M70,270 Q100,260 130,270 Q100,280 70,270Z" fill="#FFD700" opacity="0.7"/>}
    </>
  )
}

// ─── ORC ────────────────────────────────────────────────────────────────────

function OrcBase({ state }: { state: number }) {
  const greenShades = ['#5A8A2F','#508A28','#4A8020','#407820','#4A8820','#3a7820','#387020','#306820','#285820','#204820']
  const skinColor = greenShades[state]
  const bgColors = [
    ['#3a3a2a','#1a1a0a'], ['#2a1a0a','#1a0a00'], ['#3a2a1a','#1a0a00'],
    ['#4a1a1a','#2a0a0a'], ['#4a3a1a','#2a2a0a'], ['#3a2a3a','#1a0a2a'],
    ['#2a1a2a','#0a0a1a'], ['#1a1a3a','#0a0a2a'], ['#3a0a0a','#1a0000'],
    ['#1a0a0a','#0a0000']
  ]
  const auraColors = ['none','#ff4a00','#ff6600','#ff2200','#ff4400','#00ff44','#00cc44','#00ff88','#ff0000','#ff6600']
  const auraOpacity = Math.min(0.15 + state * 0.08, 0.8)
  const [bg1, bg2] = bgColors[state]
  const aura = auraColors[state]
  const muscleScale = 0.7 + state * 0.05

  return (
    <>
      <defs>
        <linearGradient id={`o${state}bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={bg1}/>
          <stop offset="100%" stopColor={bg2}/>
        </linearGradient>
        {aura !== 'none' && (
          <radialGradient id={`o${state}aura`} cx="50%" cy="70%">
            <stop offset="0%" stopColor={aura} stopOpacity={auraOpacity}/>
            <stop offset="100%" stopColor={aura} stopOpacity="0"/>
          </radialGradient>
        )}
      </defs>
      <rect width="200" height="280" fill={`url(#o${state}bg)`}/>
      {/* Rocky terrain */}
      <path d="M0,240 Q50,210 100,230 Q150,210 200,240 L200,280 L0,280Z" fill="#2a1a0a" opacity="0.6"/>
      {/* Aura */}
      {aura !== 'none' && <ellipse cx="100" cy="200" rx="95" ry="80" fill={`url(#o${state}aura)`}/>}
      {/* Fire particles at high state */}
      {state >= 6 && [40,70,100,130,160].map((x,i) => (
        <path key={i} d={`M${x},${200-i*10} Q${x+5},${185-i*10} ${x},${175-i*10}`} stroke={aura} strokeWidth="2" fill="none" opacity="0.5"/>
      ))}
      {/* Body - massive orc */}
      <ellipse cx="100" cy={200+state*1} rx={50+state*3} ry={45+state*2} fill={skinColor} transform={`scale(${muscleScale} 1) translate(${(1-muscleScale)*100/muscleScale} 0)`}/>
      {/* Chest muscles */}
      <ellipse cx="88" cy="195" rx="20" ry="18" fill={skinColor} stroke="#3a5a1a" strokeWidth="1"/>
      <ellipse cx="112" cy="195" rx="20" ry="18" fill={skinColor} stroke="#3a5a1a" strokeWidth="1"/>
      {/* Outfit/armor */}
      {state === 0 && <path d="M70,220 Q100,215 130,220 L135,280 L65,280Z" fill="#5a4a2a"/>}
      {state >= 1 && <path d="M60,215 Q100,205 140,215 L145,280 L55,280Z" fill={state>=6?"#1a1a1a":"#5a3a1a"}/>}
      {state >= 3 && <>
        <rect x="55" y="185" width="20" height="12" rx="3" fill="#4a4a4a"/>
        <rect x="125" y="185" width="20" height="12" rx="3" fill="#4a4a4a"/>
        {/* Spikes on shoulders */}
        {[0,1,2].map(i => <path key={i} d={`M${56+i*5},185 L${58+i*5},175 L${60+i*5},185`} fill="#888"/>)}
        {[0,1,2].map(i => <path key={i} d={`M${126+i*5},185 L${128+i*5},175 L${130+i*5},185`} fill="#888"/>)}
      </>}
      {/* Tattoos */}
      {state >= 3 && <>
        <path d="M62,190 Q65,200 60,210" stroke="#1a5a1a" strokeWidth="2" fill="none"/>
        <path d="M138,190 Q135,200 140,210" stroke="#1a5a1a" strokeWidth="2" fill="none"/>
      </>}
      {/* Neck */}
      <rect x="83" y="170" width="34" height="25" rx="5" fill={skinColor}/>
      {/* Head */}
      <ellipse cx="100" cy="135" rx="55" ry="55" fill={skinColor}/>
      {/* Brow ridges */}
      <path d="M55,115 Q100,105 145,115" stroke="#3a5a1a" strokeWidth="5" fill="none" strokeLinecap="round"/>
      {/* Eyes - small, menacing */}
      <ellipse cx="82" cy="128" rx="10" ry="8" fill="#1a0a0a"/>
      <ellipse cx="118" cy="128" rx="10" ry="8" fill="#1a0a0a"/>
      <ellipse cx="82" cy="128" rx="5" ry="4" fill={state>=7?"#ff0000":"#cc4400"}/>
      <ellipse cx="118" cy="128" rx="5" ry="4" fill={state>=7?"#ff0000":"#cc4400"}/>
      <circle cx="81" cy="127" r="1.5" fill="#fff" opacity="0.5"/>
      <circle cx="117" cy="127" r="1.5" fill="#fff" opacity="0.5"/>
      {/* Nose - broad */}
      <ellipse cx="100" cy="142" rx="12" ry="8" fill={skinColor} stroke="#3a5a1a" strokeWidth="1"/>
      <circle cx="93" cy="144" r="4" fill="#3a5a1a" opacity="0.5"/>
      <circle cx="107" cy="144" r="4" fill="#3a5a1a" opacity="0.5"/>
      {/* Mouth with tusks */}
      <path d="M82,158 Q100,165 118,158" stroke="#1a0a0a" strokeWidth="2" fill="none"/>
      <rect x="90" y="160" width="6" height="12" rx="2" fill="#f0f0e0"/>
      <rect x="104" y="160" width="6" height="12" rx="2" fill="#f0f0e0"/>
      {/* Ears */}
      <path d="M46,125 Q30,115 33,105 Q42,120 48,125Z" fill={skinColor}/>
      <path d="M154,125 Q170,115 167,105 Q158,120 152,125Z" fill={skinColor}/>
      {/* Hair / mohawk */}
      {state <= 3 && <path d="M85,82 Q100,70 115,82 Q108,95 100,90 Q92,95 85,82Z" fill="#2a1a0a"/>}
      {state >= 4 && <path d="M80,80 L100,55 L120,80 Q110,90 100,85 Q90,90 80,80Z" fill="#1a0a0a"/>}
      {/* War crown at top levels */}
      {state >= 8 && <>
        <path d="M60,90 L70,70 L80,88 L100,65 L120,88 L130,70 L140,90" stroke="#8B4513" strokeWidth="3" fill="none"/>
        {[70,100,130].map((x,i) => <circle key={i} cx={x} cy={i===1?65:70} r="4" fill="#cc0000"/>)}
      </>}
    </>
  )
}

// ─── ROBOT ──────────────────────────────────────────────────────────────────

function RobotBase({ state }: { state: number }) {
  const metalColors = ['#5a5a6a','#6a6a7a','#5a5a7a','#4a4a6a','#3a3a5a','#2a2a4a','#3a3a5a','#4a4a7a','#6a6aaa','#aaaaff']
  const metalColor = metalColors[state]
  const eyeColors = ['#ff2200','#ff6600','#ff8800','#ff2200','#ff0000','#0088ff','#00ccff','#ffffff','#ffffff','#ffffff']
  const eyeColor = eyeColors[state]
  const bgColors = [
    ['#0a0a0a','#1a1a1a'], ['#1a1a2a','#0a0a1a'], ['#0a0a2a','#1a1a4a'],
    ['#2a0a0a','#1a0a1a'], ['#3a0a1a','#2a0a2a'], ['#0a0a3a','#1a1a4a'],
    ['#0a1a2a','#0a0a1a'], ['#0a0a3a','#0a0a2a'], ['#0a0a0a','#0a0a1a'],
    ['#0a0a1a','#1a1aff']
  ]
  const [bg1, bg2] = bgColors[state]
  const neonColor = state >= 5 ? '#00ccff' : state >= 2 ? '#0055ff' : '#ff4400'

  return (
    <>
      <defs>
        <linearGradient id={`r${state}bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={bg1}/>
          <stop offset="100%" stopColor={bg2}/>
        </linearGradient>
        <radialGradient id={`r${state}glow`} cx="50%" cy="50%">
          <stop offset="0%" stopColor={neonColor} stopOpacity={0.3+state*0.05}/>
          <stop offset="100%" stopColor={neonColor} stopOpacity="0"/>
        </radialGradient>
        <filter id={`r${state}blur`}>
          <feGaussianBlur stdDeviation="2"/>
        </filter>
      </defs>
      <rect width="200" height="280" fill={`url(#r${state}bg)`}/>
      {/* Grid/circuit background */}
      {[0,1,2,3,4].map(i => <line key={`h${i}`} x1="0" y1={i*70} x2="200" y2={i*70} stroke={neonColor} strokeWidth="0.3" opacity="0.3"/>)}
      {[0,1,2,3,4].map(i => <line key={`v${i}`} x1={i*50} y1="0" x2={i*50} y2="280" stroke={neonColor} strokeWidth="0.3" opacity="0.3"/>)}
      {/* Glow */}
      <ellipse cx="100" cy="160" rx="90" ry="100" fill={`url(#r${state}glow)`}/>
      {/* Sparks at low levels */}
      {state <= 1 && [80,100,120].map((x,i) => (
        <path key={i} d={`M${x},250 L${x+3},240 L${x},245 L${x-3},235`} stroke="#ffaa00" strokeWidth="1.5" fill="none" opacity="0.7"/>
      ))}
      {/* Vapor lines */}
      {state >= 1 && state <= 5 && [70,100,130].map((x,i) => (
        <path key={i} d={`M${x},220 Q${x+5},210 ${x},200 Q${x-5},190 ${x},180`} stroke="#aaaacc" strokeWidth="1" fill="none" opacity="0.3"/>
      ))}
      {/* Body chassis */}
      <path d="M55,280 L55,185 Q100,175 145,185 L145,280Z" fill={metalColor}/>
      {/* Body panels */}
      <rect x="70" y="195" width="60" height="40" rx="3" fill={metalColor} stroke={neonColor} strokeWidth="1" opacity="0.8"/>
      {/* Chest light */}
      <rect x="88" y="205" width="24" height="14" rx="3" fill={eyeColor} opacity="0.8"/>
      {/* Circuit lines on chest */}
      <line x1="70" y1="210" x2="88" y2="210" stroke={neonColor} strokeWidth="1" opacity="0.6"/>
      <line x1="112" y1="210" x2="130" y2="210" stroke={neonColor} strokeWidth="1" opacity="0.6"/>
      {/* Shoulders */}
      <rect x="42" y="182" width="18" height="14" rx="4" fill={metalColor} stroke={neonColor} strokeWidth="1"/>
      <rect x="140" y="182" width="18" height="14" rx="4" fill={metalColor} stroke={neonColor} strokeWidth="1"/>
      {/* Cape at mid levels */}
      {state >= 2 && state <= 5 && <>
        <path d="M45,185 Q30,210 35,260 L55,240 Z" fill="#1a1a2a" opacity="0.8"/>
        <path d="M155,185 Q170,210 165,260 L145,240 Z" fill="#1a1a2a" opacity="0.8"/>
      </>}
      {/* Hat at state 3 */}
      {state === 3 && <path d="M55,100 Q100,85 145,100 L140,82 Q100,72 60,82Z" fill="#1a1a3a" stroke={neonColor} strokeWidth="1"/>}
      {/* Guns at mid levels */}
      {state >= 3 && state <= 6 && <>
        <rect x="30" y="200" width="20" height="6" rx="2" fill="#3a3a4a"/>
        <rect x="150" y="200" width="20" height="6" rx="2" fill="#3a3a4a"/>
        <circle cx="30" cy="203" r="3" fill={eyeColor} opacity="0.7"/>
        <circle cx="170" cy="203" r="3" fill={eyeColor} opacity="0.7"/>
      </>}
      {/* Neck */}
      <rect x="85" y="170" width="30" height="20" rx="4" fill={metalColor} stroke={neonColor} strokeWidth="1"/>
      {/* Head - geometric */}
      <rect x="52" y="90" width="96" height="85" rx={state>=5?20:10} fill={metalColor} stroke={neonColor} strokeWidth={state>=8?2:1}/>
      {/* Face visor */}
      <rect x="62" y="105" width="76" height="40" rx="5" fill="#0a0a1a"/>
      {/* Eyes */}
      <rect x="72" y="115" width="22" height="12" rx="4" fill={eyeColor} opacity="0.9"/>
      <rect x="106" y="115" width="22" height="12" rx="4" fill={eyeColor} opacity="0.9"/>
      {/* Eye glow */}
      <rect x="72" y="115" width="22" height="12" rx="4" fill={eyeColor} filter={`url(#r${state}blur)`} opacity="0.5"/>
      <rect x="106" y="115" width="22" height="12" rx="4" fill={eyeColor} filter={`url(#r${state}blur)`} opacity="0.5"/>
      {/* Mouth indicator */}
      <rect x="75" y="132" width="50" height="6" rx="2" fill={neonColor} opacity="0.5"/>
      {/* Antenna */}
      <line x1="100" y1="90" x2="100" y2="72" stroke={neonColor} strokeWidth="2"/>
      <circle cx="100" cy="70" r="4" fill={eyeColor} opacity="0.8"/>
      {/* Side vents */}
      {[0,1,2].map(i => <rect key={i} x="53" y={100+i*12} width="8" height="4" rx="1" fill={neonColor} opacity="0.5"/>)}
      {[0,1,2].map(i => <rect key={i} x="139" y={100+i*12} width="8" height="4" rx="1" fill={neonColor} opacity="0.5"/>)}
      {/* Geometric shapes at max level */}
      {state >= 8 && [0,1,2,3,4,5].map(i => (
        <circle key={i} cx={50+i*20} cy={30+i*10} r={3} fill={neonColor} opacity={0.3+i*0.1}/>
      ))}
    </>
  )
}

// ─── SUPER-HERO ──────────────────────────────────────────────────────────────

function SuperheroBase({ state }: { state: number }) {
  const costumeColors = ['#444455','#1a1aff','#1a1aff','#0000cc','#0000aa','#2244cc','#1133bb','#0022aa','#001188','#000066']
  const accentColors = ['#888888','#ff4400','#ffaa00','#ffcc00','#ffd700','#ffd700','#ffd700','#ffffff','#ffffff','#ffffff']
  const bgSky = [
    ['#4a7aaa','#2a4a7a'], ['#2a2a4a','#1a1a3a'], ['#1a1a3a','#0a0a2a'],
    ['#2a3a6a','#1a2a4a'], ['#1a2a6a','#0a1a3a'], ['#0a0a4a','#1a1a6a'],
    ['#4a6aaa','#1a3a6a'], ['#0a0a2a','#0a0a4a'], ['#000000','#0a0a2a'],
    ['#000000','#000033']
  ]
  const costume = costumeColors[state]
  const accent = accentColors[state]
  const [bg1, bg2] = bgSky[state]
  const auraOpacity = 0.05 + state * 0.07

  return (
    <>
      <defs>
        <linearGradient id={`sh${state}bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={bg1}/>
          <stop offset="100%" stopColor={bg2}/>
        </linearGradient>
        <radialGradient id={`sh${state}aura`} cx="50%" cy="40%">
          <stop offset="0%" stopColor={accent} stopOpacity={auraOpacity*2}/>
          <stop offset="100%" stopColor={accent} stopOpacity="0"/>
        </radialGradient>
      </defs>
      <rect width="200" height="280" fill={`url(#sh${state}bg)`}/>
      {/* City silhouette */}
      {state <= 5 && [15,35,55,130,155,175].map((x,i) => (
        <rect key={i} x={x} y={220-i%3*30} width={18+i%2*10} height={80+i%3*30} fill="#0a0a1a" opacity="0.6"/>
      ))}
      {/* Stars at high levels */}
      {state >= 7 && [20,50,80,120,160,190,30,70,110,150].map((x,i) => (
        <circle key={i} cx={x} cy={10+i%4*20} r={1+i%2} fill="#fff" opacity={0.3+i%3*0.2}/>
      ))}
      {/* Aura */}
      <ellipse cx="100" cy="150" rx="95" ry="130" fill={`url(#sh${state}aura)`}/>
      {/* Energy rays at max */}
      {state >= 7 && [0,45,90,135,180,225,270,315].map((angle,i) => {
        const rad = angle * Math.PI / 180
        return <line key={i} x1="100" y1="140" x2={100+Math.cos(rad)*90} y2={140+Math.sin(rad)*90} stroke={accent} strokeWidth="1" opacity="0.2"/>
      })}
      {/* Cape */}
      {state >= 4 && <>
        <path d="M55,190 Q40,230 45,280 L65,250 Z" fill={costume} opacity="0.8"/>
        <path d="M145,190 Q160,230 155,280 L135,250 Z" fill={costume} opacity="0.8"/>
      </>}
      {/* Body */}
      <path d="M55,280 L60,190 Q100,178 140,190 L145,280Z" fill={costume}/>
      {/* Chest symbol */}
      <path d="M85,195 L100,185 L115,195 L110,210 L100,215 L90,210Z" fill={accent} opacity="0.9"/>
      {/* Muscle lines */}
      <path d="M80,200 Q85,210 80,220" stroke={accent} strokeWidth="1" fill="none" opacity="0.4"/>
      <path d="M120,200 Q115,210 120,220" stroke={accent} strokeWidth="1" fill="none" opacity="0.4"/>
      {/* Belt */}
      {state >= 2 && <rect x="65" y="225" width="70" height="8" rx="3" fill={accent} opacity="0.7"/>}
      {/* Shoulder pads */}
      {state >= 4 && <>
        <ellipse cx="62" cy="190" rx="14" ry="8" fill={accent} opacity="0.8"/>
        <ellipse cx="138" cy="190" rx="14" ry="8" fill={accent} opacity="0.8"/>
      </>}
      {/* Neck */}
      <rect x="86" y="172" width="28" height="22" rx="4" fill="#E8C89A"/>
      {/* Head */}
      <ellipse cx="100" cy="128" rx="50" ry="55" fill="#E8C89A"/>
      {/* Mask at state >= 1 */}
      {state >= 1 && <>
        <path d="M55,115 Q100,100 145,115 L145,135 Q100,130 55,135Z" fill={costume} opacity="0.85"/>
        {/* Mask eyes */}
        <ellipse cx="80" cy="122" rx="11" ry="7" fill={accent}/>
        <ellipse cx="120" cy="122" rx="11" ry="7" fill={accent}/>
        <ellipse cx="80" cy="122" rx="6" ry="4" fill="#fff"/>
        <ellipse cx="120" cy="122" rx="6" ry="4" fill="#fff"/>
      </>}
      {state === 0 && <>
        {/* Normal eyes */}
        <ellipse cx="82" cy="125" rx="9" ry="6" fill="#fff"/>
        <ellipse cx="118" cy="125" rx="9" ry="6" fill="#fff"/>
        <ellipse cx="82" cy="125" rx="5" ry="4" fill="#3a6aaa"/>
        <ellipse cx="118" cy="125" rx="5" ry="4" fill="#3a6aaa"/>
        <circle cx="80" cy="123" r="1.5" fill="#000"/>
        <circle cx="116" cy="123" r="1.5" fill="#000"/>
      </>}
      {/* Eyebrows */}
      <path d="M73,112 Q82,108 91,112" stroke={state>=1?accent:"#5a4a3a"} strokeWidth="2" fill="none"/>
      <path d="M109,112 Q118,108 127,112" stroke={state>=1?accent:"#5a4a3a"} strokeWidth="2" fill="none"/>
      {/* Nose */}
      <path d="M97,132 Q100,140 103,132" stroke="#c0a080" strokeWidth="1.5" fill="none"/>
      {/* Mouth */}
      <path d="M87,147 Q100,154 113,147" stroke="#c08080" strokeWidth="2" fill="none"/>
      {/* Hair */}
      <ellipse cx="100" cy="88" rx="52" ry="43" fill={state>=7?"#1a1a5a":state>=3?"#1a1a3a":"#3a2a1a"}/>
      {/* Heroic chin */}
      <path d="M80,168 Q100,178 120,168" fill="#E8C89A"/>
      {/* Halo at top levels */}
      {state >= 7 && <ellipse cx="100" cy="72" rx="40" ry="8" fill="none" stroke={accent} strokeWidth="2" opacity="0.6"/>}
    </>
  )
}

// ─── REPTILIEN ───────────────────────────────────────────────────────────────

function ReptilienBase({ state }: { state: number }) {
  const scaleColors = ['#2a4a7a','#2a5a8a','#1a4a7a','#2a5a9a','#1a4a8a','#3a5a9a','#1a3a6a','#1a2a5a','#0a1a4a','#0a0a3a']
  const scaleColor = scaleColors[state]
  const bgColors = [
    ['#0a1a2a','#0a0a1a'], ['#0a2a3a','#0a1a2a'], ['#0a2a2a','#0a1a1a'],
    ['#1a2a3a','#0a1a2a'], ['#1a3a4a','#0a1a2a'], ['#0a2a4a','#0a1a2a'],
    ['#0a1a3a','#0a0a2a'], ['#0a0a3a','#0a0a2a'], ['#0a0a2a','#0a0a1a'],
    ['#0a0a1a','#1a0a3a']
  ]
  const glowColors = ['#2a6aaa','#2a7aaa','#1a6a9a','#3a6aaa','#2a5aaa','#4a6aaa','#2a4a8a','#2a3a7a','#1a2a6a','#5a3aff']
  const [bg1, bg2] = bgColors[state]
  const glow = glowColors[state]
  const auraOpacity = 0.05 + state * 0.07

  return (
    <>
      <defs>
        <linearGradient id={`rp${state}bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={bg1}/>
          <stop offset="100%" stopColor={bg2}/>
        </linearGradient>
        <radialGradient id={`rp${state}glow`} cx="50%" cy="50%">
          <stop offset="0%" stopColor={glow} stopOpacity={auraOpacity*2}/>
          <stop offset="100%" stopColor={glow} stopOpacity="0"/>
        </radialGradient>
      </defs>
      <rect width="200" height="280" fill={`url(#rp${state}bg)`}/>
      {/* Misty swamp/ruins background */}
      <ellipse cx="100" cy="260" rx="100" ry="30" fill="#0a1a1a" opacity="0.8"/>
      {[20,60,140,180].map((x,i) => (
        <rect key={i} x={x-8} y={180-i%2*40} width="16" height={80+i%2*40} fill="#0a1a2a" opacity="0.5"/>
      ))}
      {/* Glow */}
      <ellipse cx="100" cy="170" rx="90" ry="100" fill={`url(#rp${state}glow)`}/>
      {/* Magic particles at high level */}
      {state >= 5 && [30,70,130,170].map((x,i) => (
        <circle key={i} cx={x} cy={40+i*30} r="2" fill={glow} opacity={0.3+i*0.1}/>
      ))}
      {/* Body */}
      <path d="M55,280 L60,190 Q100,178 140,190 L145,280Z" fill={scaleColor}/>
      {/* Scale pattern on body */}
      {[0,1,2,3].map(row => [0,1,2,3,4].map(col => (
        <ellipse key={`${row}-${col}`} cx={65+col*18} cy={195+row*20} rx="7" ry="5" fill="none" stroke="#1a3a5a" strokeWidth="0.8" opacity="0.6"/>
      )))}
      {/* Armor/gear */}
      {state >= 2 && <>
        <rect x="78" y="192" width="44" height="30" rx="3" fill="#2a3a4a" opacity="0.7"/>
        <path d="M78,195 Q100,190 122,195" stroke={glow} strokeWidth="1.5" fill="none" opacity="0.6"/>
      </>}
      {state >= 4 && <>
        {/* Shoulder guards */}
        <ellipse cx="60" cy="190" rx="16" ry="10" fill="#1a2a4a" stroke={glow} strokeWidth="1"/>
        <ellipse cx="140" cy="190" rx="16" ry="10" fill="#1a2a4a" stroke={glow} strokeWidth="1"/>
        {/* Bow hint */}
        <path d="M25,175 Q20,200 25,225" stroke="#5a4a3a" strokeWidth="4" fill="none" strokeLinecap="round"/>
        <line x1="25" y1="175" x2="25" y2="225" stroke="#c8a060" strokeWidth="1"/>
      </>}
      {/* Tail */}
      <path d="M130,280 Q160,260 180,280" stroke={scaleColor} strokeWidth="12" fill="none" strokeLinecap="round"/>
      {/* Neck */}
      <rect x="85" y="170" width="30" height="24" rx="5" fill={scaleColor}/>
      {/* Scale pattern neck */}
      <ellipse cx="100" cy="178" rx="10" ry="5" fill="none" stroke="#1a3a5a" strokeWidth="0.8" opacity="0.6"/>
      {/* Head - reptilian shape */}
      <path d="M52,120 Q55,80 100,72 Q145,80 148,120 Q148,165 130,175 Q100,182 70,175 Q52,165 52,120Z" fill={scaleColor}/>
      {/* Snout */}
      <path d="M80,155 Q100,168 120,155 Q115,175 100,178 Q85,175 80,155Z" fill={scaleColor}/>
      {/* Nostrils */}
      <circle cx="93" cy="163" r="3" fill="#0a1a2a"/>
      <circle cx="107" cy="163" r="3" fill="#0a1a2a"/>
      {/* Scale pattern on head */}
      {[85,100,115].map((x,i) => (
        <ellipse key={i} cx={x} cy={100+i*10} rx="8" ry="5" fill="none" stroke="#1a2a4a" strokeWidth="0.8" opacity="0.5"/>
      ))}
      {/* Eyes - reptilian, slit pupils */}
      <ellipse cx="78" cy="118" rx="13" ry="10" fill="#ff8800" opacity="0.9"/>
      <ellipse cx="122" cy="118" rx="13" ry="10" fill="#ff8800" opacity="0.9"/>
      <ellipse cx="78" cy="118" rx="3" ry="8" fill="#0a0000"/>
      <ellipse cx="122" cy="118" rx="3" ry="8" fill="#0a0000"/>
      <ellipse cx="77" cy="116" rx="1" ry="3" fill="#fff" opacity="0.5"/>
      <ellipse cx="121" cy="116" rx="1" ry="3" fill="#fff" opacity="0.5"/>
      {/* Eye brow ridges */}
      <path d="M67,108 Q78,103 89,108" stroke="#1a3a5a" strokeWidth="3" fill="none" strokeLinecap="round"/>
      <path d="M111,108 Q122,103 133,108" stroke="#1a3a5a" strokeWidth="3" fill="none" strokeLinecap="round"/>
      {/* Crest/fin on head */}
      {state >= 2 && <>
        <path d="M90,72 Q95,55 100,50 Q105,55 110,72" fill={glow} opacity="0.6"/>
        {state >= 5 && [85,100,115].map((x,i) => (
          <path key={i} d={`M${x},78 Q${x},60 ${x+(i-1)*5},55`} fill={glow} opacity={0.4+i*0.1}/>
        ))}
      </>}
      {/* Horns at high level */}
      {state >= 6 && <>
        <path d="M72,90 Q60,65 65,55 Q70,70 75,85Z" fill="#3a3a4a"/>
        <path d="M128,90 Q140,65 135,55 Q130,70 125,85Z" fill="#3a3a4a"/>
      </>}
      {/* Crown/rune mark at top */}
      {state >= 8 && <path d="M80,75 L90,60 L100,55 L110,60 L120,75" stroke={glow} strokeWidth="2" fill="none" opacity="0.8"/>}
    </>
  )
}

// ─── LABELS ──────────────────────────────────────────────────────────────────

const SUBTYPE_LABELS: Record<FantastiqueSubtype, string[]> = {
  elfe: ["La Recrue","L'Apprentie","La Chasseresse","La Gardienne","La Mage-Guerrière","La Grande Chasseresse","La Commandante","L'Archère Légendaire","La Grande Prêtresse","La Légende Elfique"],
  orc: ["L'Orculin","Le Jeune Guerrier","Le Pillard","Le Berserker","Le Champion","Le Chef de Clan","Le Warchief","Le Grand Shaman","Le Dieu de Guerre","Le Seigneur des Orques"],
  robot: ["Le Prototype","Le Modèle Basique","L'Opérateur","Le Chasseur","Le Pistolero","L'Assassin","Le Gardien","L'Arme Suprême","La Singularité","Le Dieu Machine"],
  superhero: ["Le Civil","L'Apprenti Héros","Le Justicier","Le Héros Local","Le Champion","Le Défenseur","Le Super-Héros","La Légende","L'Ascendant","Le Héros Cosmique"],
  reptilien: ["Le Lézardeau","L'Éclaireur","Le Chasseur des Marais","Le Guerrier Écailleux","Le Capitaine","L'Archer des Ruines","Le Seigneur des Marais","Le Commandant","Le Gardien Ancestral","Le Dieu Reptilien"],
}

// ─── EXPORT ──────────────────────────────────────────────────────────────────

export default function FantastiqueAvatar({ subtype, niveau, size = 200, className = '' }: FantastiqueAvatarProps) {
  const state = getEvolutionState(niveau)
  const label = SUBTYPE_LABELS[subtype][state]

  const renderContent = () => {
    switch (subtype) {
      case 'elfe': return <ElfeBase state={state}/>
      case 'orc': return <OrcBase state={state}/>
      case 'robot': return <RobotBase state={state}/>
      case 'superhero': return <SuperheroBase state={state}/>
      case 'reptilien': return <ReptilienBase state={state}/>
    }
  }

  return (
    <div className={className}>
      <svg
        viewBox="0 0 200 280"
        width={size}
        height={Math.round(size * 1.4)}
        xmlns="http://www.w3.org/2000/svg"
      >
        {renderContent()}
      </svg>
      <p className="text-center text-xs text-purple-300 mt-1 font-medium">{label}</p>
    </div>
  )
}
