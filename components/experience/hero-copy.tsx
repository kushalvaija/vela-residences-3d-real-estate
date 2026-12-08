'use client'

import { Move3d } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PROJECT } from '@/lib/project-data'
import { useExperience } from './experience-context'

export function HeroCopy() {
  const { selected } = useExperience()

  return (
    <div
      className={cn(
        'pointer-events-none absolute bottom-24 left-4 z-20 max-w-xl transition-all duration-700 md:bottom-28 md:left-8',
        selected ? 'translate-y-4 opacity-0' : 'translate-y-0 opacity-100',
      )}
    >
      <p className="mb-4 text-xs font-medium tracking-[0.28em] text-foreground/80 uppercase">
        {PROJECT.location} · Completion {PROJECT.completion}
      </p>
      <h1 className="font-serif text-6xl leading-[0.9] text-balance text-foreground md:text-8xl">
        Vela <span className="italic text-primary">Residences</span>
      </h1>
      <p className="mt-5 max-w-md text-base leading-relaxed text-pretty text-foreground/85 md:text-lg">{PROJECT.tagline}</p>
      <p className="mt-6 hidden items-center gap-2 text-sm text-muted-foreground md:flex">
        <Move3d className="size-4" aria-hidden="true" />
        Drag to orbit · Scroll to zoom · Hover a floor and click to select it
      </p>
    </div>
  )
}
