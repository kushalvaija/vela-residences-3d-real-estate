import { cn } from '@/lib/utils'
import { AVAILABILITY_LABEL, type Availability } from '@/lib/project-data'

const STYLES: Record<Availability, string> = {
  available: 'bg-success/15 text-success',
  reserved: 'bg-primary/15 text-primary',
  sold: 'bg-foreground/10 text-muted-foreground',
}

export function AvailabilityBadge({ availability, className }: { availability: Availability; className?: string }) {
  return (
    <span className={cn('inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium', STYLES[availability], className)}>
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {AVAILABILITY_LABEL[availability]}
    </span>
  )
}
