'use client'

import dynamic from 'next/dynamic'
import { Component, useEffect, useState, type ReactNode } from 'react'
import { motion } from 'motion/react'

const Scene = dynamic(() => import('./scene'), { ssr: false, loading: () => null })
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? null : this.props.children }
}
export function HeroVisual() {
  const [enabled, setEnabled] = useState(false)
  useEffect(() => {
    const media = window.matchMedia('(min-width: 769px) and (prefers-reduced-motion: no-preference)')
    const update = () => {
      if (!media.matches) { setEnabled(false); return }
      try {
        const canvas = document.createElement('canvas')
        const context = canvas.getContext('webgl2') || canvas.getContext('webgl')
        const supported = !!context
        context?.getExtension('WEBGL_lose_context')?.loseContext()
        setEnabled(supported)
      } catch { setEnabled(false) }
    }
    update(); media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  if (!enabled) return null
  return <motion.div className="scene-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }} aria-hidden="true"><SceneBoundary><Scene /></SceneBoundary></motion.div>
}
