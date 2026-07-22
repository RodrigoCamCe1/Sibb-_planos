import { describe, it, expect, vi } from 'vitest'
import type { SupabaseClient } from '@supabase/supabase-js'
import { getProyectoBySlug, listProyectosPublicos } from '../src/lib/proyectos'

function makeMockClient(resolvedValue: { data: unknown; error: unknown }) {
  const chain: Record<string, unknown> = {}
  chain.select = vi.fn(() => chain)
  chain.eq = vi.fn(() => chain)
  chain.maybeSingle = vi.fn(() => Promise.resolve(resolvedValue))
  chain.order = vi.fn(() => Promise.resolve(resolvedValue))
  return { from: vi.fn(() => chain) } as unknown as SupabaseClient
}

describe('getProyectoBySlug', () => {
  it('returns the proyecto when found', async () => {
    const client = makeMockClient({ data: { slug: 'demo' }, error: null })
    const result = await getProyectoBySlug(client, 'demo')
    expect(result).toEqual({ slug: 'demo' })
  })

  it('returns null when not found', async () => {
    const client = makeMockClient({ data: null, error: null })
    const result = await getProyectoBySlug(client, 'nope')
    expect(result).toBeNull()
  })

  it('throws when supabase returns an error', async () => {
    const client = makeMockClient({ data: null, error: new Error('boom') })
    await expect(getProyectoBySlug(client, 'demo')).rejects.toThrow('boom')
  })
})

describe('listProyectosPublicos', () => {
  it('returns the rows supabase resolves', async () => {
    const client = makeMockClient({ data: [{ slug: 'a' }], error: null })
    const result = await listProyectosPublicos(client)
    expect(result).toEqual([{ slug: 'a' }])
  })

  it('returns an empty array when data is null', async () => {
    const client = makeMockClient({ data: null, error: null })
    const result = await listProyectosPublicos(client)
    expect(result).toEqual([])
  })
})
