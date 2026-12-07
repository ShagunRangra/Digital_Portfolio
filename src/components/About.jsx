import { about } from '../data/content'
import Reveal from './Reveal'

const tones = [
  'bg-blush rounded-t-[10rem] rounded-b-3xl',
  'bg-burgundy text-cream rounded-t-[10rem] rounded-b-3xl lg:-translate-y-6',
  'bg-beige rounded-t-[10rem] rounded-b-3xl',
]

export default function About() {
  return (
    <section id="about" className="section bg-white">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <h2 className="h2">A Little About Me</h2>
            <blockquote className="mt-8 border-l-2 border-gold pl-5 font-serif text-2xl italic leading-relaxed text-charcoal">
              “{about.philosophy}”
            </blockquote>
          </Reveal>
          <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-charcoal/80">
            {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </Reveal>
        </div>

        <h3 className="mt-20 text-center text-2xl text-burgundy">Where my interests lie</h3>
        <div className="mx-auto mt-12 grid max-w-md gap-6 lg:max-w-none lg:grid-cols-3">
          {about.interests.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.1} className="h-full">
              <article className={`h-full px-8 pb-10 pt-16 text-center ${tones[i]}`}>
                <h4 className="font-serif text-2xl">{group.title}</h4>
                <span aria-hidden="true" className="mx-auto my-5 block h-px w-12 bg-gold" />
                <ul className="space-y-2.5">
                  {group.items.map((x) => <li key={x}>{x}</li>)}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
