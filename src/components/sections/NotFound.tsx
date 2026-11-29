'use client'

import clsx from 'clsx'
import useMounted from '@/hooks/useMounted'
import { RiArrowLeftLine } from '@remixicon/react'

import Button from '@/components/ui/button/Button'
import Heading1 from '@/components/ui/heading/Heading1'
import Section from '@/components/layouts/Section'

export default function NotFound() {
  const mounted: boolean = useMounted()

  return (
    <div
      className={clsx({
        'animate-start': mounted
      })}
    >
      <Section
        className='flex h-[90vh] flex-col justify-center md:items-center'
        maxWidthClass='md:max-w-screen-md'
      >
        <Heading1
          className={clsx(
            'animate-fade-in',
            'text-violet-950 dark:text-violet-50',
            'text-4xl md:text-center md:text-5xl'
          )}
        >
          The page is not available
        </Heading1>
        <p className={clsx('animate-fade-in', 'mb-4 text-lg md:text-center md:text-xl')}>
          Oh, snap! You&apos;re in the middle of nowhere, but don&apos;t worry, returning home is
          just one click away.
        </p>
        <Button icon={<RiArrowLeftLine />} className='animate-fade-in pl-1 md:mx-auto' href='/'>
          Go home
        </Button>
      </Section>
    </div>
  )
}
