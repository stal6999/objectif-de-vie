import { NextRequest, NextResponse } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase-server'

export async function POST(req: NextRequest) {
  try {
    const { energie, humeur, indicateur, victoire, apprentissage } = await req.json()
    const supabase = await createServerSupabaseClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const today = new Date().toISOString().split('T')[0]

    // Check doublon
    const { data: existing } = await supabase
      .from('check_ins')
      .select('id')
      .eq('user_id', user.id)
      .eq('date', today)
      .single()

    if (existing) {
      return NextResponse.json({ error: 'Check-in already done today', alreadyDone: true }, { status: 400 })
    }

    // Insert check-in
    await supabase.from('check_ins').insert({
      user_id: user.id,
      date: today,
      energie,
      humeur,
      indicateur,
      victoire: victoire || null,
      notes: apprentissage || null,
    })

    // Calculate XP
    const xpGagne = 5 + (victoire?.trim() ? 5 : 0)

    // Get profile
    const { data: profile } = await supabase
      .from('profiles')
      .select('niveau, xp_current, xp_total, streak')
      .eq('id', user.id)
      .single()

    if (profile) {
      let newXpCurrent = (profile.xp_current ?? 0) + xpGagne
      let newXpTotal = (profile.xp_total ?? 0) + xpGagne
      let newNiveau = profile.niveau ?? 1

      function getXPForLevel(n: number): number {
        if (n <= 10) return 100
        if (n <= 20) return 250
        if (n <= 30) return 500
        if (n <= 40) return 1000
        return 2500
      }

      while (newXpCurrent >= getXPForLevel(newNiveau) && newNiveau < 50) {
        newXpCurrent -= getXPForLevel(newNiveau)
        newNiveau++
      }

      // Streak: check if yesterday had a check-in
      const yesterday = new Date()
      yesterday.setDate(yesterday.getDate() - 1)
      const yesterdayStr = yesterday.toISOString().split('T')[0]
      const { data: yesterdayCheckin } = await supabase
        .from('check_ins')
        .select('id')
        .eq('user_id', user.id)
        .eq('date', yesterdayStr)
        .single()

      const newStreak = yesterdayCheckin ? (profile.streak ?? 0) + 1 : 1

      await supabase
        .from('profiles')
        .update({ xp_current: newXpCurrent, xp_total: newXpTotal, niveau: newNiveau, streak: newStreak, updated_at: new Date().toISOString() })
        .eq('id', user.id)

      await supabase.from('xp_log').insert({
        user_id: user.id,
        source: 'checkin',
        xp_gagne: xpGagne,
        niveau_avant: profile.niveau,
        niveau_apres: newNiveau,
      })
    }

    return NextResponse.json({ success: true, xpGagne })
  } catch (error) {
    console.error('Error saving check-in:', error)
    return NextResponse.json({ error: 'Failed to save check-in' }, { status: 500 })
  }
}
