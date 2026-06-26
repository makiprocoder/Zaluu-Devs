import { ExternalLink, GraduationCap } from 'lucide-react'
import { BentoCard } from './bento-card'

const platforms = [
  {
    name: 'freeCodeCamp',
    tag: 'Free · Certifications',
    href: 'https://www.freecodecamp.org/',
    initials: 'FCC',
  },
  {
    name: 'The Odin Project',
    tag: 'Open Source · Full-Stack',
    href: 'https://www.theodinproject.com/',
    initials: 'TOP',
  },
  {
    name: 'Harvard CS50',
    tag: 'University · CS Fundamentals',
    href: 'https://cs50.harvard.edu/',
    initials: 'CS50',
  },
]

export function PlatformsCard() {
  return (
    <BentoCard>
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-secondary/40 text-neon">
          <GraduationCap className="h-4.5 w-4.5" />
        </div>
        <div>
          <h2 className="font-semibold leading-none">Top Platforms</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Curated places to learn
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {platforms.map(({ name, tag, href, initials }) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link flex items-center gap-3 rounded-xl border border-border bg-secondary/30 px-3.5 py-3 transition-all duration-300 hover:border-neon-green/40 hover:bg-secondary/60"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-background/60 text-[10px] font-semibold tracking-tight text-foreground/80 transition-colors group-hover/link:text-neon-green">
              {initials}
            </span>
            <span className="flex flex-col">
              <span className="text-sm font-medium leading-none">{name}</span>
              <span className="mt-1 text-xs text-muted-foreground">{tag}</span>
            </span>
            <ExternalLink className="ml-auto h-4 w-4 text-muted-foreground transition-colors group-hover/link:text-neon-green" />
          </a>
        ))}
      </div>
    </BentoCard>
  )
}
