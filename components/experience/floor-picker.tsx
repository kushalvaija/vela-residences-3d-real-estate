'use client'

import { useMemo, useState } from 'react'
import { cn } from '@/lib/utils'
import { TOWERS, availableCount, isPenthouseLevel, type TowerId } from '@/lib/project-data'
import { useExperience } from './experience-context'

export function FloorPicker({ className }: { className?: string }) {
  const { selected, selectFloor, hovered, setHovered } = useExperience()
  const [towerId, setTowerId] = useState<TowerId>(selected?.tower ?? 'north')
  const activeTower = selected?.tower ?? towerId
  const tower = TOWERS.find((t) => t.id === activeTower) ?? TOWERS[0]

  const levels = useMemo(
    () =>
      Array.from({ length: tower.levels }, (_, i) => tower.levels - i).map((level) => ({
        level,
        available: availableCount(tower.id, level),
        penthouse: isPenthouseLevel(tower, level),
      })),
    [tower],
  )

  return (
    <aside aria-label="Floor picker" className={cn('glass-panel flex w-64 flex-col overflow-hidden rounded-2xl border', className)}>
      <div className="border-b p-3">
        <p className="mb-2 px-1 text-[11px] font-medium tracking-[0.22em] text-muted-foreground uppercase">Choose a level</p>
        <div role="tablist" aria-label="Tower" className="grid grid-cols-2 gap-1 rounded-full bg-foreground/5 p-1">
          {TOWERS.map((t) => (
            <button
              key={t.id}
              role="tab"
              type="button"
              aria-selected={activeTower === t.id}
              onClick={() => {
                setTowerId(t.id)
                if (selected && selected.tower !== t.id) selectFloor(null)
              }}
              className={cn(
                'rounded-full px-3 py-1.5 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                activeTower === t.id ? 'bg-foreground text-background' : 'text-foreground/75 hover:text-foreground',
              )}
            >
              {t.name.replace(' Tower', '')}
            </button>
          ))}
        </div>
      </div>

      <ul className="scrollbar-thin flex max-h-[52vh] flex-col overflow-y-auto p-2" onMouseLeave={() => setHovered(null)}>
        {levels.map(({ level, available, penthouse }) => {
          const isSelected = selected?.tower === tower.id && selected.level === level
          const isHovered = hovered?.tower === tower.id && hovered.level === level
          return (
            <li key={level}>
              <button
                type="button"
                aria-pressed={isSelected}
                onMouseEnter={() => setHovered({ tower: tower.id, level })}
                onFocus={() => setHovered({ tower: tower.id, level })}
                onBlur={() => setHovered(null)}
                onClick={() => selectFloor(isSelected ? null : { tower: tower.id, level })}
                className={cn(
                  'group flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                  isSelected ? 'bg-primary text-primary-foreground' : isHovered ? 'bg-foreground/10' : 'hover:bg-foreground/10',
                )}
              >
                <span className="flex items-baseline gap-2">
                  <span className="font-serif text-lg leading-none tabular-nums">{String(level).padStart(2, '0')}</span>
                  {penthouse && (
                    <span className={cn('text-[10px] tracking-[0.18em] uppercase', isSelected ? 'text-primary-foreground/80' : 'text-primary')}>
                      Penthouse
                    </span>
                  )}
                </span>
                <span className={cn('flex items-center gap-1.5 text-xs', isSelected ? 'text-primary-foreground/80' : 'text-muted-foreground')}>
                  <span
                    aria-hidden="true"
                    className={cn('size-1.5 rounded-full', available > 0 ? (isSelected ? 'bg-primary-foreground' : 'bg-success') : 'bg-muted-foreground/50')}
                  />
                  {available > 0 ? `${available} available` : 'Sold out'}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </aside>
  )
}
