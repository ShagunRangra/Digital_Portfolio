import { beyond } from '../data/content'
import Art from './Art'
import Reveal from './Reveal'

export default function Interests() {
  return (
    <section id="interests" className="section">
      <div className="wrap max-w-5xl">
        <h2 className="h2 text-center">Beyond the Classroom</h2>
        <div className="mt-14 space-y-14 md:space-y-6">
          {beyond.map((b, i) => (
            <Reveal key={b.title}>
              <article className="grid items-center gap-6 md:grid-cols-2 md:gap-14">
                <div className={`relative mx-auto grid aspect-[4/3] w-full max-w-sm place-items-center rounded-[50%] bg-blush ${i % 2 ? 'md:order-2' : ''}`}>
                  <span aria-hidden="true" className="absolute inset-3 rotate-6 rounded-[50%] border border-gold/60" />
                  <Art name={b.art} className="relative w-3/4" />
                </div>
                <div className="text-center md:text-left">
                  <h3 className="text-3xl italic text-burgundy">{b.title}</h3>
                  <p className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-charcoal/80 md:mx-0">{b.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
