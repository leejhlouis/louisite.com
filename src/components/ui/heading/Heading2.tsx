import clsx from 'clsx'
import ComponentProps from '@/types/components/ComponentProps'

export default function Heading2({ id, className, children }: ComponentProps) {
  return (
    <h2
      id={id}
      className={clsx(
        className,
        'text-ink py-4 text-2xl font-bold tracking-[-0.025em] md:text-3xl'
      )}
    >
      {children}
    </h2>
  )
}
