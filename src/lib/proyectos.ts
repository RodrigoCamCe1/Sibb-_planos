import type { SupabaseClient } from '@supabase/supabase-js'
import type { Proyecto } from '@/types/proyecto'

export async function getProyectoBySlug(
  client: SupabaseClient,
  slug: string
): Promise<Proyecto | null> {
  const { data, error } = await client
    .from('proyectos')
    .select('*')
    .eq('slug', slug)
    .maybeSingle()

  if (error) throw error
  return data as Proyecto | null
}

export async function listProyectosPublicos(
  client: SupabaseClient
): Promise<Proyecto[]> {
  const { data, error } = await client
    .from('proyectos')
    .select('*')
    .eq('es_publico', true)
    .order('created_at', { ascending: false })

  if (error) throw error
  return (data as Proyecto[]) ?? []
}
