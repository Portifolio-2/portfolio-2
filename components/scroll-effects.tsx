'use client'
import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function ScrollEffects() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce), (max-width: 768px)').matches) return
    gsap.registerPlugin(ScrollTrigger)
    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.section-heading, .work-intro, .process-header').forEach((element) => {
        gsap.from(element, { y: 18, opacity: .5, duration: .7, ease: 'power2.out', scrollTrigger: { trigger: element, start: 'top 92%', once: true } })
      })
      gsap.from('.metric strong', { y: 12, opacity: .4, stagger: .06, duration: .6, scrollTrigger: { trigger: '.metrics', start: 'top 95%', once: true } })
    })
    return () => context.revert()
  }, [])
  return null
}
