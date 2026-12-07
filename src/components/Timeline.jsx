import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'

/** A vertical line that draws itself as the reader scrolls past. */
export default function Timeline({ children, className = '', track = 'bg-burgundy/15' }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })

  return (
    <div ref={ref} className={`relative ${className}`}>
      <span aria-hidden="true" className={`absolute bottom-2 left-[7px] top-2 w-px ${track}`} />
      <motion.span
        aria-hidden="true"
        className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-gold"
        style={{ scaleY: reduce ? 1 : scaleY }}
      />
      {children}
    </div>
  )
}
