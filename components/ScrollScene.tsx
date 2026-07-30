'use client'

import { useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, ContactShadows } from '@react-three/drei'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from '@studio-freight/lenis'
import * as THREE from 'three'
import Ring3D from './Ring3D'

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger)

/**
 * Pinned 3D canvas + scroll choreography.
 *
 * v3 — switched from SCRUB tweens to discrete CALLBACK-based tweens.
 * Each section's ScrollTrigger fires `onEnter` (going down) or `onLeaveBack`
 * (going up) and calls gsap.to() with a fixed 0.9s power3.inOut ease.
 *
 * This eliminates the "reset / glitch" caused by adjacent scrub triggers
 * fighting in opposite directions when sections are short — a callback tween
 * with `overwrite: true` simply re-tweens to the latest target pose smoothly.
 *
 * Direction REVERSED per user request — about now goes RIGHT, etc.:
 *
 *   #hero          center, y -0.5 (sits ON the mountain peak)   ← interactive (drag)
 *   #about         RIGHT half-off-screen (+2.8), scale × 1.5
 *   #benefits      LEFT  half-off-screen (-2.8), scale × 1.5
 *   #app           RIGHT (+2.0), scale × 1.0   ← sticks, normal size
 *   #unboxing      LEFT  (-2.2, y +0.2), scale × 1.10
 *   #dock          RIGHT (+2.2, y -0.2), scale × 1.0
 *   #buy           CENTER, scale × 2.0   ← BIG, interactive (drag) — reduced from 2.5
 *   #testimonials  shrink + fade exit
 *   #premium-banner / press-strip / footer  ring hidden
 */
type Pose = {
  px: number; py: number; pz: number
  rx: number; rz: number
  scale: number
  staticGlue?: boolean // when true, ring snaps to pose AND ambient motion is suppressed
}

// Detect mobile at module load time. On mobile the ring is smaller and stays
// centered (X = 0) for every pose so it never flies off the narrow viewport.
const IS_MOBILE = typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches

const BASE   = IS_MOBILE ? 0.26 : 0.40
const HERO_Y = -0.055

const HERO_POSE: Pose = { px: 0, py: HERO_Y, pz: 0, rx: 0, rz: 0, scale: BASE }

// Mobile poses: ring is just a quiet centered ornament on each section.
// Desktop poses: side-biased composition with bigger scale (the editorial look).
const SECTIONS: { trigger: string; pose: Pose }[] = IS_MOBILE
  ? [
      { trigger: '#about',    pose: { px: 0, py: 0,     pz: 0, rx: 0, rz: 0, scale: BASE * 1.1 } },
      { trigger: '#benefits', pose: { px: 0, py: 0,     pz: 0, rx: 0, rz: 0, scale: BASE * 1.2 } },
      { trigger: '#app',      pose: { px: 0, py: 0,     pz: 0, rx: 0, rz: 0, scale: BASE * 1.0 } },
      { trigger: '#buy',      pose: { px: 0, py: -0.12, pz: 0, rx: 0, rz: 0, scale: BASE * 0.9 } }
    ]
  : [
      { trigger: '#about',    pose: { px: +2.8, py: 0,     pz: 0, rx: 0, rz: 0, scale: BASE * 1.6 } },
      { trigger: '#benefits', pose: { px: -1.6, py: 0,     pz: 0, rx: 0, rz: 0, scale: BASE * 2.0 } },
      { trigger: '#app',      pose: { px: +2.4, py: 0,     pz: 0, rx: 0, rz: 0, scale: BASE * 1.3 } },
      { trigger: '#buy',      pose: { px: 0,    py: -0.12, pz: 0, rx: 0, rz: 0, scale: BASE * 0.85 } }
    ]

export default function ScrollScene() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [ringGroup, setRingGroup] = useState<THREE.Group | null>(null)
  const [interactive, setInteractive] = useState(false)
  const [gluedInBuy, setGluedInBuy] = useState(false)
  const groupRef = useRef<THREE.Group | null>(null)

  const onRingRef = (node: THREE.Group | null) => {
    groupRef.current = node
    setRingGroup(node)
  }

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true })
    function raf(time: number) { lenis.raf(time); requestAnimationFrame(raf) }
    requestAnimationFrame(raf)
    lenis.on('scroll', ScrollTrigger.update)

    ;(window as any).__lenis = lenis
    ;(window as any).__ScrollTrigger = ScrollTrigger

    const wrap = wrapRef.current
    if (!wrap) return

    let ctx: any = null

    if (!ringGroup) {
      return () => { lenis.destroy() }
    }

    ;(window as any).__ringGroup = ringGroup

    // Smoothly tween the ring to a target pose with consistent timing.
    // overwrite: true so callbacks from competing triggers don't fight.
    // Duration shortened from 0.9 → 0.7s so fast scrollers see the ring settled
    // by the time the section is on-screen.
    const animateTo = (group: THREE.Group, pose: Pose) => {
      // Static-glue poses snap instantly (no easing) — user explicitly wanted
      // the Buy ring to be "just there, don't move it".
      if (pose.staticGlue) {
        gsap.set(group.position, { x: pose.px, y: pose.py, z: pose.pz, overwrite: true })
        gsap.set(group.scale,    { x: pose.scale, y: pose.scale, z: pose.scale, overwrite: true })
        gsap.set(group.rotation, { x: pose.rx, y: 0, z: pose.rz, overwrite: true })
        return
      }
      gsap.to(group.position, {
        x: pose.px, y: pose.py, z: pose.pz,
        duration: 0.7, ease: 'power3.inOut', overwrite: true
      })
      gsap.to(group.scale, {
        x: pose.scale, y: pose.scale, z: pose.scale,
        duration: 0.7, ease: 'power3.inOut', overwrite: true
      })
      gsap.to(group.rotation, {
        x: pose.rx, z: pose.rz,
        duration: 0.7, ease: 'power3.inOut', overwrite: true
      })
    }

    const setup = (group: THREE.Group) => {
      // Rest at hero pose initially. Ring stays here until first scroll trigger fires.
      gsap.set(group.position, { x: HERO_POSE.px, y: HERO_POSE.py, z: HERO_POSE.pz })
      gsap.set(group.rotation, { x: HERO_POSE.rx, y: 0, z: HERO_POSE.rz })
      gsap.set(group.scale,    { x: HERO_POSE.scale, y: HERO_POSE.scale, z: HERO_POSE.scale })
      gsap.set(wrap,           { opacity: 1, visibility: 'visible' })

      ctx = gsap.context(() => {
        // Per-section callback triggers. Going DOWN past a section's start → enter pose.
        // Going UP back past it → revert to PREVIOUS section's pose (or hero if first).
        // Section-pose triggers — fire callback tweens at top 75% (earlier than
        // before so transition is settled by the time the section is on-screen).
        SECTIONS.forEach((s, i) => {
          ScrollTrigger.create({
            trigger: s.trigger,
            start: 'top 75%',
            onEnter:     () => animateTo(group, s.pose),
            onEnterBack: () => animateTo(group, s.pose),
            onLeaveBack: () => {
              const prev = i === 0 ? HERO_POSE : SECTIONS[i - 1].pose
              animateTo(group, prev)
            }
          })
        })

        // App is at SECTIONS[2]; ring's "rest before exit" pose
        const APP_POSE = SECTIONS[2].pose
        // Buy is at SECTIONS[3]; ring returns here
        // const BUY_POSE = SECTIONS[3].pose

        // Unboxing FADE-OUT — ring disappears for the unboxing/dock corridor.
        ScrollTrigger.create({
          trigger: '#unboxing',
          start: 'top 70%',
          onEnter: () => {
            gsap.to(wrap, { opacity: 0, duration: 0.5, ease: 'power2.in', overwrite: true })
          },
          onLeaveBack: () => {
            gsap.to(wrap, { opacity: 1, duration: 0.5, ease: 'power2.out', overwrite: true })
          }
        })

        // Buy FADE-IN — ring returns at buy, smaller + centered, ambient.
        ScrollTrigger.create({
          trigger: '#buy',
          start: 'top 75%',
          onEnter: () => {
            gsap.to(wrap, { opacity: 1, duration: 0.6, ease: 'power2.out', overwrite: true })
          },
          onLeaveBack: () => {
            gsap.to(wrap, { opacity: 0, duration: 0.5, ease: 'power2.in', overwrite: true })
            // Also restore ring position back to App pose for clean re-entry
            animateTo(group, APP_POSE)
          }
        })

        // Testimonials FINAL exit — fade + shrink (final hide)
        ScrollTrigger.create({
          trigger: '#testimonials',
          start: 'top 70%',
          onEnter: () => {
            gsap.to(wrap, { opacity: 0, duration: 0.5, ease: 'power2.in', overwrite: true })
            gsap.to(group.scale, {
              x: BASE * 0.3, y: BASE * 0.3, z: BASE * 0.3,
              duration: 0.5, ease: 'power2.in', overwrite: true
            })
          },
          onLeaveBack: () => {
            gsap.to(wrap, { opacity: 1, duration: 0.5, ease: 'power2.out', overwrite: true })
            animateTo(group, SECTIONS[3].pose) // back to BUY pose
          }
        })

        // Hard-hide canvas from premium-banner onwards (safety net)
        ScrollTrigger.create({
          trigger: '#premium-banner',
          start: 'top bottom',
          onEnter:    () => gsap.set(wrap, { opacity: 0, visibility: 'hidden' }),
          onLeaveBack:() => gsap.set(wrap, { visibility: 'visible' })
        })

        // Interactive sections — hero AND buy (ring renders + is draggable in both)
        const updateInteractive = () => {
          const hero = document.querySelector('#hero')?.getBoundingClientRect()
          const buy  = document.querySelector('#buy')?.getBoundingClientRect()
          const heroIn = hero && hero.top < window.innerHeight * 0.4 && hero.bottom > window.innerHeight * 0.4
          const buyIn  = buy  && buy.top  < window.innerHeight * 0.4 && buy.bottom  > window.innerHeight * 0.4
          setInteractive(!!(heroIn || buyIn))
          setGluedInBuy(!!buyIn) // ring is glued (no ambient motion) while in #buy
        }
        updateInteractive()
        ScrollTrigger.addEventListener('refresh', updateInteractive)
        lenis.on('scroll', updateInteractive)
      })

      ScrollTrigger.refresh()
    }

    setup(ringGroup)

    return () => {
      ctx?.revert()
      lenis.destroy()
    }
  }, [ringGroup])

  return (
    <div
      ref={wrapRef}
      className={`ring-canvas${interactive ? ' ring-canvas-interactive' : ''}`}
      aria-hidden
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 6.5], fov: 28 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[3, 4, 5]} intensity={1.3} castShadow />
        <directionalLight position={[-3, -2, 2]} intensity={0.4} color="#F4D9D0" />
        <Environment preset="studio" />
        {/* freeDrift=false in the Buy section now. User explicitly wants the
            ring static once scroll has landed there. Drag still works because
            `interactive` (driven by `buyIn`) gates PresentationControls. */}
        <Ring3D ref={onRingRef} spinning={!interactive} freeDrift={false} />
        <ContactShadows position={[0, -1.3, 0]} opacity={0.22} blur={2.6} far={3} />
      </Canvas>
    </div>
  )
}
