import { education } from '../data/content'
import Reveal from './Reveal'
import Timeline from './Timeline'

export default function Education() {
  return (
    <section id="education" className="section bg-blush">
      <div className="wrap grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="h2">Education</h2>
          <p className="mt-4 max-w-sm leading-relaxed text-charcoal/75">
            From Forensic Science to an MBA in HR and Marketing.
          </p>
        </div>

        <Timeline>
          <ol className="space-y-6">
            {education.map((e, i) => (
              <li key={e.degree} className="relative pl-10">
                <span aria-hidden="true" className={`absolute left-0 top-8 h-[15px] w-[15px] rounded-full border-2 border-burgundy ${i === 0 ? 'bg-burgundy' : 'bg-blush'}`} />
                <Reveal>
                  <article className="rounded-2xl border border-white bg-cream p-6 shadow-soft transition hover:border-gold sm:p-7">
                    <p className="text-sm font-semibold text-burgundy">{e.period}</p>
                    <h3 className="mt-2 text-xl text-charcoal sm:text-2xl">{e.degree}</h3>
                    <p className="mt-1 text-charcoal/70">{e.school}</p>
                    <p className="mt-4 inline-block rounded-full bg-blush px-4 py-1.5 text-sm font-semibold text-burgundy">{e.result}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </Timeline>
      </div>
    </section>
  )
}
