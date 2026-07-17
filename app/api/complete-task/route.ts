import { NextRequest, NextResponse } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase-server'

function getXPForNextLevel(niveau: number): number {
  if (niveau <= 10) return 100
  if (niveau <= 20) return 250
  if (niveau <= 30) return 500
  if (niveau <= 40) return 1000
  return 2500
}

export async function POST(req: NextRequest) {
  try {
    const { taskId } = await req.json()
    const supabase = await createServerSupabaseClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    // Get task
    const { data: task, error: taskError } = await supabase
      .from('taches')
      .select('*')
      .eq('id', taskId)
      .eq('user_id', user.id)
      .single()

    if (taskError || !task) return NextResponse.json({ error: 'Task not found' }, { status: 404 })
    if (task.statut === 'completed') return NextResponse.json({ error: 'Already completed' }, { status: 400 })

    // Mark task completed
    await supabase
      .from('taches')
      .update({ statut: 'completed', completed_at: new Date().toISOString() })
      .eq('id', taskId)

    // Get current profile
    const { data: profile } = await supabase
      .from('profiles')
      .select('niveau, xp_current, xp_total')
      .eq('id', user.id)
      .single()

    if (!profile) return NextResponse.json({ error: 'Profile not found' }, { status: 404 })

    const xpGagne = task.xp_valeur
    let newXpCurrent = (profile.xp_current ?? 0) + xpGagne
    let newXpTotal = (profile.xp_total ?? 0) + xpGagne
    let newNiveau = profile.niveau ?? 1
    const niveauAvant = newNiveau

    // Handle level up
    while (newXpCurrent >= getXPForNextLevel(newNiveau) && newNiveau < 50) {
      newXpCurrent -= getXPForNextLevel(newNiveau)
      newNiveau++
    }

    // Update profile
    await supabase
      .from('profiles')
      .update({ xp_current: newXpCurrent, xp_total: newXpTotal, niveau: newNiveau, updated_at: new Date().toISOString() })
      .eq('id', user.id)

    // Log XP
    await supabase.from('xp_log').insert({
      user_id: user.id,
      source: 'tache',
      source_id: taskId,
      xp_gagne: xpGagne,
      niveau_avant: niveauAvant,
      niveau_apres: newNiveau,
    })

    return NextResponse.json({ success: true, xpGagne, newNiveau, levelUp: newNiveau > niveauAvant })
  } catch (error) {
    console.error('Error completing task:', error)
    return NextResponse.json({ error: 'Failed to complete task' }, { status: 500 })
  }
}
