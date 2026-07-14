export type MotivationProfile = 'visuel' | 'emotionnel' | 'progressif'

export type Axe = 'professionnel' | 'physique' | 'loisirs'

export interface User {
  id: string
  email: string
  created_at: string
  avatar_type?: string
}

export interface Profile {
  id: string
  user_id: string
  axes_choisis: Axe[]
  niveau: number
  xp_total: number
  xp_pro: number
  xp_physique: number
  xp_loisirs: number
  motivation_profile: MotivationProfile
  objectif_principal?: string
  onboarding_complete: boolean
}

export interface Task {
  id: string
  user_id: string
  axe: Axe
  titre: string
  description?: string
  duree: 'court' | 'moyen' | 'long'
  xp_valeur: number
  statut: 'pending' | 'completed'
  date_creation: string
  date_completion?: string
}

export interface Checkin {
  id: string
  user_id: string
  date: string
  energie: number
  humeur: number
  indicateur_axe: number
  victoire?: string
  apprentissage?: string
  xp_gagne: number
}

export interface OnboardingAnswers {
  objectif_final: string
  pourquoi: string
  deadline: string
  point_depart: string
  etapes_percues: string
  ressources: string
  obstacle: string
  tentatives_passees: string
  rythme: string
  indicateur_succes: string
  fierte: string
  abandon: string
}

export const XP_VALUES = {
  tache_courte: 10,
  tache_moyenne: 25,
  tache_longue: 50,
  checkin: 5,
  victoire: 5,
} as const

export const NIVEAU_XP_REQUIS: Record<number, number> = Object.fromEntries([
  ...Array.from({length: 10}, (_, i) => [i + 1, (i + 1) * 100]),
  ...Array.from({length: 10}, (_, i) => [i + 11, (i + 1) * 250]),
  ...Array.from({length: 10}, (_, i) => [i + 21, (i + 1) * 500]),
  ...Array.from({length: 10}, (_, i) => [i + 31, (i + 1) * 1000]),
  ...Array.from({length: 10}, (_, i) => [i + 41, (i + 1) * 2500]),
])

export function getXPForNextLevel(niveau: number): number {
  if (niveau <= 10) return 100
  if (niveau <= 20) return 250
  if (niveau <= 30) return 500
  if (niveau <= 40) return 1000
  return 2500
}

export function getEvolutionMajeure(niveau: number): boolean {
  return niveau % 5 === 0
}

export function getMicroEvolutionType(niveau: number): Axe {
  const cycle = niveau % 4
  if (cycle === 1) return 'professionnel'
  if (cycle === 2) return 'physique'
  if (cycle === 3) return 'loisirs'
  return 'professionnel'
}
