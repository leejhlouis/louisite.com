import clsx from 'clsx'
import ComponentProps from '@/types/components/ComponentProps'

export default function Heading1({ id, className, children }: ComponentProps) {
  return (
    <h1
      id={id}
      className={clsx(className, 'text-ink py-8 text-3xl font-bold tracking-tight md:text-4xl')}
    >
      {children}
    </h1>
  )
}
