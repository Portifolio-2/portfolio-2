'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { portfolio } from '@/data/portfolio'

const links = [['Home', 'home'], ['About', 'about'], ['Work', 'work'], ['Expertise', 'expertise'], ['Contact', 'contact']] as const

export function Navigation({ inner = false }: { inner?: boolean }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 30)
    update(); window.addEventListener('scroll', update, { passive: true })
    if (inner) return () => window.removeEventListener('scroll', update)
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id) })
    }, { rootMargin: '-25% 0px -65% 0px' })
    links.forEach(([, id]) => { const section = document.getElementById(id); if (section) observer.observe(section) })
    return () => { observer.disconnect(); window.removeEventListener('scroll', update) }
  }, [inner])
  return <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
    <div className="nav-shell">
      <a className="wordmark" href={inner ? '/#home' : '#home'} aria-label="Mohamed Saad, home">MS<span>.</span></a>
      <nav className={`nav-links ${open ? 'is-open' : ''}`} aria-label="Main navigation">
        {links.map(([label, id]) => <a key={id} href={`${inner ? '/' : ''}#${id}`} className={!inner && active === id ? 'active' : ''} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <div className="nav-right"><span className="availability"><i />{portfolio.availability}</span><a className="nav-contact" href={`${inner ? '/' : ''}#contact`}>LET&apos;S TALK <span>↗</span></a></div>
      <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={22} /> : <Menu size={22} />}</button>
    </div>
  </header>
}
