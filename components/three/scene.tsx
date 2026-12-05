'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Suspense, useEffect, useRef } from 'react'
import type { Group } from 'three'

function Frame({ size, depth, angle, color }: { size: number; depth: number; angle: number; color: string }) {
  const bar = .045
  return <group position={[0, 0, depth]} rotation={[0, 0, angle]}>
    {[[-size / 2, 0, bar, size], [size / 2, 0, bar, size], [0, -size / 2, size, bar], [0, size / 2, size, bar]].map(([x, y, w, h], i) => <mesh key={i} position={[x, y, 0]}><boxGeometry args={[w, h, .06]} /><meshStandardMaterial color={color} metalness={.75} roughness={.3} /></mesh>)}
  </group>
}
function Structure() {
  const group = useRef<Group>(null)
  const target = useRef({ x: 0, y: 0, scroll: 0 })
  const { invalidate } = useThree()
  useEffect(() => {
    const move = (event: PointerEvent) => { target.current.x = event.clientX / window.innerWidth - .5; target.current.y = event.clientY / window.innerHeight - .5; invalidate() }
    const scroll = () => { target.current.scroll = Math.min(window.scrollY / window.innerHeight, 1); invalidate() }
    window.addEventListener('pointermove', move, { passive: true }); window.addEventListener('scroll', scroll, { passive: true })
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('scroll', scroll) }
  }, [invalidate])
  useFrame(() => { if (group.current) { group.current.rotation.y = -.18 + target.current.x * .24; group.current.rotation.x = .18 + target.current.y * .16 + target.current.scroll * .1 } })
  return <group ref={group} rotation={[.18, -.18, .1]}>
    <Frame size={3.6} depth={-.4} angle={.22} color="#92949a" />
    <Frame size={3.05} depth={.1} angle={-.09} color="#f4f3ef" />
    <Frame size={2.55} depth={.48} angle={.12} color="#92949a" />
    <mesh position={[-1.48, .65, .35]} rotation={[0, 0, -.12]}><boxGeometry args={[.18, .9, .15]} /><meshStandardMaterial color="#f4f3ef" roughness={.45} /></mesh>
    <mesh position={[1.35, -.7, .55]} rotation={[0, 0, .12]}><boxGeometry args={[.13, .7, .18]} /><meshStandardMaterial color="#f4f3ef" roughness={.45} /></mesh>
    <mesh position={[1.62, -1.3, .2]} rotation={[0, 0, .75]}><boxGeometry args={[.65, .025, .025]} /><meshStandardMaterial color="#ff8a45" emissive="#ff8a45" emissiveIntensity={.3} /></mesh>
  </group>
}
export default function Scene() { return <Canvas frameloop="demand" dpr={[1, 1.5]} camera={{ position: [0, 0, 6], fov: 42 }} gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}><ambientLight intensity={1.5} /><directionalLight position={[3, 4, 5]} intensity={2} /><Suspense fallback={null}><Structure /></Suspense></Canvas> }
