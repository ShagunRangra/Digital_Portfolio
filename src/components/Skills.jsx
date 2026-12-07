import { ClipboardList, Laptop, Megaphone, Sparkle, Users } from 'lucide-react'
import { skills, strengths } from '../data/content'
import Reveal from './Reveal'

const icons = { users: Users, megaphone: Megaphone, clipboard: ClipboardList, laptop: Laptop }
const spans = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-7', 'lg:col-span-5']
const INTEREST = ' (Area of Interest)'

export default function Skills() {
  return (
    <section id="expertise" className="section">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="h2">Skills & Expertise</h2>
          <p className="flex items-center gap-2 text-sm text-charcoal/70">
            <span aria-hidden="true" className="h-5 w-8 rounded-full border border-dashed border-burgundy" />
            Dashed outline: area of interest I'm developing
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {skills.map((cat, i) => {
            const Icon = icons[cat.icon]
            return (
              <Reveal key={cat.title} delay={(i % 2) * 0.08} className={spans[i]}>
                <article className="group h-full rounded-3xl border border-burgundy/10 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-soft sm:p-8">
                  <div className="flex items-center gap-4">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-blush text-burgundy transition group-hover:bg-burgundy group-hover:text-cream">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <h3 className="text-xl text-charcoal sm:text-2xl">{cat.title}</h3>
                  </div>
                  <ul className="mt-6 flex flex-wrap gap-2.5">
                    {cat.items.map((s) => {
                      const interest = s.endsWith(INTEREST)
                      return (
                        <li
                          key={s}
                          className={`rounded-full px-4 py-2 text-sm transition hover:bg-rose/30 ${interest ? 'border border-dashed border-burgundy/60 text-burgundy' : 'bg-blush/70'}`}
                        >
                          {interest ? s.replace(INTEREST, '') : s}
                          {interest && <span className="sr-only">{INTEREST}</span>}
                        </li>
                      )
                    })}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="mt-5 rounded-3xl bg-beige p-6 sm:p-8">
          <h3 className="text-xl sm:text-2xl">Personal Strengths</h3>
          <ul className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
            {strengths.map((s) => (
              <li key={s} className="flex items-center gap-2.5">
                <Sparkle size={14} className="shrink-0 text-burgundy" aria-hidden="true" />
                {s}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
