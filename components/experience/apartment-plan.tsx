'use client'

import { CalendarCheck, Rotate3d } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { formatPrice, sqmToSqft, type Apartment } from '@/lib/project-data'
import { useExperience } from './experience-context'
import { AvailabilityBadge } from './availability-badge'

const ROOM_STYLE = {
  default: 'fill-foreground/[0.04]',
  wet: 'fill-chart-3/15',
  service: 'fill-foreground/[0.08]',
  outdoor: 'fill-success/10',
} as const

export function ApartmentPlan({ apartment }: { apartment: Apartment }) {
  const { setStage, openBooking } = useExperience()
  const { plan } = apartment
  const unitArea = plan.areaSqm / (plan.width * plan.height)

  const facts = [
    { label: 'Interior', value: `${plan.areaSqm} m²`, sub: `${sqmToSqft(plan.areaSqm)} sq ft` },
    { label: 'Outdoor', value: `${plan.terraceSqm} m²`, sub: `${plan.balconies} balcon${plan.balconies > 1 ? 'ies' : 'y'}` },
    { label: 'Bedrooms', value: String(plan.bedrooms) },
    { label: 'Bathrooms', value: String(plan.bathrooms) },
    { label: 'Aspect', value: apartment.orientation, sub: apartment.view },
    { label: apartment.availability === 'sold' ? 'Status' : 'Price from', value: apartment.availability === 'sold' ? 'Sold' : formatPrice(apartment.price) },
  ]

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
      <figure>
        <svg viewBox="-6 -6 112 96" className="h-auto w-full" role="img" aria-label={`Floor plan of residence ${apartment.code}, ${plan.name}`}>
          <rect x={0} y={72} width={100} height={12} className="fill-success/10 stroke-foreground/30" strokeWidth={0.3} strokeDasharray="1.2 0.8" />
          <text x={50} y={79.2} textAnchor="middle" className="fill-muted-foreground" fontSize={2.4} letterSpacing={0.4}>
            {`TERRACE · ${plan.terraceSqm} m²`}
          </text>

          {plan.rooms.map((room) => {
            const area = Math.round(room.w * room.h * unitArea * 10) / 10
            const small = room.w < 16 || room.h < 16
            return (
              <g key={room.label}>
                <rect
                  x={room.x}
                  y={room.y}
                  width={room.w}
                  height={room.h}
                  className={cn('stroke-foreground/45', ROOM_STYLE[room.kind ?? 'default'])}
                  strokeWidth={0.35}
                />
                <text
                  x={room.x + room.w / 2}
                  y={room.y + room.h / 2 - (small ? 0.6 : 0.4)}
                  textAnchor="middle"
                  className="fill-foreground font-sans"
                  fontSize={small ? 1.9 : 2.5}
                  fontWeight={600}
                >
                  {room.label}
                </text>
                <text x={room.x + room.w / 2} y={room.y + room.h / 2 + (small ? 2.2 : 3)} textAnchor="middle" className="fill-muted-foreground" fontSize={small ? 1.6 : 2}>
                  {`${area} m²`}
                </text>
              </g>
            )
          })}

          <rect x={0} y={0} width={100} height={70} className="fill-none stroke-foreground" strokeWidth={1.1} />
          <line x1={20} y1={70} x2={36} y2={70} className="stroke-primary" strokeWidth={1.4} />
          <line x1={64} y1={70} x2={80} y2={70} className="stroke-primary" strokeWidth={1.4} />
          <line x1={0} y1={12} x2={0} y2={30} className="stroke-primary" strokeWidth={1.4} />

          <g transform="translate(0 89)" className="fill-muted-foreground" aria-hidden="true">
            <line x1={0} y1={0} x2={20} y2={0} className="stroke-muted-foreground" strokeWidth={0.3} />
            <line x1={0} y1={-1} x2={0} y2={1} className="stroke-muted-foreground" strokeWidth={0.3} />
            <line x1={20} y1={-1} x2={20} y2={1} className="stroke-muted-foreground" strokeWidth={0.3} />
            <text x={23} y={0.8} fontSize={2}>
              {`≈ ${Math.round(Math.sqrt(plan.areaSqm / 0.7) * 0.2 * 10) / 10} m`}
            </text>
          </g>
        </svg>
        <figcaption className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-2">
            <span className="h-0.5 w-4 bg-primary" aria-hidden="true" />
            Floor-to-ceiling glazing
          </span>
          <span className="flex items-center gap-2">
            <span className="size-2.5 rounded-sm bg-chart-3/30" aria-hidden="true" />
            Bathrooms
          </span>
          <span>Indicative layout, not to scale.</span>
        </figcaption>
      </figure>

      <aside className="flex flex-col rounded-2xl border bg-card/60 p-5">
        <div className="flex items-start justify-between gap-3">
          <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">Residence {apartment.code}</p>
          <AvailabilityBadge availability={apartment.availability} />
        </div>
        <h3 className="mt-1 font-serif text-3xl leading-tight text-foreground">{plan.name}</h3>

        <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4">
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="text-xs text-muted-foreground">{f.label}</dt>
              <dd className="mt-0.5 font-semibold text-foreground">{f.value}</dd>
              {f.sub && <dd className="text-[11px] leading-snug text-muted-foreground">{f.sub}</dd>}
            </div>
          ))}
        </dl>

        <div className="mt-6 flex flex-col gap-2">
          <Button
            onClick={() => openBooking(`Residence ${apartment.code} — ${plan.name}`)}
            className="h-11 rounded-full text-sm font-semibold"
          >
            <CalendarCheck data-icon="inline-start" />
            Book a viewing
          </Button>
          <Button variant="outline" onClick={() => setStage('tour')} className="h-11 rounded-full text-sm">
            <Rotate3d data-icon="inline-start" />
            Take the 360° tour
          </Button>
        </div>
      </aside>
    </div>
  )
}
