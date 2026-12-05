import Image from 'next/image'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { HeroVisual } from './three/hero-visual'

export function Hero() {
  return <section id="home" className="hero section-anchor">
    <div className="hero-grid container">
      <div className="hero-copy">
        <div className="eyebrow"><span className="orange-dot" /> INDEPENDENT DEVELOPER <span className="eyebrow-line" /> PORTFOLIO / 2026</div>
        <p className="hero-kicker">FULL-STACK DEVELOPER <span>/</span> BACKEND ENGINEER <span>/</span> PRODUCT THINKER</p>
        <h1>BUILDING<br />DIGITAL<br /><span>EXPERIENCES</span><b>.</b></h1>
        <div className="hero-subrow"><span className="small-cross" aria-hidden="true">+</span><p>I design and engineer scalable digital products, combining robust backend architecture with thoughtful user experiences.</p></div>
        <div className="hero-actions"><a className="button-primary" href="#work">EXPLORE MY WORK <ArrowUpRight size={17} /></a><a className="button-outline" href="#contact">LET&apos;S TALK <ArrowUpRight size={17} /></a></div>
      </div>
      <div className="hero-art" aria-label="Abstract architectural sculpture representing digital engineering">
        <div className="art-top"><span>FIG. 01 / DIGITAL STRUCTURE</span><span>DESIGNED TO EVOLVE</span></div>
        <div className="art-image"><Image src="/hero-structure.png" alt="" fill priority sizes="(max-width: 800px) 100vw, 50vw" className="hero-image" /><HeroVisual /></div>
        <span className="art-label label-one">SYSTEMS <i /></span><span className="art-label label-two"><i /> ARCHITECTURE</span><span className="art-label label-three">ENGINEERING <i /></span>
        <div className="art-bottom"><span>FORM FOLLOWS FUNCTION</span><span>01 — 04</span></div>
      </div>
    </div>
    <div className="hero-foot container"><a href="#about" className="scroll-cue"><span><ArrowDownRight size={15} /></span> SCROLL TO EXPLORE</a><p>ENGINEERING THE DETAILS.<br /><strong>DESIGNING THE EXPERIENCE.</strong></p><span className="hero-index">[ MS / 001 ]</span></div>
  </section>
}
