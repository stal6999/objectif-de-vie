'use client'
import CharacterAvatar from './CharacterAvatar'
import FantastiqueAvatar, { type FantastiqueSubtype } from './FantastiqueAvatar'

interface UniversalAvatarProps {
  characterType?: string | null   // 'reel' | 'fantastique' | null
  characterSubtype?: string | null  // 'elfe' | 'orc' | 'robot' | 'superhero' | 'reptilien' | null
  niveau: number
  size?: number
  className?: string
}

export default function UniversalAvatar({ 
  characterType, 
  characterSubtype,
  niveau, 
  size = 200, 
  className = '' 
}: UniversalAvatarProps) {
  if (characterType === 'fantastique' && characterSubtype) {
    return (
      <FantastiqueAvatar 
        subtype={characterSubtype as FantastiqueSubtype}
        niveau={niveau}
        size={size}
        className={className}
      />
    )
  }
  // Par défaut : type Réel
  return <CharacterAvatar niveau={niveau} size={size} className={className} />
}
