'use client'

import { memo, useMemo, useRef } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'
import { FLOOR_HEIGHT, PODIUM_HEIGHT, type Tower as TowerData } from '@/lib/project-data'
import { useExperience, type LightingMode } from './experience-context'

const SELECTED_COLOR = new THREE.Color('#e3b964')
const HOVER_COLOR = new THREE.Color('#f1dcae')
const WINDOW_COLOR = new THREE.Color('#ffc887')

const WINDOW_GLOW: Record<LightingMode, number> = { day: 0, sunset: 0.28, night: 1.1 }

function seeded(n: number) {
  const x = Math.sin(n * 91.37) * 43758.5453
  return x - Math.floor(x)
}

interface FloorProps {
  towerId: TowerData['id']
  level: number
  width: number
  depth: number
  isSelected: boolean
  isHovered: boolean
  dimmed: boolean
  lighting: LightingMode
  glassGeometry: THREE.BufferGeometry
  slabGeometry: THREE.BufferGeometry
  slabMaterial: THREE.Material
}

const Floor = memo(function Floor({
  towerId,
  level,
  width,
  depth,
  isSelected,
  isHovered,
  dimmed,
  lighting,
  glassGeometry,
  slabGeometry,
  slabMaterial,
}: FloorProps) {
  const { selectFloor, setHovered } = useExperience()
  const group = useRef<THREE.Group>(null)
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#5f7f94',
        metalness: 0.75,
        roughness: 0.14,
        envMapIntensity: 1.2,
        transparent: true,
      }),
    [],
  )
  const glowSeed = useMemo(() => 0.35 + seeded(level * (towerId === 'north' ? 3 : 7)) * 0.65, [level, towerId])
  const y = PODIUM_HEIGHT + (level - 1) * FLOOR_HEIGHT

  useFrame((_, delta) => {
    const g = group.current
    if (!g) return
    const targetScale = isSelected ? 1.06 : isHovered ? 1.025 : 1
    const s = THREE.MathUtils.damp(g.scale.x, targetScale, 8, delta)
    g.scale.set(s, 1, s)

    const targetColor = isSelected ? SELECTED_COLOR : isHovered ? HOVER_COLOR : WINDOW_COLOR
    material.emissive.lerp(targetColor, Math.min(1, delta * 8))
    const targetIntensity = isSelected ? 1.5 : isHovered ? 0.7 : WINDOW_GLOW[lighting] * glowSeed
    material.emissiveIntensity = THREE.MathUtils.damp(material.emissiveIntensity, targetIntensity, 6, delta)
    material.opacity = THREE.MathUtils.damp(material.opacity, dimmed ? 0.55 : 1, 6, delta)
  })

  const onOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation()
    setHovered({ tower: towerId, level })
    document.body.style.cursor = 'pointer'
  }
  const onOut = () => {
    setHovered(null)
    document.body.style.cursor = 'auto'
  }
  const onClick = (e: ThreeEvent<MouseEvent>) => {
    if (e.delta > 6) return
    e.stopPropagation()
    selectFloor({ tower: towerId, level })
  }

  return (
    <group ref={group} position={[0, y, 0]}>
      <mesh geometry={slabGeometry} material={slabMaterial} position={[0, 0.06, 0]} castShadow receiveShadow />
      <mesh
        geometry={glassGeometry}
        material={material}
        position={[0, 0.06 + FLOOR_HEIGHT * 0.44, 0]}
        scale={[width - 0.35, FLOOR_HEIGHT * 0.76, depth - 0.35]}
        castShadow
        onPointerOver={onOver}
        onPointerOut={onOut}
        onClick={onClick}
      />
      {isHovered && !isSelected && (
        <Html position={[width / 2 + 0.6, FLOOR_HEIGHT * 0.45, 0]} center={false} zIndexRange={[20, 0]} style={{ pointerEvents: 'none' }}>
          <div className="whitespace-nowrap rounded-full bg-background/90 px-3 py-1 font-sans text-xs font-medium text-foreground shadow-lg backdrop-blur">
            {`Level ${level}`}
          </div>
        </Html>
      )}
    </group>
  )
})

export function Tower({ tower }: { tower: TowerData }) {
  const { selected, hovered, lighting } = useExperience()
  const [w, d] = tower.size
  const height = tower.levels * FLOOR_HEIGHT

  const { glassGeometry, slabGeometry, slabMaterial, finMaterial } = useMemo(
    () => ({
      glassGeometry: new THREE.BoxGeometry(1, 1, 1),
      slabGeometry: new THREE.BoxGeometry(w, 0.12, d),
      slabMaterial: new THREE.MeshStandardMaterial({ color: '#ebe6dc', roughness: 0.7 }),
      finMaterial: new THREE.MeshStandardMaterial({ color: '#d8d1c3', roughness: 0.55 }),
    }),
    [w, d],
  )

  const fins = useMemo(() => {
    const out: Array<[number, number]> = []
    const steps = 5
    for (let i = 0; i <= steps; i++) {
      const t = -0.5 + i / steps
      out.push([t * w, d / 2 + 0.06])
      out.push([t * w, -d / 2 - 0.06])
      if (i > 0 && i < steps) {
        out.push([w / 2 + 0.06, t * d])
        out.push([-w / 2 - 0.06, t * d])
      }
    }
    return out
  }, [w, d])

  const levels = useMemo(() => Array.from({ length: tower.levels }, (_, i) => i + 1), [tower.levels])
  const hasSelection = selected !== null

  return (
    <group position={tower.position} rotation={[0, tower.rotation, 0]}>
      {levels.map((level) => {
        const isSelected = selected?.tower === tower.id && selected.level === level
        const isHovered = hovered?.tower === tower.id && hovered.level === level
        return (
          <Floor
            key={level}
            towerId={tower.id}
            level={level}
            width={w}
            depth={d}
            isSelected={isSelected}
            isHovered={isHovered}
            dimmed={hasSelection && !isSelected}
            lighting={lighting}
            glassGeometry={glassGeometry}
            slabGeometry={slabGeometry}
            slabMaterial={slabMaterial}
          />
        )
      })}

      {fins.map(([x, z], i) => (
        <mesh key={i} position={[x, PODIUM_HEIGHT + height / 2, z]} material={finMaterial} castShadow>
          <boxGeometry args={[0.1, height, 0.1]} />
        </mesh>
      ))}

      <mesh position={[0, PODIUM_HEIGHT + height + 0.08, 0]} material={slabMaterial} castShadow>
        <boxGeometry args={[w + 0.2, 0.16, d + 0.2]} />
      </mesh>
      <mesh position={[0, PODIUM_HEIGHT + height + 0.7, 0]} material={finMaterial} castShadow>
        <boxGeometry args={[w * 0.55, 1.1, d * 0.55]} />
      </mesh>
      <mesh position={[0, PODIUM_HEIGHT + height + 1.32, 0]} material={slabMaterial}>
        <boxGeometry args={[w * 0.75, 0.1, d * 0.75]} />
      </mesh>
    </group>
  )
}
