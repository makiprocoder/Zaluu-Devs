import { ArrowUpRight, Atom, BookOpen, Terminal, Wind } from 'lucide-react'
import { BentoCard } from './bento-card'

const sheets = [
  {
    name: 'MDN Docs',
    desc: 'Web reference',
    href: 'https://developer.mozilla.org/',
    Icon: BookOpen,
  },
  {
    name: 'Tailwind CSS',
    desc: 'Utility classes',
    href: 'https://tailwindcss.com/docs',
    Icon: Wind,
  },
  {
    name: 'React',
    desc: 'Hooks & API',
    href: 'https://react.dev/reference/react',
    Icon: Atom,
  },
]

export function CheatSheetsCard() {
  return (
    <BentoCard>
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-secondary/40 text-neon">
          <Terminal className="h-4.5 w-4.5" />
        </div>
        <div>
          <h2 className="font-semibold leading-none">Cheat Sheets</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Quick-access syntax docs
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {sheets.map(({ name, desc, href, Icon }) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link flex items-center gap-3 rounded-xl border border-border bg-secondary/30 px-3.5 py-3 transition-all duration-300 hover:border-neon/40 hover:bg-secondary/60"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-background/60 text-foreground/80 transition-colors group-hover/link:text-neon">
              <Icon className="h-4.5 w-4.5" />
            </span>
            <span className="flex flex-col">
              <span className="text-sm font-medium leading-none">{name}</span>
              <span className="mt-1 text-xs text-muted-foreground">{desc}</span>
            </span>
            <ArrowUpRight className="ml-auto h-4 w-4 text-muted-foreground transition-all duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:text-neon" />
          </a>
        ))}
      </div>
    </BentoCard>
  )
}
