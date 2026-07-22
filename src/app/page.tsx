import Link from 'next/link'
import { createSupabaseClient } from '@/lib/supabase'
import { listProyectosPublicos } from '@/lib/proyectos'

export default async function HomePage() {
  const client = createSupabaseClient()
  const proyectos = await listProyectosPublicos(client)

  return (
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="text-2xl font-bold">Proyectos disponibles</h1>
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        {proyectos.map((proyecto) => (
          <Link
            key={proyecto.slug}
            href={`/proyecto/${proyecto.slug}`}
            className="block rounded border p-4 hover:shadow"
          >
            <h2 className="font-semibold">{proyecto.nombre}</h2>
            <p className="text-sm text-gray-600">{proyecto.ciudad}</p>
          </Link>
        ))}
      </div>
    </main>
  )
}
