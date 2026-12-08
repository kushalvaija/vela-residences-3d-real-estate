'use client'

import { Suspense, useEffect, useState } from 'react'
import { Canvas, useLoader, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { CalendarCheck, Hand, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { TOUR_ROOMS } from '@/lib/project-data'
import { useExperience } from './experience-context'

function Panorama({ src }: { src: string }) {
  const texture = useLoader(THREE.TextureLoader, src)
  texture.colorSpace = THREE.SRGBColorSpace
  return (
    <mesh scale={[-1, 1, 1]}>
      <sphereGeometry args={[50, 64, 40]} />
      <meshBasicMaterial map={texture} side={THREE.BackSide} toneMapped={false} />
    </mesh>
  )
}

function FovZoom() {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera
  const gl = useThree((s) => s.gl)
  useEffect(() => {
    const el = gl.domElement
    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      camera.fov = THREE.MathUtils.clamp(camera.fov + e.deltaY * 0.03, 40, 90)
      camera.updateProjectionMatrix()
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [camera, gl])
  return null
}

export function RoomTour() {
  const { stage, setStage, apartment, openBooking } = useExperience()
  const [roomId, setRoomId] = useState<string>(TOUR_ROOMS[0].id)
  const room = TOUR_ROOMS.find((r) => r.id === roomId) ?? TOUR_ROOMS[0]
  const open = stage === 'tour'

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setStage(apartment ? 'apartment' : 'explore')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, apartment, setStage])

  if (!open) return null

  return (
    <section aria-label="360 degree room tour" className="absolute inset-0 z-50 bg-background animate-in fade-in duration-500">
      <Canvas camera={{ position: [0, 0, 0.1], fov: 75 }} dpr={[1, 1.75]}>
        <Suspense fallback={null}>
          <Panorama key={room.src} src={room.src} />
        </Suspense>
        <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={-0.35} enableDamping dampingFactor={0.08} />
        <FovZoom />
      </Canvas>

      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-4 md:p-8">
        <div className="glass-panel pointer-events-auto rounded-2xl border px-5 py-3">
          <p className="text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
            360° tour{apartment ? ` · ${apartment.code}` : ''}
          </p>
          <p className="font-serif text-2xl text-foreground">{room.name}</p>
          <p className="text-xs text-muted-foreground">{room.note}</p>
        </div>
        <Button
          variant="secondary"
          size="icon-lg"
          className="pointer-events-auto size-11 rounded-full"
          aria-label="Close tour"
          onClick={() => setStage(apartment ? 'apartment' : 'explore')}
        >
          <X />
        </Button>
      </div>

      <p className="pointer-events-none absolute top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full bg-background/60 px-4 py-2 text-sm text-foreground animate-out fade-out fill-mode-forwards delay-[2500ms] duration-700 md:flex">
        <Hand className="size-4" aria-hidden="true" />
        Drag to look around
      </p>

      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 p-4 md:flex-row md:justify-between md:p-8">
        <div role="tablist" aria-label="Rooms" className="glass-panel flex w-full gap-1 overflow-x-auto rounded-full border p-1 md:w-auto">
          {TOUR_ROOMS.map((r) => (
            <button
              key={r.id}
              role="tab"
              type="button"
              aria-selected={r.id === room.id}
              onClick={() => setRoomId(r.id)}
              className={cn(
                'flex-1 rounded-full px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none md:flex-none',
                r.id === room.id ? 'bg-foreground text-background' : 'text-foreground/80 hover:text-foreground',
              )}
            >
              {r.name}
            </button>
          ))}
        </div>
        <Button
          onClick={() => openBooking(apartment ? `Residence ${apartment.code} — ${apartment.plan.name}` : '')}
          className="h-11 w-full rounded-full px-6 text-sm font-semibold md:w-auto"
        >
          <CalendarCheck data-icon="inline-start" />
          Book a viewing
        </Button>
      </div>
    </section>
  )
}
