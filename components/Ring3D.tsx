'use client'

import { forwardRef, useRef, useMemo, Suspense } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF, MeshTransmissionMaterial, PresentationControls } from '@react-three/drei'
import * as THREE from 'three'

const GLB_URL = '/models/aura-ring.glb'
useGLTF.preload?.(GLB_URL)

function GLBRing() {
  const gltf = useGLTF(GLB_URL) as any
  const scene = useMemo(() => {
    const cloned = gltf.scene.clone(true)
    const box = new THREE.Box3().setFromObject(cloned)
    const size = new THREE.Vector3()
    const center = new THREE.Vector3()
    box.getSize(size)
    box.getCenter(center)
    cloned.position.sub(center)
    const maxDim = Math.max(size.x, size.y, size.z) || 1
    const k = 2.6 / maxDim
    cloned.scale.setScalar(k)
    cloned.traverse((o: any) => {
      if (o.isMesh) { o.castShadow = true; o.receiveShadow = true }
    })
    return cloned
  }, [gltf.scene])
  return <primitive object={scene} />
}

function ProceduralFallback() {
  return (
    <>
      <mesh castShadow receiveShadow>
        <torusGeometry args={[1, 0.32, 64, 200]} />
        <meshPhysicalMaterial color="#D9DCE2" metalness={1} roughness={0.18} clearcoat={0.9} clearcoatRoughness={0.2} envMapIntensity={1.2} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1, 0.18, 48, 160]} />
        <MeshTransmissionMaterial thickness={0.4} roughness={0.08} transmission={0.95} ior={1.45} chromaticAberration={0.02} anisotropy={0.3} color="#E8DCD0" />
      </mesh>
    </>
  )
}

interface Ring3DProps {
  /** When false, idle spin is paused to make room for PresentationControls drag input. */
  spinning?: boolean
  /** Free-drift mode — chaotic 2D position drift across both X and Y axes
   *  with multiple sine waves of different periods and phases, plus more
   *  dynamic rotation. Used in #buy so the ring feels alive and "moves
   *  anywhere" with zero friction. */
  freeDrift?: boolean
}

const Ring3D = forwardRef<THREE.Group, Ring3DProps>(function Ring3D({ spinning = true, freeDrift = false }, ref) {
  const localRef = useRef<THREE.Group | null>(null)
  const innerRef = useRef<THREE.Group | null>(null)

  // Inner-group motion. Two modes:
  //   freeDrift (Buy section) — chaotic 2D drift across X and Y, multiple
  //     sine waves of incommensurate periods + phases so the orbit never
  //     repeats. Rotation is more dynamic too. Zero friction.
  //   default — Y spin + subtle X/Z twist + vertical hover. Composes with
  //     PresentationControls drag and outer GSAP choreography.
  useFrame((state, dt) => {
    const inner = innerRef.current
    if (!inner) return
    const t = state.clock.elapsedTime
    if (freeDrift) {
      inner.position.x = Math.sin(t * 0.41) * 0.22 + Math.sin(t * 0.27 + 1.2) * 0.14
      inner.position.y = Math.cos(t * 0.53) * 0.20 + Math.sin(t * 0.31 + 0.7) * 0.12
      inner.rotation.y += dt * 0.45
      inner.rotation.x = Math.sin(t * 0.6) * 0.20
      inner.rotation.z = Math.sin(t * 0.42 + 2.0) * 0.14
      return
    }
    inner.rotation.y += dt * (spinning ? 0.28 : 0.10)
    inner.rotation.x = Math.sin(t * 0.32) * 0.09
    inner.rotation.z = Math.sin(t * 0.21 + 1.4) * 0.06
    inner.position.y = Math.sin(t * 1.2) * 0.072
    inner.position.x = 0
  })

  const setGroup = (node: THREE.Group | null) => {
    localRef.current = node
    if (typeof ref === 'function') ref(node)
    else if (ref) (ref as React.MutableRefObject<THREE.Group | null>).current = node
  }

  // OUTER group: GSAP-driven position + scale + rotation (scroll choreography).
  // MIDDLE group: ambient Y drift.
  // INNER PresentationControls group: user drag rotation in interactive sections.
  return (
    <group ref={setGroup}>
      <group ref={innerRef}>
        <PresentationControls
          global={false}
          snap
          polar={[-Math.PI / 3, Math.PI / 3]}
          azimuth={[-Math.PI, Math.PI]}
          config={{ mass: 1, tension: 170, friction: 26 }}
          speed={1.5}
        >
          <Suspense fallback={<ProceduralFallback />}>
            <GLBRing />
          </Suspense>
        </PresentationControls>
      </group>
    </group>
  )
})

export default Ring3D
