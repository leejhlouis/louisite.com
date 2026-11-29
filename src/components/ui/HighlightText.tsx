import type { ReactNode } from 'react'

export default function HighlightText({ children }: { children: ReactNode }) {
  return <span className='hero-highlight'>{children}</span>
}
