'use client'

import { useEffect } from 'react'
import { ArrowLeft, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getTower, levelLabel } from '@/lib/project-data'
import { useExperience } from './experience-context'
import { FloorView } from './floor-view'
import { ApartmentPlan } from './apartment-plan'

export function StagePanel() {
  const { stage, setStage, selected, apartment, selectFloor } = useExperience()
  const open = (stage === 'floor' || stage === 'apartment') && selected !== null

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setStage(stage === 'apartment' ? 'floor' : 'explore')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, stage, setStage])

  if (!open || !selected) return null
  const tower = getTower(selected.tower)
  const showingApartment = stage === 'apartment' && apartment

  return (
    <section
      aria-label={showingApartment ? 'Apartment floor plan' : 'Floor view'}
      className="glass-panel absolute inset-0 z-40 flex flex-col border-l animate-in fade-in slide-in-from-right-8 duration-500 md:inset-y-0 md:right-0 md:left-auto md:w-[min(880px,66vw)]"
    >
      <header className="flex items-center justify-between gap-4 border-b px-4 py-4 md:px-8">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon-lg"
            className="rounded-full"
            aria-label={showingApartment ? 'Back to floor view' : 'Back to building'}
            onClick={() => setStage(showingApartment ? 'floor' : 'explore')}
          >
            <ArrowLeft />
          </Button>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <li>
                <button type="button" onClick={() => setStage('explore')} className="hover:text-foreground">
                  {tower.name}
                </button>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                {showingApartment ? (
                  <button type="button" onClick={() => setStage('floor')} className="hover:text-foreground">
                    {levelLabel(selected.level)}
                  </button>
                ) : (
                  <span className="text-foreground" aria-current="page">
                    {levelLabel(selected.level)}
                  </span>
                )}
              </li>
              {showingApartment && (
                <>
                  <li aria-hidden="true">/</li>
                  <li className="text-foreground" aria-current="page">
                    {apartment.code}
                  </li>
                </>
              )}
            </ol>
          </nav>
        </div>
        <Button variant="ghost" size="icon-lg" className="rounded-full" aria-label="Close" onClick={() => selectFloor(null)}>
          <X />
        </Button>
      </header>

      <div className="scrollbar-thin flex-1 overflow-y-auto px-4 py-6 md:px-8">
        <h2 className="mb-6 font-serif text-4xl text-foreground md:text-5xl">
          {showingApartment ? 'Floor plan' : `${levelLabel(selected.level)}`}
          {!showingApartment && <span className="ml-3 text-base font-sans text-muted-foreground">Hover or tap a residence</span>}
        </h2>
        {showingApartment ? (
          <ApartmentPlan key={apartment.id} apartment={apartment} />
        ) : (
          <FloorView key={`${selected.tower}-${selected.level}`} tower={selected.tower} level={selected.level} />
        )}
      </div>
    </section>
  )
}
