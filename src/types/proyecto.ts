export type Proyecto = {
  id: string
  slug: string
  nombre: string
  developer: string | null
  ciudad: string | null
  precio_desde: number | null
  m2: number | null
  contacto_telefono: string | null
  contacto_email: string | null
  modelo_url: string
  renders_urls: string[]
  planos_urls: string[]
  amenities: string[]
  es_publico: boolean
  created_at: string
}
