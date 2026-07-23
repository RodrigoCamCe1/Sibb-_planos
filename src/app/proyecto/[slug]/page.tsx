import { notFound } from 'next/navigation'
import { createSupabaseClient } from '@/lib/supabase'
import { getProyectoBySlug } from '@/lib/proyectos'
import ModelViewerLoader from './ModelViewerLoader'

export default async function ProyectoPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const client = createSupabaseClient()
  const proyecto = await getProyectoBySlug(client, slug)
  if (!proyecto) notFound()

  const whatsappHref = proyecto.contacto_telefono
    ? `https://wa.me/${proyecto.contacto_telefono.replace(/\D/g, '')}`
    : null

  return (
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="text-2xl font-bold">{proyecto.nombre}</h1>
      <ModelViewerLoader modeloUrl={proyecto.modelo_url} alt={proyecto.nombre} />
      <section className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <h2 className="font-semibold">Info comercial</h2>
          <ul className="mt-2 space-y-1 text-sm">
            <li>Desarrollador: {proyecto.developer ?? '—'}</li>
            <li>Ciudad: {proyecto.ciudad ?? '—'}</li>
            <li>
              Precio desde:{' '}
              {proyecto.precio_desde ? `$${proyecto.precio_desde}` : '—'}
            </li>
            <li>Superficie: {proyecto.m2 ? `${proyecto.m2} m²` : '—'}</li>
          </ul>
          {whatsappHref && (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block rounded bg-green-600 px-4 py-2 text-white"
            >
              Contactar por WhatsApp
            </a>
          )}
          {proyecto.contacto_email && (
            <a
              href={`mailto:${proyecto.contacto_email}`}
              className="mt-4 ml-2 inline-block rounded bg-blue-600 px-4 py-2 text-white"
            >
              Contactar por email
            </a>
          )}
          <h2 className="mt-4 font-semibold">Amenities</h2>
          <ul className="mt-2 space-y-1 text-sm">
            {proyecto.amenities.map((amenity) => (
              <li key={amenity}>{amenity}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-semibold">Renders</h2>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {proyecto.renders_urls.map((url) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={url} src={url} alt={proyecto.nombre} className="rounded" />
            ))}
          </div>
          <h2 className="mt-4 font-semibold">Planos</h2>
          <ul className="mt-2 space-y-1 text-sm">
            {proyecto.planos_urls.map((url) => (
              <li key={url}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline"
                >
                  Descargar plano
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}
