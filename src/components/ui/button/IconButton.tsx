import clsx from 'clsx'
import { forwardRef, type ButtonHTMLAttributes } from 'react'
import ButtonProps from '@/types/components/buttons/ButtonProps'

type IconButtonProps = ButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonProps | 'children'>

const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { onClick, className, screenReaderText, icon, ...buttonProps },
  ref
) {
  return (
    <button
      ref={ref}
      type='button'
      onClick={onClick}
      {...buttonProps}
      className={clsx(
        className,
        'touch-target group border-line/70 bg-surface/10 text-ink flex h-9 w-9 items-center justify-center rounded-xl border',
        'hover:border-signal hover:text-signal transition-colors duration-200'
      )}
    >
      <span className='sr-only'>{screenReaderText}</span>
      <span className='group-hover:text-signal transition-colors'>{icon}</span>
    </button>
  )
})

export default IconButton
