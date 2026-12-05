export type Project = {
  slug: string
  number: string
  name: string
  category: string
  role: string
  summary: string
  image?: string
  imageAlt?: string
  stack: string[]
  challenge: string
  contributions: string[]
  result?: string
}

export const portfolio = {
  name: 'Mohamed Saad',
  title: 'Full-Stack Developer',
  positioning: 'Backend-Focused Engineer | UI/UX-Minded Product Builder',
  availability: 'Available for selected projects',
  contact: { email: '', github: '', linkedin: '' },
  metrics: [
    { value: '14', label: 'Completed projects' },
    { value: '1,000+', label: 'Users reached' },
    { value: '60+', label: 'REST API endpoints' },
    { value: '20K+', label: 'Requests per day' },
    { value: '~35%', label: 'Database load reduction' },
  ],
  expertise: [
    { number: '01', title: 'Backend Engineering & Architecture', description: 'The logic, infrastructure, and systems that make products reliable.', skills: ['Node.js', 'Express.js', 'TypeScript', 'REST API Design', 'Authentication & Authorization', 'MongoDB', 'SQL', 'Prisma', 'Redis', 'Docker', 'Scalable Backend Systems'] },
    { number: '02', title: 'Full-Stack Development', description: 'From connected interfaces to complete, maintainable applications.', skills: ['React', 'Next.js', 'JavaScript', 'TypeScript', 'Responsive Interfaces', 'API Integration', 'Component Architecture', 'Performance Optimization'] },
    { number: '03', title: 'Product & UI/UX Thinking', description: 'Thoughtful decisions that connect real user needs with business goals.', skills: ['Figma', 'User Experience', 'Interface Design', 'Product Thinking', 'Business Requirements Analysis', 'Design-to-Development Workflow'] },
  ],
  process: [
    { title: 'Understand', text: 'Understand the business, its users, and the actual problem.' },
    { title: 'Architect', text: 'Plan the technical structure, system logic, and architecture.' },
    { title: 'Design', text: 'Translate requirements into clear and usable experiences.' },
    { title: 'Engineer', text: 'Build maintainable, scalable, and reliable software.' },
    { title: 'Optimize', text: 'Test, refine, measure performance, and improve the final product.' },
  ],
}

export const projects: Project[] = [
  { slug: 'e-mall', number: '01', name: 'E-MALL', category: 'Multi-Vendor E-Commerce Platform', role: 'Product Lead & Team Lead, Frontend Engineering, Backend Contribution, and System Design', summary: 'A digital extension of a physical shopping mall, bringing multiple stores into one unified shopping experience.', image: '/project-mall.png', imageAlt: 'Abstract architectural interpretation of a multi-store digital marketplace', stack: ['Node.js', 'TypeScript', 'Express.js', 'MongoDB', 'Prisma'], challenge: 'Managing multiple independent stores inside one platform while keeping products, carts, orders, permissions, and commercial logic coherent.', contributions: ['Designed a multi-tenant architecture using shopId for store-specific product management.', 'Contributed to grouped shopping carts, per-store order handling, commission-based business logic, role-based authorization, and payment integration.', 'Led product and team direction while contributing to frontend engineering, backend work, and system design.'] },
  { slug: 'eduquest', number: '02', name: 'EDUQUEST', category: 'Educational Technology Platform', role: 'Full-Stack Developer', summary: 'A connected learning platform for students, teachers, and administrators, built around secure assessments and real-time experiences.', image: '/project-edu.png', imageAlt: 'Abstract layered structure representing a connected learning system', stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'WebRTC'], challenge: 'Coordinating secure assessment workflows, user verification, payments, and real-time communication across multiple user roles.', contributions: ['Built with JWT authentication and OTP verification.', 'Integrated Paymob, Socket.IO, WebRTC, and Bull with Redis.', 'Worked on assessment security and anti-cheat mechanisms.'] },
  { slug: 'social-platform', number: '03', name: 'SOCIAL PLATFORM', category: 'Social Networking Application', role: 'Full-Stack Development', summary: 'A full-stack social application designed around user interaction and scalable API-driven functionality.', stack: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST APIs'], challenge: 'Supporting authenticated user interactions through a maintainable, API-driven application.', contributions: ['Implemented JWT and refresh-token authentication.', 'Developed REST APIs and API documentation.'], result: '3,000+ users' },
  { slug: 'saudi-client-projects', number: '04', name: 'SAUDI CLIENT PROJECTS', category: 'Commercial Web Platforms', role: 'Full-Stack Development', summary: 'Selected commercial platforms built for clients in Saudi Arabia, translating business requirements into complete web products.', stack: ['Business Analysis', 'Full-Stack Development', 'Product Thinking'], challenge: 'Translating distinct business requirements into complete, usable web products while respecting client confidentiality.', contributions: ['Worked from business requirements through implementation.', 'Developed commercial web experiences for Saudi clients without disclosing confidential client information.'] },
  { slug: 'lavender', number: '05', name: 'LAVENDER', category: 'UI/UX Design & Business-Oriented Redesign', role: 'UI/UX Design', summary: 'A clothing factory redesign using clearer user experience and visual presentation to support marketing and sales goals.', stack: ['Figma', 'UX Research', 'Interface Design', 'Visual Hierarchy'], challenge: 'Aligning the presentation and experience of a clothing factory with its marketing and sales objectives.', contributions: ['Applied UX research and design thinking to the redesign.', 'Refined interface design and visual hierarchy around business goals.', 'Created design work in Figma, alongside a separate commercial mall design case study.'] },
]
