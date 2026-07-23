import { createSupabaseAdminClient } from './supabase-admin'

// Astronaut.glb is a stand-in for a real architectural model — same
// placeholder-model decision already approved in the spec's "Validación del
// MVP" section. Swap this URL (or add a CLI arg) once a real developer GLB
// is available.
const PLACEHOLDER_MODEL_URL =
  'https://modelviewer.dev/shared-assets/models/Astronaut.glb'

async function main() {
  const admin = createSupabaseAdminClient()

  const modeloResponse = await fetch(PLACEHOLDER_MODEL_URL)
  if (!modeloResponse.ok) {
    throw new Error(`No se pudo descargar el modelo placeholder: ${modeloResponse.status}`)
  }
  const modeloBuffer = Buffer.from(await modeloResponse.arrayBuffer())

  const { error: uploadError } = await admin.storage
    .from('modelos-3d')
    .upload('demo/proyecto-demo.glb', modeloBuffer, {
      contentType: 'model/gltf-binary',
      upsert: true,
    })
  if (uploadError) throw uploadError

  const { data: publicUrlData } = admin.storage
    .from('modelos-3d')
    .getPublicUrl('demo/proyecto-demo.glb')

  const { error: insertError } = await admin.from('proyectos').upsert(
    {
      slug: 'proyecto-demo',
      nombre: 'Proyecto Demo',
      developer: 'Sibbë_planos (interno)',
      ciudad: 'Santa Cruz',
      precio_desde: 85000,
      m2: 62,
      contacto_telefono: '59170000000',
      contacto_email: 'demo@sibbe.dev',
      modelo_url: publicUrlData.publicUrl,
      renders_urls: [] as string[],
      planos_urls: [] as string[],
      amenities: ['Piscina', 'Gimnasio', 'Seguridad 24h'],
      es_publico: true,
    },
    { onConflict: 'slug' }
  )
  if (insertError) throw insertError

  console.log('Seed OK:', publicUrlData.publicUrl)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
