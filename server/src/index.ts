import { Elysia, t } from 'elysia'
import { cors } from '@elysiajs/cors'
import { createMailer, sendBookingEmails } from './mailer'
import { rateLimit } from './rate-limit'

const PORT = Number(process.env.PORT ?? 3001)
const allowedOrigins = (process.env.ALLOWED_ORIGINS ?? 'http://localhost:3000')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean)

const mailer = createMailer()

const BookingBody = t.Object({
  name: t.String({ minLength: 2, maxLength: 80 }),
  email: t.String({ format: 'email', maxLength: 120 }),
  phone: t.String({ pattern: '^[+()\\d\\s-]{7,20}$' }),
  date: t.String({ pattern: '^\\d{4}-\\d{2}-\\d{2}$' }),
  message: t.Optional(t.String({ maxLength: 1500 })),
  residence: t.Optional(t.String({ maxLength: 120 })),
  company: t.Optional(t.String({ maxLength: 200 })),
})

const app = new Elysia()
  .use(cors({ origin: allowedOrigins, methods: ['POST', 'GET', 'OPTIONS'] }))
  .onError(({ code, set }) => {
    if (code === 'VALIDATION') {
      set.status = 400
      return { ok: false, message: 'Please check the form fields and try again.' }
    }
    if (code === 'NOT_FOUND') {
      set.status = 404
      return { ok: false, message: 'Not found' }
    }
    set.status = 500
    return { ok: false, message: 'Unexpected server error.' }
  })
  .get('/api/health', () => ({ ok: true, mail: mailer ? 'configured' : 'missing-smtp-env' }))
  .post(
    '/api/bookings',
    async ({ body, set, request, server }) => {
      const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || server?.requestIP(request)?.address || 'unknown'
      if (!rateLimit(ip)) {
        set.status = 429
        return { ok: false, message: 'Too many requests. Please try again in a few minutes.' }
      }

      // Honeypot: bots fill hidden fields; pretend success without sending.
      if (body.company) return { ok: true }

      const day = new Date(`${body.date}T12:00:00Z`)
      const today = new Date()
      today.setUTCHours(0, 0, 0, 0)
      if (Number.isNaN(day.getTime()) || day < today) {
        set.status = 400
        return { ok: false, message: 'Please choose a date in the future.' }
      }

      if (!mailer) {
        set.status = 503
        return { ok: false, message: 'Email is not configured on the server yet. Please call us instead.' }
      }

      try {
        await sendBookingEmails(mailer, {
          name: body.name.trim(),
          email: body.email.trim(),
          phone: body.phone.trim(),
          date: body.date,
          message: body.message?.trim() ?? '',
          residence: body.residence?.trim() ?? '',
        })
        return { ok: true }
      } catch (err) {
        console.error('[booking] failed to send email', err instanceof Error ? err.message : err)
        set.status = 502
        return { ok: false, message: 'We could not send your request right now. Please try again shortly.' }
      }
    },
    { body: BookingBody },
  )
  .listen({ port: PORT, hostname: '0.0.0.0' })

console.log(`Vela API listening on http://${app.server?.hostname}:${app.server?.port} (mail ${mailer ? 'ready' : 'NOT configured'})`)
