import { useState } from 'react'
import { Award, BarChart3, Scale } from 'lucide-react'
import { certifications } from '../data/content'
import Reveal from './Reveal'

const filters = ['All', 'HR & Marketing', 'Digital Skills', 'Forensic & Legal']
const icons = { 'HR & Marketing': Award, 'Digital Skills': BarChart3, 'Forensic & Legal': Scale }

export default function Certifications() {
  const [filter, setFilter] = useState('All')
  const list = certifications.filter((c) => filter === 'All' || c.group === filter)

  return (
    <section id="certifications" className="section bg-beige/60">
      <div className="wrap">
        <h2 className="h2">Certifications & Professional Development</h2>
        <div role="group" aria-label="Filter certifications" className="mt-8 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${filter === f ? 'border-burgundy bg-burgundy text-cream' : 'border-burgundy/25 bg-cream text-burgundy hover:border-burgundy'}`}
            >
              {f}
            </button>
          ))}
        </div>

        <Reveal>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {list.map((c) => {
              const Icon = icons[c.group]
              const detail = [c.issuer && `Issued by ${c.issuer}`, c.date].filter(Boolean)
              return (
                <li key={c.title} className="flex items-start gap-4 rounded-2xl border border-gold/40 bg-cream p-5 transition hover:-translate-y-0.5 hover:border-gold hover:shadow-soft">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold text-burgundy">
                    <Icon size={19} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg leading-snug">{c.title}</h3>
                    {detail.length > 0 && (
                      <p className="mt-1.5 flex flex-wrap gap-x-4 text-sm text-charcoal/70">
                        {detail.map((d) => <span key={d}>{d}</span>)}
                      </p>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
