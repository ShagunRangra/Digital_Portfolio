import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus } from 'lucide-react'
import { projects } from '../data/content'
import kudie from '../assets/kudie.jpg'
import Art from './Art'
import Reveal from './Reveal'

const images = { kudie }
const tones = ['bg-[#F1EDE3]', 'bg-blush', 'bg-beige', 'bg-[#EBCFD5] dark:bg-[#3A1C2A]', 'bg-[#F3EBDD] dark:bg-[#2F1823]']

function ProjectCard({ project, index }) {
  const [open, setOpen] = useState(false)
  const id = `project-${index}`

  return (
    <article className={`group overflow-hidden rounded-[2rem] border border-burgundy/10 bg-cream transition-shadow duration-300 hover:shadow-soft ${project.featured ? 'md:grid md:grid-cols-2 md:items-center' : ''}`}>
    <div className={`${tones[index]} flex justify-center py-4 ${project.featured ? 'md:h-full md:items-center' : ''}`}>
      {project.image ? (
        <img src={images[project.image]} width="700" height="700" loading="lazy" alt="Kudie logo: an embroidered jutti with flowers inside a gold floral ring" className="h-64 w-64 max-w-full object-contain sm:h-80 sm:w-80" />
      ) : (
        <Art name={project.art} className="h-44 w-auto max-w-full transition-transform duration-500 group-hover:scale-110" />
      )}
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
        {project.points.length > 0 && (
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
        )}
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
            <Reveal key={p.title} delay={(i % 2) * 0.1} className={p.featured ? 'md:col-span-2' : i % 2 === 0 ? 'md:mt-14' : ''}>
              <ProjectCard project={p} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
