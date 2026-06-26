import { ArrowUpRight, MessageCircle, Users } from 'lucide-react'
import { BentoCard } from './bento-card'

export function DiscordCard() {
  return (
    <a
      href="https://discord.com/"
      target="_blank"
      rel="noopener noreferrer"
      className="block md:col-span-2"
    >
      <BentoCard
        glare
        className="min-h-[180px] justify-between bg-neon/[0.06] hover:bg-neon/[0.1]"
      >
        <div className="flex items-start justify-between">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-neon/30 bg-neon/10 text-neon transition-transform duration-500 group-hover:-rotate-6">
            <MessageCircle className="h-5.5 w-5.5" />
          </div>
          <div className="flex items-center gap-1.5 rounded-full border border-border bg-background/40 px-2.5 py-1 text-xs text-muted-foreground">
            <Users className="h-3.5 w-3.5" />
            3.2k members
          </div>
        </div>

        <div className="mt-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">
              Join the Community
            </h2>
            <p className="mt-1.5 max-w-sm text-pretty text-sm leading-relaxed text-muted-foreground">
              Hop into the Zaluu Discord — pair-program, get unstuck, share
              wins, and build alongside thousands of developers.
            </p>
          </div>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-neon text-primary-foreground transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_24px_-2px_var(--neon)]">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </div>
      </BentoCard>
    </a>
  )
}
