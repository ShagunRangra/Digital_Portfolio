import { experience } from '../data/content'
import Reveal from './Reveal'
import Timeline from './Timeline'

export default function Experience() {
  return (
    <section id="experience" className="section bg-burgundy text-cream">
      <div className="wrap">
        <h2 className="h2 !text-cream">Professional Experience</h2>

        <Timeline className="mt-12" track="bg-cream/20">
          <ol className="space-y-8">
            {experience.map((x) => (
              <li key={x.org} className="relative pl-8 sm:pl-12">
                <span aria-hidden="true" className="absolute left-0 top-9 h-[15px] w-[15px] rounded-full border-2 border-gold bg-burgundy" />
                <Reveal>
                  <article className="grid overflow-hidden rounded-3xl bg-cream text-charcoal lg:grid-cols-[1.6fr_.7fr]">
                    <div className="p-6 sm:p-9">
                      <p className="text-sm font-semibold text-burgundy">{x.period}</p>
                      <h3 className="mt-2 text-2xl text-burgundy sm:text-[1.75rem]">{x.org}</h3>
                      <p className="mt-1 font-semibold">{x.role}</p>
                      <ul className="mt-5 space-y-2.5">
                        {x.points.map((p) => (
                          <li key={p} className="flex gap-3 leading-relaxed text-charcoal/80">
                            <span aria-hidden="true" className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-rose" />
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <dl className="grid grid-cols-2 bg-blush lg:grid-cols-1">
                      {x.metrics.map(([num, label]) => (
                        <div key={label} className="flex flex-col-reverse justify-center p-6 text-center">
                          <dt className="mt-1 text-sm text-charcoal/75">{label}</dt>
                          <dd className="font-serif text-5xl text-burgundy sm:text-6xl">{num}</dd>
                        </div>
                      ))}
                    </dl>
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
