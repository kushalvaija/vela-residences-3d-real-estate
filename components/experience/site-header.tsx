'use client'

import { Button } from '@/components/ui/button'
import { PROJECT } from '@/lib/project-data'
import { useExperience } from './experience-context'

export function SiteHeader() {
  const { openBooking } = useExperience()

  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-30">
      <div className="flex items-center justify-between gap-4 px-4 py-4 md:px-8 md:py-6">
        <a href="#top" className="pointer-events-auto flex items-center gap-3" aria-label={`${PROJECT.fullName} home`}>
          <span className="flex size-9 items-center justify-center rounded-full border border-foreground/30 font-serif text-lg italic text-foreground">
            V
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-sm font-semibold tracking-[0.32em] text-foreground">VELA</span>
            <span className="mt-1 text-[10px] tracking-[0.24em] text-muted-foreground">RESIDENCES</span>
          </span>
        </a>

        <nav aria-label="Primary" className="pointer-events-auto flex items-center gap-1 md:gap-2">
          <a
            href="#about"
            className="hidden rounded-full px-4 py-2 text-sm text-foreground/85 transition-colors hover:bg-foreground/10 hover:text-foreground sm:inline-flex"
          >
            About
          </a>
          <a
            href="#contact"
            className="hidden rounded-full px-4 py-2 text-sm text-foreground/85 transition-colors hover:bg-foreground/10 hover:text-foreground sm:inline-flex"
          >
            Contact
          </a>
          <Button onClick={() => openBooking()} className="h-10 rounded-full px-5 text-sm font-semibold">
            Book a viewing
          </Button>
        </nav>
      </div>
    </header>
  )
}
