import { Link, Section } from './ui'

const projects = [
  {
    name: 'GoChess',
    description:
      'Full-stack chess puzzle platform with legal-move validation and FEN-based REST APIs (React, Express, Supabase).',
    links: [
      { label: 'Live', href: 'https://chess-puzzle-app-five.vercel.app/' },
      { label: 'Code', href: 'https://github.com/bashirmouri/chess-puzzle-app' },
    ],
  },
  {
    name: 'Aura Bakery',
    description: 'Bilingual (EN/FR) React storefront with a validated cart, WhatsApp checkout, and an AI chatbot.',
    links: [{ label: 'Live', href: 'https://www.aurabakery.shop' }],
  },
]

function OtherProjects() {
  return (
    <Section id="projects" title="Other Projects">
      <ul className="divide-y divide-border border-y border-border">
        {projects.map((project) => (
          <li key={project.name} className="flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
            <p>
              <span className="font-semibold text-foreground">{project.name}</span>
              <span className="text-muted-foreground"> — {project.description}</span>
            </p>
            <p className="flex shrink-0 gap-4 text-sm">
              {project.links.map((link) => (
                <Link key={link.label} href={link.href} aria-label={`${project.name}: ${link.label}`}>
                  {link.label}
                </Link>
              ))}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export default OtherProjects
