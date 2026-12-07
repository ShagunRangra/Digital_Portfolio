import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus } from 'lucide-react'
import { projects } from '../data/content'
import Art from './Art'
import Reveal from './Reveal'

const tones = ['bg-blush', 'bg-beige', 'bg-[#EBCFD5]', 'bg-[#F3EBDD]']

function ProjectCard({ project, index }) {
  const [open, setOpen] = useState(false)
  const id = `project-${index}`

  return (
    <article className="group overflow-hidden rounded-[2rem] border border-burgundy/10 bg-cream transition-shadow duration-300 hover:shadow-soft">
      <div className={`${tones[index]} flex justify-center py-4`}>
        <Art name={project.art} className="h-44 w-auto max-w-full transition-transform duration-500 group-hover:scale-110" />
      </div>
      <div className="p-6 sm:p-8">
        <p className="text-sm font-semibold text-burgundy">{project.period}</p>
        <h3 className="mt-2 text-2xl leading-snug">{project.title}</h3>
        <p className="mt-1 text-sm text-charcoal/65">{project.meta}</p>
        <p className="mt-4 leading-relaxed text-charcoal/80">{project.summary}</p>

        <AnimatePresence initial={false}>
          {open && (
            <motion.ul
              id={id}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              {project.points.map((p) => (
                <li key={p} className="flex gap-3 pt-3 leading-relaxed text-charcoal/80">
                  <span aria-hidden="true" className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-rose" />
                  {p}
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={open ? id : undefined}
          className="btn-outline mt-6 !px-5 !py-2.5"
        >
          {open ? 'Show less' : 'View details'}
          {open ? <Minus size={15} aria-hidden="true" /> : <Plus size={15} aria-hidden="true" />}
        </button>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section bg-white">
      <div className="wrap">
        <h2 className="h2">Projects & Initiatives</h2>
        <div className="mt-12 grid items-start gap-7 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.1} className={i % 2 ? 'md:mt-14' : ''}>
              <ProjectCard project={p} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
