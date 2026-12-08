'use client'

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import type { Apartment, TowerId } from '@/lib/project-data'

export type LightingMode = 'day' | 'sunset' | 'night'
export type Stage = 'explore' | 'floor' | 'apartment' | 'tour'

interface FloorRef {
  tower: TowerId
  level: number
}

interface ExperienceState {
  lighting: LightingMode
  setLighting: (mode: LightingMode) => void
  selected: FloorRef | null
  selectFloor: (floor: FloorRef | null) => void
  hovered: FloorRef | null
  setHovered: (floor: FloorRef | null) => void
  stage: Stage
  setStage: (stage: Stage) => void
  apartment: Apartment | null
  openApartment: (apartment: Apartment) => void
  bookingOpen: boolean
  bookingContext: string
  openBooking: (context?: string) => void
  closeBooking: () => void
}

const ExperienceContext = createContext<ExperienceState | null>(null)

export function ExperienceProvider({ children }: { children: ReactNode }) {
  const [lighting, setLighting] = useState<LightingMode>('sunset')
  const [selected, setSelected] = useState<FloorRef | null>(null)
  const [hovered, setHovered] = useState<FloorRef | null>(null)
  const [stage, setStage] = useState<Stage>('explore')
  const [apartment, setApartment] = useState<Apartment | null>(null)
  const [bookingOpen, setBookingOpen] = useState(false)
  const [bookingContext, setBookingContext] = useState('')

  const selectFloor = useCallback((floor: FloorRef | null) => {
    setSelected(floor)
    setApartment(null)
    setStage('explore')
  }, [])

  const openApartment = useCallback((apt: Apartment) => {
    setApartment(apt)
    setStage('apartment')
  }, [])

  const openBooking = useCallback((context = '') => {
    setBookingContext(context)
    setBookingOpen(true)
  }, [])

  const closeBooking = useCallback(() => setBookingOpen(false), [])

  const value = useMemo(
    () => ({
      lighting,
      setLighting,
      selected,
      selectFloor,
      hovered,
      setHovered,
      stage,
      setStage,
      apartment,
      openApartment,
      bookingOpen,
      bookingContext,
      openBooking,
      closeBooking,
    }),
    [lighting, selected, selectFloor, hovered, stage, apartment, openApartment, bookingOpen, bookingContext, openBooking, closeBooking],
  )

  return <ExperienceContext.Provider value={value}>{children}</ExperienceContext.Provider>
}

export function useExperience() {
  const ctx = useContext(ExperienceContext)
  if (!ctx) throw new Error('useExperience must be used within ExperienceProvider')
  return ctx
}
