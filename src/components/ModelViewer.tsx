'use client'

import '@google/model-viewer'

type ModelViewerProps = {
  modeloUrl: string
  alt: string
}

export function ModelViewer({ modeloUrl, alt }: ModelViewerProps) {
  return (
    <model-viewer
      src={modeloUrl}
      alt={alt}
      camera-controls
      auto-rotate
      shadow-intensity="1"
      style={{ width: '100%', height: '500px', backgroundColor: '#f2f2f2' }}
    >
      <button
        slot="hotspot-entrada"
        data-position="0 1 1"
        data-normal="0 0 1"
        className="rounded-full bg-white px-3 py-1 text-sm shadow"
      >
        Entrada principal
      </button>
    </model-viewer>
  )
}
