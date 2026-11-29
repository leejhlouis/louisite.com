import type { ReactNode } from 'react'

export default function HighlightText({ children }: { children: ReactNode }) {
  return <span className='text-signal'>{children}</span>
}
