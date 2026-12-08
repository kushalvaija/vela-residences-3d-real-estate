'use client'

import { ChevronDown, ChevronUp, LayoutGrid, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { availableCount, getApartments, getTower, isPenthouseLevel, levelLabel } from '@/lib/project-data'
import { useExperience } from './experience-context'

export function SelectedFloorBar() {
  const { selected, selectFloor, setStage, stage } = useExperience()
  if (!selected || stage !== 'explore') return null

  const tower = getTower(selected.tower)
  const total = getApartments(tower.id, selected.level).length
  const available = availableCount(tower.id, selected.level)
  const penthouse = isPenthouseLevel(tower, selected.level)

  const step = (dir: 1 | -1) => {
    const next = Math.min(tower.levels, Math.max(1, selected.level + dir))
    selectFloor({ tower: tower.id, level: next })
  }

  return (
    <div className="absolute inset-x-4 bottom-20 z-30 animate-in fade-in slide-in-from-bottom-4 duration-500 md:inset-x-auto md:bottom-8 md:left-1/2 md:-translate-x-1/2">
      <div className="glass-panel flex flex-col gap-4 rounded-2xl border p-4 md:flex-row md:items-center md:gap-6 md:p-3 md:pl-5">
        <div className="flex items-center justify-between gap-6">
          <div aria-live="polite">
            <p className="text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
              {tower.name}
              {penthouse ? ' · Penthouse' : ''}
            </p>
            <p className="font-serif text-3xl leading-tight text-foreground">{levelLabel(selected.level)}</p>
            <p className="text-xs text-muted-foreground">
              <span className="text-success">{available}</span> of {total} residences available
            </p>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon-lg" className="rounded-full" aria-label="Level up" onClick={() => step(1)} disabled={selected.level >= tower.levels}>
              <ChevronUp />
            </Button>
            <Button variant="ghost" size="icon-lg" className="rounded-full" aria-label="Level down" onClick={() => step(-1)} disabled={selected.level <= 1}>
              <ChevronDown />
            </Button>
            <Button variant="ghost" size="icon-lg" className="rounded-full md:hidden" aria-label="Clear selection" onClick={() => selectFloor(null)}>
              <X />
            </Button>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={() => setStage('floor')} className="h-11 flex-1 rounded-full px-6 text-sm font-semibold md:flex-none">
            <LayoutGrid data-icon="inline-start" />
            View floor plan
          </Button>
          <Button variant="ghost" size="icon-lg" className="hidden rounded-full md:inline-flex" aria-label="Clear selection" onClick={() => selectFloor(null)}>
            <X />
          </Button>
        </div>
      </div>
    </div>
  )
}
