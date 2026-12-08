import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'

/** A thin gold line at the very top that fills as the reader scrolls. */
export default function ScrollProgress() {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 })

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gold"
      style={{ scaleX: reduce ? scrollYProgress : smooth }}
    />
  )
}