'use client'

import { useMemo } from 'react'
import { Instance, Instances } from '@react-three/drei'
import { PODIUM_HEIGHT } from '@/lib/project-data'
import type { LightingMode } from './experience-context'

const WATER: Record<LightingMode, string> = { day: '#4f7f95', sunset: '#6b6f8a', night: '#0c1a2c' }
const POOL: Record<LightingMode, string> = { day: '#7fc4d4', sunset: '#86b3c2', night: '#2f8fae' }

function rand(seed: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453
  return x - Math.floor(x)
}

export function Site({ lighting }: { lighting: LightingMode }) {
  const trees = useMemo(() => {
    const list: Array<{ position: [number, number, number]; scale: number }> = []
    let i = 0
    while (list.length < 46 && i < 400) {
      i++
      const angle = rand(i) * Math.PI * 2
      const radius = 15 + rand(i + 99) * 9
      const x = Math.cos(angle) * radius
      const z = Math.sin(angle) * radius * 0.82
      if (z > 10 && Math.abs(x) < 6) continue
      list.push({ position: [x, 0, z], scale: 0.7 + rand(i + 7) * 0.6 })
    }
    const podiumTrees: Array<[number, number]> = [
      [-11, 6], [-8.5, 7.2], [-1.5, 7.5], [12, 7.2], [-12, -7], [0.5, -8], [13, -1.5], [-1, 4.5],
    ]
    podiumTrees.forEach(([x, z]) => list.push({ position: [x, PODIUM_HEIGHT, z], scale: 0.55 }))
    return list
  }, [])

  const night = lighting === 'night'

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.25, 0]} receiveShadow>
        <planeGeometry args={[400, 400]} />
        <meshStandardMaterial color={WATER[lighting]} metalness={0.4} roughness={0.25} />
      </mesh>

      <mesh position={[0, -0.13, 0]} receiveShadow>
        <cylinderGeometry args={[27, 28, 0.25, 72]} />
        <meshStandardMaterial color="#c9c2b2" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[26, 72]} />
        <meshStandardMaterial color="#6f8a5f" roughness={1} />
      </mesh>

      <mesh position={[0, 0.02, 15]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[4, 22]} />
        <meshStandardMaterial color="#d8d1c2" roughness={0.9} />
      </mesh>

      <mesh position={[0, PODIUM_HEIGHT / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[28, PODIUM_HEIGHT, 18]} />
        <meshStandardMaterial color="#e2dccf" roughness={0.75} />
      </mesh>
      <mesh position={[0, PODIUM_HEIGHT * 0.45, 9.02]}>
        <boxGeometry args={[24, PODIUM_HEIGHT * 0.6, 0.04]} />
        <meshStandardMaterial
          color="#3d5566"
          metalness={0.6}
          roughness={0.2}
          emissive="#ffc887"
          emissiveIntensity={night ? 0.9 : lighting === 'sunset' ? 0.2 : 0}
        />
      </mesh>

      <mesh position={[0, PODIUM_HEIGHT + 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[27.4, 17.4]} />
        <meshStandardMaterial color="#a3a98f" roughness={0.95} />
      </mesh>

      <mesh position={[6.8, PODIUM_HEIGHT + 0.03, -5.2]} rotation={[-Math.PI / 2, 0, 0.08]}>
        <planeGeometry args={[9, 2.6]} />
        <meshStandardMaterial
          color={POOL[lighting]}
          metalness={0.2}
          roughness={0.05}
          emissive={POOL[lighting]}
          emissiveIntensity={night ? 0.9 : 0.15}
        />
      </mesh>
      <mesh position={[6.8, PODIUM_HEIGHT + 0.02, -5.2]} rotation={[-Math.PI / 2, 0, 0.08]} receiveShadow>
        <planeGeometry args={[11, 4.4]} />
        <meshStandardMaterial color="#efe9dd" roughness={0.8} />
      </mesh>

      <Instances limit={trees.length} castShadow>
        <cylinderGeometry args={[0.08, 0.12, 1, 6]} />
        <meshStandardMaterial color="#6b5440" roughness={1} />
        {trees.map((t, i) => (
          <Instance key={i} position={[t.position[0], t.position[1] + 0.5 * t.scale, t.position[2]]} scale={[t.scale, t.scale, t.scale]} />
        ))}
      </Instances>
      <Instances limit={trees.length} castShadow>
        <icosahedronGeometry args={[0.75, 1]} />
        <meshStandardMaterial color="#4e6b45" roughness={0.9} flatShading />
        {trees.map((t, i) => (
          <Instance
            key={i}
            position={[t.position[0], t.position[1] + 1.35 * t.scale, t.position[2]]}
            scale={[t.scale, t.scale * 1.15, t.scale]}
          />
        ))}
      </Instances>
    </group>
  )
}
