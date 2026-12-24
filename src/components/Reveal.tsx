import type { CSSProperties, ReactNode } from 'react'
import { useInView } from '../lib/useInView'

type RevealProps = {
  children: ReactNode
  index?: number
  className?: string
  as?: 'div' | 'li' | 'section' | 'article' | 'header' | 'footer'
}

export function Reveal({ children, index = 0, className, as = 'div' }: RevealProps) {
  const { ref, inView } = useInView<HTMLElement>()
  const Tag = as

  return (
    <Tag
      ref={ref as never}
      className={className ? `reveal ${className}` : 'reveal'}
      data-reveal=""
      data-in={inView ? 'true' : 'false'}
      style={{ '--i': index } as CSSProperties}
    >
      {children}
    </Tag>
  )
}
