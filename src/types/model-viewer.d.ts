import type { DetailedHTMLProps, HTMLAttributes } from 'react'

declare global {
  namespace React.JSX {
    interface IntrinsicElements {
      'model-viewer': DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
        src?: string
        alt?: string
        'camera-controls'?: boolean
        'auto-rotate'?: boolean
        'shadow-intensity'?: string
      }
    }
  }
}

export { }
