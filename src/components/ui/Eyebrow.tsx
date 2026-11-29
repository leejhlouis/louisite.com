import clsx from 'clsx'
import ComponentProps from '@/types/components/ComponentProps'

export default function Eyebrow({ id, className, children }: ComponentProps) {
  return (
    <p
      id={id}
      className={clsx(
        'text-muted font-mono text-[0.65rem] font-semibold tracking-[0.18em] uppercase',
        className
      )}
    >
      {children}
    </p>
  )
}
