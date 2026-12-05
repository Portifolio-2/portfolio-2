import type { MetadataRoute } from 'next'
import { projects } from '@/data/portfolio'
export default function sitemap(): MetadataRoute.Sitemap { const base = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, ''); if (!base) return []; return [{ url: base }, ...projects.map(project => ({ url: `${base}/work/${project.slug}` }))] }
