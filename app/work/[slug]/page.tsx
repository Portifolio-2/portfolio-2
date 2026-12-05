import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Navigation } from '@/components/navigation'
import { projects } from '@/data/portfolio'

export function generateStaticParams() { return projects.map(project => ({ slug: project.slug })) }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const project = projects.find(p => p.slug === slug); return { title: project ? `${project.name} | Mohamed Saad` : 'Project | Mohamed Saad', description: project?.summary } }
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = projects.find(p => p.slug === slug)
  if (!project) notFound()
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  return <><Navigation inner /><main className="case-page container"><Link href="/#work" className="back-link"><ArrowLeft size={16} /> ALL PROJECTS</Link><div className="case-top"><p className="overline">CASE STUDY / {project.number} <span>—</span> {project.category}</p><h1>{project.name}<span>.</span></h1><p className="case-summary">{project.summary}</p></div><div className="case-hero">{project.image ? <Image src={project.image} alt={project.imageAlt || ''} fill priority sizes="100vw" className="project-image" /> : <div className="case-abstract"><span>{project.number}</span><div className="abstract-shape" /></div>}<div className="project-visual-top"><span>PROJECT / {project.number}</span><span>MS®</span></div></div><div className="case-meta"><div><span>PROJECT TYPE</span><p>{project.category}</p></div><div><span>MY ROLE</span><p>{project.role}</p></div><div><span>TECHNOLOGIES &amp; FOCUS</span><p>{project.stack.join(' / ')}</p></div>{project.result && <div><span>PROJECT STATISTIC</span><p>{project.result}</p></div>}</div><div className="case-content"><div><p className="overline">01 / THE CHALLENGE</p><h2>THE PROBLEM<br /><em>TO SOLVE.</em></h2></div><p>{project.challenge}</p></div><div className="case-content"><div><p className="overline">02 / THE CONTRIBUTION</p><h2>THOUGHTFUL<br /><em>BY DESIGN.</em></h2></div><ul>{project.contributions.map(item => <li key={item}>{item}</li>)}</ul></div><Link href={`/work/${next.slug}`} className="next-project"><div><span>NEXT PROJECT / {next.number}</span><h2>{next.name}</h2></div><ArrowUpRight size={36} /></Link></main></>
}
