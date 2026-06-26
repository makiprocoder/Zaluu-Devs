'use client'

import { useState } from 'react'
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Circle,
  Sparkles,
} from 'lucide-react'
import type { Topic } from '@/lib/roadmap-data'
import { cn } from '@/lib/utils'

interface LessonViewProps {
  topic: Topic
  trackName: string
  onBack: () => void
}

export function LessonView({ topic, trackName, onBack }: LessonViewProps) {
  const detail = topic.detail
  const [checkpoints, setCheckpoints] = useState(detail?.checkpoints ?? [])

  function toggle(index: number) {
    setCheckpoints((prev) =>
      prev.map((c, i) => (i === index ? { ...c, done: !c.done } : c)),
    )
  }

  const completed = checkpoints.filter((c) => c.done).length
  const pct = checkpoints.length
    ? Math.round((completed / checkpoints.length) * 100)
    : 0

  return (
    <div className="duration-500 animate-in fade-in slide-in-from-bottom-4">
      <button
        type="button"
        onClick={onBack}
        className="group mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-4 py-2 text-sm text-muted-foreground transition-all hover:border-neon/50 hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5 group-hover:text-neon" />
        Back to Hub
      </button>

      <div className="overflow-hidden rounded-3xl border border-border glass p-6 sm:p-8">
        <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-neon/10 px-3 py-1 text-xs font-medium text-neon">
          <Sparkles className="h-3.5 w-3.5" />
          {trackName}
        </div>
        <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          {topic.label}
        </h1>

        {detail ? (
          <>
            <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
              {detail.intro}
            </p>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {/* Study checkpoints */}
              <section>
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="text-sm font-semibold uppercase tracking-wide text-foreground/80">
                    Study Checkpoints
                  </h2>
                  <span className="text-xs tabular-nums text-muted-foreground">
                    {completed}/{checkpoints.length}
                  </span>
                </div>
                <div className="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-neon to-neon-green transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <ul className="flex flex-col gap-1.5">
                  {checkpoints.map((c, i) => (
                    <li key={c.label}>
                      <button
                        type="button"
                        onClick={() => toggle(i)}
                        className="group/cp flex w-full items-center gap-3 rounded-xl border border-border bg-secondary/30 px-3.5 py-3 text-left transition-all hover:border-neon/40 hover:bg-secondary/60"
                      >
                        {c.done ? (
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-neon-green" />
                        ) : (
                          <Circle className="h-5 w-5 shrink-0 text-muted-foreground transition-colors group-hover/cp:text-neon" />
                        )}
                        <span
                          className={cn(
                            'text-sm transition-colors',
                            c.done
                              ? 'text-muted-foreground line-through'
                              : 'text-foreground/90',
                          )}
                        >
                          {c.label}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>

              {/* External links */}
              <section>
                <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-foreground/80">
                  Hand-Picked Resources
                </h2>
                <div className="flex flex-col gap-2">
                  {detail.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link flex items-center gap-3 rounded-xl border border-border bg-secondary/30 px-3.5 py-3 transition-all hover:border-neon-green/40 hover:bg-secondary/60"
                    >
                      <span className="flex flex-col">
                        <span className="text-sm font-medium leading-none">
                          {link.label}
                        </span>
                        <span className="mt-1 text-xs text-muted-foreground">
                          {link.desc}
                        </span>
                      </span>
                      <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-muted-foreground transition-all duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:text-neon-green" />
                    </a>
                  ))}
                </div>
              </section>
            </div>
          </>
        ) : (
          <p className="mt-4 text-muted-foreground">
            Detailed lessons for this topic are coming soon.
          </p>
        )}
      </div>
    </div>
  )
}
