import { Navigation } from '@/components/navigation'
import { Hero } from '@/components/hero'
import { About, Contact, Expertise, Metrics, Process, Work } from '@/components/portfolio-sections'
import { ScrollEffects } from '@/components/scroll-effects'

export default function Page() {
  return <><Navigation /><main><Hero /><Metrics /><About /><Work /><Expertise /><Process /><Contact /></main><ScrollEffects /></>
}
