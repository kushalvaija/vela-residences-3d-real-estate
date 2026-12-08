'use client'

import { Suspense, useEffect, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { CameraControls, Environment, Lightformer, Sky, Stars } from '@react-three/drei'
import * as THREE from 'three'
import { FLOOR_HEIGHT, PODIUM_HEIGHT, TOWERS, getTower } from '@/lib/project-data'
import { useExperience, type LightingMode } from './experience-context'
import { Tower } from './tower'
import { Site } from './site'

const LIGHTING: Record<
  LightingMode,
  {
    sun: [number, number, number]
    sunColor: string
    sunIntensity: number
    ambient: number
    ambientColor: string
    fog: string
    turbidity: number
    rayleigh: number
  }
> = {
  day: { sun: [40, 60, 25], sunColor: '#fff4e2', sunIntensity: 2.4, ambient: 0.6, ambientColor: '#dfe9f2', fog: '#c8d7e2', turbidity: 5, rayleigh: 1.2 },
  sunset: { sun: [60, 7, -30], sunColor: '#ff9d5c', sunIntensity: 2.1, ambient: 0.38, ambientColor: '#f4c4a8', fog: '#d6a58d', turbidity: 9, rayleigh: 3 },
  night: { sun: [-30, 40, 20], sunColor: '#9fb3ff', sunIntensity: 0.35, ambient: 0.2, ambientColor: '#6d84b5', fog: '#0a1424', turbidity: 1, rayleigh: 0.2 },
}

const HOME = { position: [30, 19, 34] as const, target: [0, 9, 0] as const }

function CameraRig() {
  const controls = useRef<CameraControls>(null)
  const { selected } = useExperience()
  const lastInteraction = useRef(0)
  const width = useThree((s) => s.size.width)
  const compact = width < 768

  useEffect(() => {
    const c = controls.current
    if (!c) return
    if (!selected) {
      const k = compact ? 1.45 : 1
      c.setLookAt(HOME.position[0] * k, HOME.position[1] * k, HOME.position[2] * k, HOME.target[0], HOME.target[1], HOME.target[2], true)
      return
    }
    const tower = getTower(selected.tower)
    const y = PODIUM_HEIGHT + (selected.level - 0.5) * FLOOR_HEIGHT
    const target = new THREE.Vector3(tower.position[0], y, tower.position[2])
    const camPos = new THREE.Vector3()
    c.getPosition(camPos)
    const dir = camPos.sub(target).setY(0).normalize()
    const dist = compact ? 30 : 21
    const next = target.clone().add(dir.multiplyScalar(dist)).add(new THREE.Vector3(0, 5, 0))
    c.setLookAt(next.x, next.y, next.z, target.x, target.y, target.z, true)
  }, [selected, compact])

  const interacting = useRef(false)

  useFrame((_, delta) => {
    const c = controls.current
    if (!c || selected || interacting.current) return
    if (performance.now() - lastInteraction.current < 5000) return
    c.azimuthAngle += delta * 0.05
  })

  return (
    <CameraControls
      ref={controls}
      makeDefault
      minDistance={9}
      maxDistance={80}
      minPolarAngle={0.25}
      maxPolarAngle={Math.PI / 2.08}
      smoothTime={0.6}
      onStart={() => {
        interacting.current = true
      }}
      onEnd={() => {
        interacting.current = false
        lastInteraction.current = performance.now()
      }}
    />
  )
}

function Atmosphere({ mode }: { mode: LightingMode }) {
  const cfg = LIGHTING[mode]
  const scene = useThree((s) => s.scene)

  useEffect(() => {
    scene.fog = new THREE.Fog(cfg.fog, 60, 190)
    scene.background = mode === 'night' ? new THREE.Color('#070d18') : null
  }, [scene, cfg.fog, mode])

  return (
    <>
      {mode === 'night' ? (
        <Stars radius={140} depth={40} count={2500} factor={4} saturation={0} fade speed={0.4} />
      ) : (
        <Sky distance={4500} sunPosition={cfg.sun} turbidity={cfg.turbidity} rayleigh={cfg.rayleigh} mieCoefficient={0.006} mieDirectionalG={0.85} />
      )}
      <ambientLight intensity={cfg.ambient} color={cfg.ambientColor} />
      <hemisphereLight args={[cfg.ambientColor, '#3b4a3a', cfg.ambient * 0.6]} />
      <directionalLight
        position={cfg.sun}
        intensity={cfg.sunIntensity}
        color={cfg.sunColor}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-34}
        shadow-camera-right={34}
        shadow-camera-top={34}
        shadow-camera-bottom={-34}
        shadow-camera-far={200}
        shadow-bias={-0.0004}
      />
      <Environment resolution={128} frames={1}>
        <Lightformer intensity={mode === 'night' ? 0.4 : 2} position={[0, 10, -20]} scale={[40, 8, 1]} color={mode === 'sunset' ? '#ffb27a' : '#ffffff'} />
        <Lightformer intensity={mode === 'night' ? 0.2 : 1} position={[-20, 4, 10]} rotation-y={Math.PI / 2} scale={[30, 6, 1]} color="#cfe2ff" />
        <Lightformer intensity={0.6} position={[0, -6, 0]} rotation-x={Math.PI / 2} scale={[60, 60, 1]} color="#3a4a55" />
      </Environment>
    </>
  )
}

export default function BuildingScene({ onReady }: { onReady?: () => void }) {
  const { lighting, selectFloor, setHovered } = useExperience()

  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: [44, 30, 50], fov: 38, near: 0.5, far: 5000 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1
        onReady?.()
      }}
      onPointerMissed={(e) => {
        if (e.type === 'click') {
          setHovered(null)
        }
      }}
      onDoubleClick={() => selectFloor(null)}
    >
      <Suspense fallback={null}>
        <Atmosphere mode={lighting} />
        <Site lighting={lighting} />
        {TOWERS.map((t) => (
          <Tower key={t.id} tower={t} />
        ))}
      </Suspense>
      <CameraRig />
    </Canvas>
  )
}
