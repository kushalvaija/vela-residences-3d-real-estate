'use client'

import { Moon, Sun, Sunset } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useExperience, type LightingMode } from './experience-context'

const MODES: Array<{ id: LightingMode; label: string; icon: typeof Sun }> = [
  { id: 'day', label: 'Day', icon: Sun },
  { id: 'sunset', label: 'Sunset', icon: Sunset },
  { id: 'night', label: 'Night', icon: Moon },
]

export function LightingSwitch({ className }: { className?: string }) {
  const { lighting, setLighting } = useExperience()

  return (
    <div role="radiogroup" aria-label="Scene lighting" className={cn('glass-panel flex items-center gap-1 rounded-full border p-1', className)}>
      {MODES.map(({ id, label, icon: Icon }) => {
        const active = lighting === id
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setLighting(id)}
            className={cn(
              'flex h-9 items-center gap-2 rounded-full px-3 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
              active ? 'bg-foreground text-background' : 'text-foreground/75 hover:text-foreground',
            )}
          >
            <Icon className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">{label}</span>
            <span className="sr-only sm:hidden">{label}</span>
          </button>
        )
      })}
    </div>
  )
}
