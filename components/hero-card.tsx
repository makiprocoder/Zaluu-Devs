import { Code2, Sparkles } from 'lucide-react'
import { BentoCard } from './bento-card'

export function HeroCard() {
  return (
    <BentoCard
      glare
      className="md:col-span-2 md:row-span-2 justify-between min-h-[280px]"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5 rounded-full border border-border bg-secondary/40 px-3 py-1.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping-ring absolute inline-flex h-full w-full rounded-full bg-neon-green" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-neon-green" />
          </span>
          <span className="text-xs font-medium tracking-wide text-foreground/90">
            Live Now
          </span>
          <span className="text-xs text-muted-foreground">· 1,204 online</span>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-secondary/40 text-neon transition-transform duration-500 group-hover:rotate-12">
          <Code2 className="h-5 w-5" />
        </div>
      </div>

      <div className="mt-8">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-neon/10 px-3 py-1 text-xs font-medium text-neon">
          <Sparkles className="h-3.5 w-3.5" />
          Your coding journey starts here
        </div>
        <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          Zaluu{' '}
          <span className="bg-gradient-to-r from-neon to-neon-green bg-clip-text text-transparent">
            Developers
          </span>{' '}
          Hub
        </h1>
        <p className="mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground">
          The all-in-one launchpad for the next generation of builders.
          Roadmaps, cheat sheets, hand-picked platforms, and a community that
          actually ships.
        </p>
      </div>
    </BentoCard>
  )
}
