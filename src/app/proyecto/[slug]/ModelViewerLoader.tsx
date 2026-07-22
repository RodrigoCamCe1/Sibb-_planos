'use client'

import dynamic from 'next/dynamic'

// ssr: false is required — @google/model-viewer registers a custom element
// via `customElements`, which doesn't exist during server rendering.
// next/dynamic with ssr:false is only allowed inside a Client Component,
// hence this wrapper — the page itself stays an async Server Component.
const ModelViewer = dynamic(
  () => import('@/components/ModelViewer').then((m) => m.ModelViewer),
  { ssr: false }
)

type ModelViewerLoaderProps = {
  modeloUrl: string
  alt: string
}

export default function ModelViewerLoader({
  modeloUrl,
  alt,
}: ModelViewerLoaderProps) {
  return <ModelViewer modeloUrl={modeloUrl} alt={alt} />
}
