import { useState } from 'react'
import useInView from '../hooks/useInView.js'

/**
 * Animates children into view on scroll.
 * variant: 'up' | 'left' | 'right' | 'zoom' | 'fade'
 */
export default function Reveal({ children, variant = 'up', delay = 0, as: Tag = 'div', className = '', ...rest }) {
  const [ref, inView] = useInView()
  const [settled, setSettled] = useState(false)
  return (
    <Tag
      ref={ref}
      className={`reveal reveal-${variant} ${inView ? 'is-visible' : ''} ${className}`}
      style={settled ? undefined : { transitionDelay: `${delay}ms` }}
      onTransitionEnd={(e) => { if (inView && e.target === e.currentTarget) setSettled(true) }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
