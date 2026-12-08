'use client'

import { cn } from '@/lib/utils'

export function LoadingScreen({ visible }: { visible: boolean }) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-hidden={!visible}
      className={cn(
        'absolute inset-0 z-[60] flex flex-col items-center justify-center gap-6 bg-background transition-opacity duration-1000',
        visible ? 'opacity-100' : 'pointer-events-none opacity-0',
      )}
    >
      <p className="font-serif text-5xl text-foreground md:text-6xl">
        Vela <span className="italic text-primary">Residences</span>
      </p>
      <div className="h-px w-48 overflow-hidden bg-foreground/15">
        <div className="h-full w-1/3 animate-[loader_1.4s_ease-in-out_infinite] bg-primary" />
      </div>
      <p className="text-xs tracking-[0.28em] text-muted-foreground uppercase">Preparing the site model</p>
      <style>{`@keyframes loader{0%{transform:translateX(-100%)}100%{transform:translateX(300%)}}`}</style>
    </div>
  )
}
