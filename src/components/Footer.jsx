import { navLinks, profile, whatsappLink } from '../data/content'
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './Icons'

const socials = [
  [profile.linkedin, 'LinkedIn', LinkedinIcon],
  [profile.github, 'GitHub', GithubIcon],
  [whatsappLink(), 'WhatsApp', WhatsappIcon],
]

export default function Footer() {
  return (
    <footer className="bg-charcoal pb-24 pt-16 text-cream sm:pb-12">
      <div className="wrap text-center">
        <p className="font-serif text-4xl italic">{profile.name}</p>
        <p className="mt-3 text-cream/75">Connecting People, Inspiring Ideas, Creating Impact.</p>

        <nav aria-label="Footer" className="mt-8">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm">
            {navLinks.map(([id, label]) => (
              <li key={id}><a href={`#${id}`} className="text-cream/80 hover:text-gold">{label}</a></li>
            ))}
          </ul>
        </nav>

        <div className="mt-8 flex justify-center gap-3">
          {socials.map(([href, label, Icon]) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={`${label} (opens in a new tab)`} className="grid h-11 w-11 place-items-center rounded-full border border-cream/25 transition hover:border-gold hover:text-gold">
              <Icon />
            </a>
          ))}
        </div>

        <p className="mt-10 border-t border-cream/15 pt-6 text-sm text-cream/60">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </footer>
  )
}
