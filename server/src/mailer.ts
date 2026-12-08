import nodemailer, { type Transporter } from 'nodemailer'

export interface Booking {
  name: string
  email: string
  phone: string
  date: string
  message: string
  residence: string
}

interface Mailer {
  transporter: Transporter
  from: string
  to: string
}

export function createMailer(): Mailer | null {
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS
  if (!user || !pass) return null

  const port = Number(process.env.SMTP_PORT ?? 465)
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST ?? 'smtp.gmail.com',
    port,
    secure: port === 465,
    auth: { user, pass },
  })

  return {
    transporter,
    from: `"Vela Residences" <${process.env.MAIL_FROM ?? user}>`,
    to: process.env.SALES_INBOX ?? user,
  }
}

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

const stripLineBreaks = (value: string) => value.replace(/[\r\n]+/g, ' ')

function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

function layout(title: string, body: string) {
  return `<!doctype html><html><body style="margin:0;background:#f3f1ec;font-family:Helvetica,Arial,sans-serif;color:#14202b">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:32px 16px">
  <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:16px;overflow:hidden">
    <tr><td style="background:#14202b;padding:28px 32px;color:#f3f1ec;font-size:13px;letter-spacing:4px">VELA RESIDENCES</td></tr>
    <tr><td style="padding:32px"><h1 style="margin:0 0 16px;font-family:Georgia,serif;font-weight:normal;font-size:28px">${title}</h1>${body}</td></tr>
    <tr><td style="padding:20px 32px;border-top:1px solid #ece8df;color:#6b7280;font-size:12px">12 Quay Street, Marina Point · sales@velaresidences.com</td></tr>
  </table></td></tr></table></body></html>`
}

function rows(b: Booking) {
  const data: Array<[string, string]> = [
    ['Name', b.name],
    ['Email', b.email],
    ['Phone', b.phone],
    ['Preferred date', formatDate(b.date)],
  ]
  if (b.residence) data.push(['Residence', b.residence])
  if (b.message) data.push(['Message', b.message])
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;line-height:1.5">${data
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 0;color:#6b7280;width:140px;vertical-align:top">${k}</td><td style="padding:8px 0;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
    )
    .join('')}</table>`
}

export async function sendBookingEmails(mailer: Mailer, booking: Booking) {
  const safeName = stripLineBreaks(booking.name)

  await mailer.transporter.sendMail({
    from: mailer.from,
    to: mailer.to,
    replyTo: { name: safeName, address: booking.email },
    subject: `New viewing request — ${safeName}${booking.residence ? ` · ${stripLineBreaks(booking.residence)}` : ''}`,
    text: `New viewing request\n\nName: ${booking.name}\nEmail: ${booking.email}\nPhone: ${booking.phone}\nDate: ${formatDate(booking.date)}\nResidence: ${booking.residence || '-'}\n\n${booking.message}`,
    html: layout('New viewing request', rows(booking)),
  })

  await mailer.transporter.sendMail({
    from: mailer.from,
    to: { name: safeName, address: booking.email },
    subject: 'Your Vela Residences viewing request',
    text: `Hi ${booking.name},\n\nThank you for your interest in Vela Residences. We have received your request for a viewing on ${formatDate(booking.date)}. A member of our sales team will contact you within one business day to confirm a time.\n\nVela Residences`,
    html: layout(
      `Thank you, ${escapeHtml(booking.name.split(' ')[0])}`,
      `<p style="font-size:15px;line-height:1.6;margin:0 0 20px">We have received your viewing request. A member of our sales team will contact you within one business day to confirm a time.</p>${rows(booking)}`,
    ),
  })
}
