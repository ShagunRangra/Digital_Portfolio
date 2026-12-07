import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export default function Loader({ onDone }) {
  const [show, setShow] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setShow(false), 900)
    return () => clearTimeout(t)
  }, [])

  return (
    <AnimatePresence onExitComplete={onDone}>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-burgundy"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
          role="status"
          aria-label="Loading portfolio"
        >
          <motion.div
            className="grid h-24 w-24 place-items-center rounded-full border border-gold font-serif text-3xl text-cream"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            SR
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
