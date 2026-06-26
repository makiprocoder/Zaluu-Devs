'use client'

import { useRef, useState } from 'react'
import { Zap } from 'lucide-react'
import { HeroCard } from '@/components/hero-card'
import { RoadmapCard } from '@/components/roadmap-card'
import { CheatSheetsCard } from '@/components/cheat-sheets-card'
import { PlatformsCard } from '@/components/platforms-card'
import { DiscordCard } from '@/components/discord-card'
import { LessonView } from '@/components/lesson-view'
import { tracks } from '@/lib/roadmap-data'
import type { Topic } from '@/lib/roadmap-data'
import { cn } from '@/lib/utils'

interface ActiveLesson {
  trackId: string
  topic: Topic
}

export function HubApp() {
  const [active, setActive] = useState<ActiveLesson | null>(null)
  const [resourcesLit, setResourcesLit] = useState(false)

  const roadmapRef = useRef<HTMLDivElement>(null)
  const resourcesRef = useRef<HTMLDivElement>(null)

  function selectTopic(trackId: string, topic: Topic) {
    setActive({ trackId, topic })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function scrollToRoadmap() {
    roadmapRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  function focusResources() {
    resourcesRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    })
    setResourcesLit(true)
    window.setTimeout(() => setResourcesLit(false), 1600)
  }

  const activeTrackName = active
    ? (tracks.find((t) => t.id === active.trackId)?.name ?? '')
    : ''

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-16">
      <header className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-neon/15 text-neon">
            <Zap className="h-4 w-4" />
          </span>
          <span className="font-mono text-sm font-medium tracking-tight">
            zaluu.dev
          </span>
        </div>
        <nav className="flex items-center gap-1 text-sm text-muted-foreground">
          <button
            type="button"
            onClick={scrollToRoadmap}
            className="rounded-md px-3 py-1.5 transition-colors hover:text-foreground"
          >
            Roadmaps
          </button>
          <button
            type="button"
            onClick={focusResources}
            className="rounded-md px-3 py-1.5 transition-colors hover:text-foreground"
          >
            Resources
          </button>
        </nav>
      </header>

      {active ? (
        <LessonView
          topic={active.topic}
          trackName={activeTrackName}
          onBack={() => setActive(null)}
        />
      ) : (
        <section
          aria-label="Developer resources"
          className="grid auto-rows-min grid-cols-1 gap-4 duration-500 animate-in fade-in md:grid-cols-2"
        >
          <HeroCard />
          <div
            ref={resourcesRef}
            className={cn(
              'rounded-3xl transition-all duration-500',
              resourcesLit &&
                'ring-2 ring-neon/60 ring-offset-4 ring-offset-background',
            )}
          >
            <CheatSheetsCard />
          </div>
          <div
            className={cn(
              'rounded-3xl transition-all duration-500',
              resourcesLit &&
                'ring-2 ring-neon-green/60 ring-offset-4 ring-offset-background',
            )}
          >
            <PlatformsCard />
          </div>
          <div ref={roadmapRef} className="md:col-span-2 scroll-mt-24">
            <RoadmapCard onSelectTopic={selectTopic} />
          </div>
          <DiscordCard />
        </section>
      )}

      <footer className="mt-10 text-center text-xs text-muted-foreground">
        Built for builders · Zaluu Developers Hub
      </footer>
    </div>
  )
}
