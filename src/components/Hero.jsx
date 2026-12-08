import { motion } from 'framer-motion'
import { ArrowDown, Download, MapPin } from 'lucide-react'
import portrait from '../assets/shagun.webp'
import { hero, profile, whatsappLink } from '../data/content'
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './Icons'

const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

const labelSpots = ['left-0 top-[24%] sm:-left-4', 'right-0 top-[44%] sm:-right-4', 'left-2 bottom-[10%] sm:-left-2']

const socials = [
  [profile.linkedin, 'LinkedIn', LinkedinIcon],
  [profile.github, 'GitHub', GithubIcon],
  [whatsappLink(), 'WhatsApp', WhatsappIcon],
]

export default function Hero({ ready }) {
  return (
    <section id="home" className="relative overflow-hidden pb-16 pt-28 lg:flex lg:min-h-screen lg:items-center lg:pb-12">
      <div aria-hidden="true" className="absolute -right-40 -top-40 h-[38rem] w-[38rem] rounded-full bg-blush blur-2xl" />

      <div className="wrap relative grid items-center gap-14 lg:grid-cols-[1.15fr_.85fr]">
        <motion.div initial="hidden" animate={ready ? 'show' : 'hidden'} transition={{ staggerChildren: 0.1 }}>
          <motion.h1 variants={item} className="text-[2.75rem] font-medium leading-[1.05] text-burgundy sm:text-6xl xl:text-7xl">
            Hello, I'm <span className="block">Shagun Rangra.</span>
          </motion.h1>
          <motion.p variants={item} className="mt-5 max-w-xl font-serif text-2xl italic leading-snug text-charcoal sm:text-[1.75rem]">
            {hero.headline}
          </motion.p>
          <motion.p variants={item} className="mt-6 flex items-center gap-3 font-semibold text-burgundy">
            <span aria-hidden="true" className="h-px w-10 shrink-0 bg-gold" />
            {hero.subtitle}
          </motion.p>
          <motion.p variants={item} className="mt-4 max-w-xl leading-relaxed text-charcoal/80">
            {hero.intro}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#about" className="btn-primary">
              Explore My Journey <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a href={profile.resume} download className="btn-outline">
              Download Resume <Download size={16} aria-hidden="true" />
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            {socials.map(([href, label, Icon]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${label} (opens in a new tab)`}
                className="grid h-11 w-11 place-items-center rounded-full border border-burgundy/20 bg-white text-burgundy transition hover:-translate-y-1 hover:bg-wine hover:text-paper"
              >
                <Icon />
              </a>
            ))}
            <span className="ml-2 inline-flex items-center gap-1.5 text-sm text-charcoal/70">
              <MapPin size={15} aria-hidden="true" /> {profile.location}
            </span>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-[420px]"
          initial={{ opacity: 0, y: 40 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div aria-hidden="true" className="absolute -inset-3 translate-x-3 -translate-y-1 rounded-b-[2rem] rounded-t-[210px] border border-gold/70 sm:-inset-4 sm:translate-x-5" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-b-[2rem] rounded-t-[210px] bg-gradient-to-b from-rose to-[#E4BAC3] shadow-soft dark:from-[#8A3F5C] dark:to-[#5A2338]">
            <div aria-hidden="true" className="absolute left-1/2 top-[8%] aspect-square w-[78%] -translate-x-1/2 rounded-full border border-paper/40" />
            <img
              src={portrait}
              width="900"
              height="1092"
              alt="Portrait of Shagun Rangra in a black blazer and white shirt"
              className="absolute bottom-0 left-0 w-full"
              fetchPriority="high"
            />
          </div>

          {hero.labels.map((label, i) => (
            <motion.span
              key={label}
              className={`absolute ${labelSpots[i]} rounded-full border border-gold/40 bg-cream/95 px-4 py-2 font-serif text-sm italic text-burgundy shadow-soft sm:text-base`}
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 5, delay: i * 1.3, repeat: Infinity, ease: 'easeInOut' }}
            >
              {label}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
