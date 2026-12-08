'use client'

import { useMemo, useState } from 'react'
import { ArrowRight, Bath, BedDouble, Fence, Maximize2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import {
  AVAILABILITY_LABEL,
  formatPrice,
  getApartments,
  getTower,
  isPenthouseLevel,
  sqmToSqft,
  type Apartment,
  type TowerId,
} from '@/lib/project-data'
import { useExperience } from './experience-context'
import { AvailabilityBadge } from './availability-badge'

const FILL: Record<Apartment['availability'], string> = {
  available: 'fill-success/15 stroke-success/70',
  reserved: 'fill-primary/10 stroke-primary/60',
  sold: 'fill-foreground/5 stroke-foreground/25',
}

export function FloorView({ tower: towerId, level }: { tower: TowerId; level: number }) {
  const { openApartment } = useExperience()
  const apartments = useMemo(() => getApartments(towerId, level), [towerId, level])
  const [activeId, setActiveId] = useState<string>(apartments.find((a) => a.availability === 'available')?.id ?? apartments[0].id)
  const active = apartments.find((a) => a.id === activeId) ?? apartments[0]
  const penthouse = isPenthouseLevel(getTower(towerId), level)

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
      <figure className="relative">
        <svg viewBox="-34 -34 468 468" className="h-auto w-full" role="group" aria-label={`Floor plate for level ${level}`}>
          <defs>
            <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="8" className="stroke-foreground/15" strokeWidth="2" />
            </pattern>
          </defs>

          {penthouse ? (
            <>
              <rect x={170} y={0} width={60} height={400} className="fill-foreground/[0.03]" />
              <rect x={176} y={160} width={48} height={80} fill="url(#hatch)" className="stroke-foreground/30" />
              <text x={200} y={204} textAnchor="middle" className="fill-muted-foreground text-[9px] tracking-[0.2em] uppercase">
                Core
              </text>
            </>
          ) : (
            <>
              <rect x={0} y={170} width={400} height={60} className="fill-foreground/[0.03]" />
              <rect x={168} y={176} width={64} height={48} fill="url(#hatch)" className="stroke-foreground/30" />
              <text x={200} y={204} textAnchor="middle" className="fill-muted-foreground text-[9px] tracking-[0.2em] uppercase">
                Core
              </text>
            </>
          )}

          {apartments.map((apt) => {
            const isActive = apt.id === active.id
            const { x, y, w, h } = apt.shape
            return (
              <g
                key={apt.id}
                role="button"
                tabIndex={0}
                aria-label={`${apt.code}, ${apt.plan.name}, ${AVAILABILITY_LABEL[apt.availability]}`}
                aria-pressed={isActive}
                onMouseEnter={() => setActiveId(apt.id)}
                onFocus={() => setActiveId(apt.id)}
                onClick={() => (isActive ? openApartment(apt) : setActiveId(apt.id))}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    openApartment(apt)
                  }
                }}
                className="cursor-pointer outline-none"
              >
                <rect
                  x={apt.balcony.x}
                  y={apt.balcony.y}
                  width={apt.balcony.w}
                  height={apt.balcony.h}
                  className="fill-transparent stroke-foreground/30"
                  strokeDasharray="4 3"
                />
                <rect
                  x={x + 4}
                  y={y + 4}
                  width={w - 8}
                  height={h - 8}
                  rx={6}
                  strokeWidth={isActive ? 2.5 : 1.25}
                  className={cn('transition-all duration-300', isActive ? 'fill-primary/30 stroke-primary' : FILL[apt.availability])}
                />
                <text x={x + w / 2} y={y + h / 2 - 6} textAnchor="middle" className="fill-foreground font-serif text-[22px]">
                  {apt.code.split('-')[1]}
                </text>
                <text x={x + w / 2} y={y + h / 2 + 14} textAnchor="middle" className="fill-muted-foreground text-[10px]">
                  {apt.plan.name}
                </text>
                {apt.availability !== 'available' && (
                  <text x={x + w / 2} y={y + h / 2 + 30} textAnchor="middle" className="fill-muted-foreground text-[9px] tracking-[0.18em] uppercase">
                    {AVAILABILITY_LABEL[apt.availability]}
                  </text>
                )}
              </g>
            )
          })}

          <g transform="translate(410 -20)" aria-hidden="true">
            <circle r={12} className="fill-none stroke-foreground/30" />
            <path d="M0 -9 L4 4 L0 1 L-4 4 Z" className="fill-primary" />
            <text y={-16} textAnchor="middle" className="fill-muted-foreground text-[9px]">
              N
            </text>
          </g>
        </svg>
        <figcaption className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
          <Legend className="bg-success/40" label="Available" />
          <Legend className="bg-primary/40" label="Reserved" />
          <Legend className="bg-foreground/15" label="Sold" />
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-4 rounded-sm border border-dashed border-foreground/40" aria-hidden="true" />
            Balcony
          </span>
        </figcaption>
      </figure>

      <ApartmentCard apartment={active} onOpen={() => openApartment(active)} />
    </div>
  )
}

function Legend({ className, label }: { className: string; label: string }) {
  return (
    <span className="flex items-center gap-2">
      <span className={cn('size-2.5 rounded-full', className)} aria-hidden="true" />
      {label}
    </span>
  )
}

function ApartmentCard({ apartment, onOpen }: { apartment: Apartment; onOpen: () => void }) {
  const { plan } = apartment
  return (
    <article aria-live="polite" className="flex flex-col rounded-2xl border bg-card/60 p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">Residence {apartment.code}</p>
          <h3 className="mt-1 font-serif text-3xl leading-tight text-foreground">{plan.name}</h3>
        </div>
        <AvailabilityBadge availability={apartment.availability} />
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-3">
        <Stat icon={<Maximize2 className="size-4" />} label="Interior" value={`${plan.areaSqm} m²`} sub={`${sqmToSqft(plan.areaSqm)} sq ft`} />
        <Stat icon={<BedDouble className="size-4" />} label="Bedrooms" value={String(plan.bedrooms)} />
        <Stat icon={<Bath className="size-4" />} label="Bathrooms" value={String(plan.bathrooms)} />
        <Stat icon={<Fence className="size-4" />} label="Balconies" value={String(plan.balconies)} sub={`${plan.terraceSqm} m² outdoor`} />
      </dl>

      <div className="mt-5 border-t pt-4 text-sm">
        <p className="text-muted-foreground">
          {apartment.orientation} aspect · {apartment.view}
        </p>
        <p className="mt-2 text-foreground">
          {apartment.availability === 'sold' ? 'Sold' : `From ${formatPrice(apartment.price)}`}
        </p>
      </div>

      <Button onClick={onOpen} className="mt-5 h-11 rounded-full text-sm font-semibold">
        Open floor plan
        <ArrowRight data-icon="inline-end" />
      </Button>
    </article>
  )
}

function Stat({ icon, label, value, sub }: { icon: React.ReactNode; label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-xl bg-foreground/5 p-3">
      <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <span aria-hidden="true">{icon}</span>
        {label}
      </dt>
      <dd className="mt-1 text-lg font-semibold text-foreground">{value}</dd>
      {sub && <dd className="text-[11px] text-muted-foreground">{sub}</dd>}
    </div>
  )
}
