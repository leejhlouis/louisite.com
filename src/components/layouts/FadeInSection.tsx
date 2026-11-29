'use client'

import Section from '@/components/layouts/Section'
import useMounted from '@/hooks/useMounted'
import ComponentProps from '@/types/components/ComponentProps'
import clsx from 'clsx'

export default function FadeInSection({
  className = '',
  children,
  maxWidthClass
}: ComponentProps & {
  maxWidthClass?: string
}) {
  const mounted = useMounted()

  return (
    <Section className={clsx(mounted && 'animate-start', className)} maxWidthClass={maxWidthClass}>
      {children}
    </Section>
  )
}
