'use client'

import { useState } from 'react'
import clsx from 'clsx'
import useEventListener from '@/hooks/useEventListener'
import { RiArrowUpFill } from '@remixicon/react'
import IconButton from '@/components/ui/button/IconButton'

const SCROLL_OFFSET = 120

export default function ScrollToTopFAB() {
  const [isButtonVisible, setButtonVisible] = useState<boolean>(false)

  const scrollToTop = (): void => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEventListener('scroll', (): void => {
    const { scrollY, innerHeight } = window
    const { scrollHeight } = document.documentElement
    setButtonVisible(
      scrollY + SCROLL_OFFSET > innerHeight && scrollY + innerHeight < scrollHeight - SCROLL_OFFSET
    )
  })

  return (
    <div className='fixed right-0 bottom-0 z-40 mr-6 mb-6'>
      <IconButton
        className={clsx('duration-300', {
          'opacity-100': isButtonVisible,
          'opacity-0': !isButtonVisible
        })}
        icon={<RiArrowUpFill size={24} />}
        screenReaderText='Scroll to top'
        onClick={scrollToTop}
      />
    </div>
  )
}
