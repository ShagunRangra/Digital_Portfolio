import { useState } from 'react'

export default function useTheme() {
  const [theme, setTheme] = useState(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light'
  )

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.classList.toggle('dark', next === 'dark')
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', next === 'dark' ? '#1B0E15' : '#642D42')
    try { localStorage.setItem('theme', next) } catch { /* storage blocked */ }
    setTheme(next)
  }

  return [theme, toggle]
}