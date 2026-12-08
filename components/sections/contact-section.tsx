import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { BookingForm } from '@/components/booking/booking-form'

const DETAILS = [
  { icon: MapPin, label: 'Sales gallery', value: '12 Quay Street, Marina Point' },
  { icon: Clock, label: 'Open', value: 'Tue – Sun, 10:00 – 18:00' },
  { icon: Phone, label: 'Phone', value: '+1 (555) 014 2028' },
  { icon: Mail, label: 'Email', value: 'sales@velaresidences.com' },
]

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t bg-card px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.2fr] md:gap-20">
        <div>
          <p className="text-xs tracking-[0.28em] text-primary uppercase">Contact</p>
          <h2 id="contact-title" className="mt-4 font-serif text-5xl leading-[1] text-balance text-foreground md:text-6xl">
            Book a viewing
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
            Walk through the full-scale show residence, see material samples and talk through availability with our sales team.
          </p>
          <ul className="mt-10 flex flex-col gap-5">
            {DETAILS.map(({ icon: Icon, label, value }) => (
              <li key={label} className="flex items-start gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full border text-primary">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs text-muted-foreground">{label}</span>
                  <span className="text-foreground">{value}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border bg-background p-6 md:p-8">
          <BookingForm className="relative" />
        </div>
      </div>
    </section>
  )
}
