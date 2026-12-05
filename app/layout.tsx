import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })
export const metadata: Metadata = {
  title: 'Mohamed Saad | Full-Stack Developer',
  description: 'Mohamed Saad is a full-stack developer combining backend engineering, system design, and thoughtful product experiences.',
  openGraph: { title: 'Mohamed Saad | Full-Stack Developer', description: 'Backend-focused engineering and thoughtful digital products.', type: 'website' },
}
export const viewport: Viewport = { themeColor: '#08090c', colorScheme: 'dark' }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" className="bg-background"><body className={`${geist.variable} ${geistMono.variable} font-sans antialiased`}>{children}</body></html> }
