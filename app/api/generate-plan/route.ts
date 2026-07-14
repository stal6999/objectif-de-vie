import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

export async function POST(req: NextRequest) {
  try {
    const { axe, answers } = await req.json()

    const prompt = `Tu es un coach de vie expert en développement personnel et en planification d'objectifs.

Un utilisateur vient de répondre à un questionnaire de cadrage pour l'axe "${axe}".

Voici ses réponses :
- Objectif final : ${answers.objectif_final}
- Pourquoi c'est important : ${answers.pourquoi}
- Délai souhaité : ${answers.deadline}
- Point de départ : ${answers.point_depart}
- Étapes perçues : ${answers.etapes_percues}
- Ressources disponibles : ${answers.ressources}
- Plus gros obstacle : ${answers.obstacle}
- Tentatives passées : ${answers.tentatives_passees}
- Rythme préféré : ${answers.rythme}
- Indicateur de succès : ${answers.indicateur_succes}
- Ce qui rend fier : ${answers.fierte}
- Ce qui fait abandonner : ${answers.abandon}

Ta mission :
1. Analyse le délai souhaité vs la réalité. Si irréaliste, sois honnête et propose un délai réaliste.
2. Identifie le profil de motivation dominant (visuel / émotionnel / progressif) basé sur les réponses 11 et 12.
3. Génère un plan structuré avec des objectifs annuels, mensuels, hebdomadaires.
4. Génère 5 premières tâches concrètes pour commencer dès aujourd'hui.

Réponds en JSON strict avec cette structure :
{
  "analyse_delai": "string — ton analyse honnête du délai",
  "delai_recommande": "string — délai réaliste recommandé",
  "profil_motivation": "visuel | emotionnel | progressif",
  "message_bienvenue": "string — message personnalisé de bienvenue basé sur le profil émotionnel",
  "objectifs_annuels": ["string"],
  "objectifs_mensuels": ["string — 3 objectifs pour le 1er mois"],
  "objectifs_hebdomadaires": ["string — 3 objectifs pour la 1ère semaine"],
  "premieres_taches": [
    {
      "titre": "string",
      "description": "string",
      "duree": "court | moyen | long",
      "xp": 10 | 25 | 50
    }
  ]
}`

    const message = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 2000,
      messages: [{ role: 'user', content: prompt }],
    })

    const content = message.content[0]
    if (content.type !== 'text') {
      throw new Error('Unexpected response type')
    }

    // Parse JSON from response
    const jsonMatch = content.text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) throw new Error('No JSON found in response')
    
    const plan = JSON.parse(jsonMatch[0])

    // TODO: Save to Supabase
    
    return NextResponse.json({ success: true, plan })
  } catch (error) {
    console.error('Error generating plan:', error)
    return NextResponse.json({ error: 'Failed to generate plan' }, { status: 500 })
  }
}
