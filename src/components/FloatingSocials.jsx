import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { profile, whatsappLink } from '../data/content'
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './Icons'

const links = [
  [profile.linkedin, 'LinkedIn', LinkedinIcon],
  [profile.github, 'GitHub', GithubIcon],
  [whatsappLink(), 'WhatsApp', WhatsappIcon],
]

export default function FloatingSocials() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center">
      <AnimatePresence>
        {show && (
          <motion.ul
            aria-label="Social links"
            className="pointer-events-auto flex items-center gap-2 rounded-full border border-gold/40 bg-cream/85 p-1.5 shadow-soft backdrop-blur-md"
            initial="hidden"
            animate="show"
            exit="hidden"
            variants={{
              hidden: { opacity: 0, y: 24 },
              show: { opacity: 1, y: 0, transition: { duration: 0.35, staggerChildren: 0.06 } },
            }}
          >
            {links.map(([href, label, Icon]) => (
              <motion.li key={label} variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${label} (opens in a new tab)`}
                  title={label}
                  className="grid h-11 w-11 place-items-center rounded-full bg-wine text-paper transition duration-300 hover:-translate-y-0.5 hover:bg-night"
                >
                  <Icon />
                </a>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}