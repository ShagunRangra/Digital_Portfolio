import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { navLinks, profile } from '../data/content'
import useActiveSection from '../hooks/useActiveSection'
import useTheme from '../hooks/useTheme'

const ids = navLinks.map(([id]) => id)

export default function Navbar() {
  const active = useActiveSection(ids)
  const [theme, toggleTheme] = useTheme()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open ? 'border-burgundy/10 bg-cream/85 backdrop-blur-md' : 'border-transparent'
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#home" onClick={() => setOpen(false)} className="font-serif text-xl italic text-burgundy">
          {profile.name}
        </a>

        <ul className="hidden items-center gap-5 xl:flex">
          {navLinks.map(([id, label]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? 'location' : undefined}
                className={`relative py-2 text-sm transition-colors hover:text-burgundy ${active === id ? 'font-semibold text-burgundy' : 'text-charcoal/75'}`}
              >
                {label}
                {active === id && <motion.span layoutId="nav-line" className="absolute inset-x-0 -bottom-0.5 h-px bg-gold" />}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
        <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="grid h-11 w-11 place-items-center rounded-full text-burgundy transition hover:bg-blush"
            >
              {theme === 'dark' ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
            </button>
          <a href="#contact" onClick={() => setOpen(false)} className="btn-primary hidden !py-2.5 sm:inline-flex">
            Let's Connect
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full text-burgundy xl:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-burgundy/10 bg-cream px-5 py-3 xl:hidden"
          >
            {navLinks.map(([id, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className={`block py-3 font-serif text-xl ${active === id ? 'text-burgundy underline decoration-gold underline-offset-8' : 'text-charcoal'}`}
                >
                  {label}
                </a>
              </li>
            ))}
            <li className="py-3 sm:hidden">
              <a href="#contact" onClick={() => setOpen(false)} className="btn-primary w-full">Let's Connect</a>
            </li>
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}
