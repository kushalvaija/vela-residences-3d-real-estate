'use client'

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { useExperience } from '@/components/experience/experience-context'
import { BookingForm } from './booking-form'

export function BookingDialog() {
  const { bookingOpen, closeBooking, bookingContext } = useExperience()

  return (
    <Dialog open={bookingOpen} onOpenChange={(open) => !open && closeBooking()}>
      <DialogContent className="max-h-[92dvh] overflow-y-auto rounded-2xl border bg-background p-6 sm:max-w-xl md:p-8">
        <DialogHeader>
          <DialogTitle className="font-serif text-4xl font-normal text-foreground">Book a private viewing</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Visit the Vela sales gallery at Marina Point, or ask for a guided video call.
          </DialogDescription>
        </DialogHeader>
        <BookingForm context={bookingContext} onDone={closeBooking} className="relative mt-2" />
      </DialogContent>
    </Dialog>
  )
}
