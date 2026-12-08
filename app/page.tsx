import { ExperienceProvider } from '@/components/experience/experience-context'
import { Experience } from '@/components/experience/experience'
import { BookingDialog } from '@/components/booking/booking-dialog'
import { AboutSection } from '@/components/sections/about-section'
import { ContactSection } from '@/components/sections/contact-section'
import { SiteFooter } from '@/components/sections/site-footer'

export default function Page() {
  return (
    <ExperienceProvider>
      <main>
        <Experience />
        <AboutSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <BookingDialog />
    </ExperienceProvider>
  )
}
