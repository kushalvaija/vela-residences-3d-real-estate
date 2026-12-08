'use client'

import dynamic from 'next/dynamic'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { useExperience } from './experience-context'
import { SiteHeader } from './site-header'
import { HeroCopy } from './hero-copy'
import { FloorPicker } from './floor-picker'
import { SelectedFloorBar } from './selected-floor-bar'
import { LightingSwitch } from './lighting-switch'
import { StagePanel } from './stage-panel'
import { RoomTour } from './room-tour'
import { LoadingScreen } from './loading-screen'

const BuildingScene = dynamic(() => import('./building-scene'), { ssr: false })

export function Experience() {
  const [ready, setReady] = useState(false)
  const { stage, selected } = useExperience()
  const panelOpen = stage !== 'explore'

  return (
    <section id="top" aria-label="Interactive 3D model of Vela Residences" className="relative h-dvh min-h-[560px] w-full overflow-hidden bg-background">
      <div className="absolute inset-0">
        <BuildingScene onReady={() => setTimeout(() => setReady(true), 400)} />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background/80 to-transparent" aria-hidden="true" />

      <SiteHeader />
      <HeroCopy />

      <FloorPicker
        className={cn(
          'absolute top-24 right-4 z-20 hidden transition-all duration-500 md:right-8 md:flex',
          panelOpen && 'pointer-events-none translate-x-8 opacity-0',
        )}
      />

      <SelectedFloorBar />

      <div
        className={cn(
          'absolute right-4 bottom-4 left-4 z-20 flex items-center justify-between gap-3 transition-opacity md:right-auto md:bottom-8 md:left-8',
          panelOpen && 'pointer-events-none opacity-0',
        )}
      >
        <LightingSwitch />
        {!selected && <MobileFloorHint />}
      </div>

      <StagePanel />
      <RoomTour />
      <LoadingScreen visible={!ready} />
    </section>
  )
}

function MobileFloorHint() {
  const { selectFloor } = useExperience()
  return (
    <button
      type="button"
      onClick={() => selectFloor({ tower: 'north', level: 10 })}
      className="glass-panel rounded-full border px-4 py-2.5 text-xs font-medium text-foreground md:hidden"
    >
      Tap a floor · or start at Level 10
    </button>
  )
}
