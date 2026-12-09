
'use client'

import { useState, type FormEvent } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'

const FIELD = 'h-11 rounded-xl bg-foreground/5 text-base md:text-sm'

function tomorrow() {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  return d.toISOString().slice(0, 10)
}

export function BookingForm({
  context = '',
  onDone,
  className,
}: {
  context?: string
  onDone?: () => void
  className?: string
}) {
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>

    const next: Record<string, string> = {}

    if (data.name.trim().length < 2) next.name = 'Please enter your full name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) next.email = 'Please enter a valid email address.'
    if (!/^[+()\d\s-]{7,20}$/.test(data.phone)) next.phone = 'Please enter a valid phone number.'
    if (!data.date) next.date = 'Please choose a date.'

    setErrors(next)

    if (Object.keys(next).length) return

    // Frontend demo acknowledgement only; no booking is sent or stored.
    setSubmitted(true)
    form.reset()
  }

  if (submitted) {
    return (
      <div
        className={cn('flex flex-col items-start gap-4 py-8', className)}
        role="status"
      >
        <CheckCircle2 className="size-12 text-success" aria-hidden="true" />

        <h3 className="font-serif text-3xl text-foreground">
          Thank you for your interest!
        </h3>

        <p className="leading-relaxed text-muted-foreground">
          We appreciate your interest in Vela Residences. Thank you for
          exploring our property. Our team looks forward to assisting you.
        </p>

        {context && (
          <p className="text-sm text-muted-foreground">
            Property: <span className="text-foreground font-medium">{context}</span>
          </p>
        )}

        <div className="flex gap-2">
          <Button
            variant="outline"
            className="h-10 rounded-full px-5"
            onClick={() => setSubmitted(false)}
          >
            Done
          </Button>

          {onDone && (
            <Button className="h-10 rounded-full px-5" onClick={onDone}>
              Close
            </Button>
          )}
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className={cn('flex flex-col gap-4', className)}>
      {context && (
        <p className="rounded-xl border border-primary/30 bg-primary/10 px-4 py-3 text-sm text-foreground">
          Enquiring about <span className="font-semibold">{context}</span>
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="name" label="Full name" error={errors.name}>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            required
            maxLength={80}
            className={FIELD}
            aria-invalid={!!errors.name}
          />
        </Field>

        <Field id="email" label="Email" error={errors.email}>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={120}
            className={FIELD}
            aria-invalid={!!errors.email}
          />
        </Field>

        <Field id="phone" label="Phone" error={errors.phone}>
          <Input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            maxLength={20}
            className={FIELD}
            aria-invalid={!!errors.phone}
          />
        </Field>

        <Field id="date" label="Preferred date" error={errors.date}>
          <Input
            id="date"
            name="date"
            type="date"
            min={tomorrow()}
            required
            className={FIELD}
            aria-invalid={!!errors.date}
          />
        </Field>
      </div>

      <Field id="message" label="Message (optional)">
        <Textarea
          id="message"
          name="message"
          rows={4}
          maxLength={1500}
          placeholder="Tell us what you are looking for, preferred times or questions."
          className="rounded-xl bg-foreground/5 text-base md:text-sm"
        />
      </Field>

      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <Button type="submit" className="h-12 rounded-full text-sm font-semibold">
        Request viewing
      </Button>

      <p className="text-xs leading-relaxed text-muted-foreground">
        Your details are used for this demonstration and are not submitted to a booking service.
      </p>
    </form>
  )
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id} className="text-sm text-foreground/90">
        {label}
      </Label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
