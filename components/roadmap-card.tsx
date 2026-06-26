'use client'

import { CheckCircle2, ChevronRight, Circle, Rocket } from 'lucide-react'
import { BentoCard } from './bento-card'
import { tracks } from '@/lib/roadmap-data'
import type { Topic } from '@/lib/roadmap-data'
import { cn } from '@/lib/utils'

interface RoadmapCardProps {
  onSelectTopic: (trackId: string, topic: Topic) => void
}

export function RoadmapCard({ onSelectTopic }: RoadmapCardProps) {
  return (
    <BentoCard className="md:col-span-2">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-secondary/40 text-neon">
          <Rocket className="h-4.5 w-4.5" />
        </div>
        <div>
          <h2 className="font-semibold leading-none">Roadmap Tracker</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Tap any topic to open its lesson
          </p>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {tracks.map((track) => {
          const completed = track.topics.filter((t) => t.done).length
          const pct = Math.round((completed / track.topics.length) * 100)
          return (
            <div key={track.id} className="flex flex-col">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-medium">{track.name}</span>
                <span className="text-xs tabular-nums text-muted-foreground">
                  {pct}%
                </span>
              </div>
              <div className="mb-3 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-neon to-neon-green transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <ul className="flex flex-col gap-1">
                {track.topics.map((topic) => (
                  <li key={topic.id}>
                    <button
                      type="button"
                      onClick={() => onSelectTopic(track.id, topic)}
                      className="group/step flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-left transition-all hover:bg-secondary/60 hover:pl-3"
                    >
                      {topic.done ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-neon-green" />
                      ) : (
                        <Circle className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover/step:text-neon" />
                      )}
                      <span
                        className={cn(
                          'text-sm transition-colors',
                          topic.done
                            ? 'text-foreground/70'
                            : 'text-foreground/90',
                        )}
                      >
                        {topic.label}
                      </span>
                      <ChevronRight className="ml-auto h-4 w-4 shrink-0 text-muted-foreground opacity-0 transition-all duration-300 group-hover/step:translate-x-0.5 group-hover/step:text-neon group-hover/step:opacity-100" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </BentoCard>
  )
}
