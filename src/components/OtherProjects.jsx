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
      <ul className="space-y-3 text-base leading-7">
        {projects.map((project) => (
          <li key={project.name}>
            <span className="font-semibold text-board-50">{project.name}</span> — {project.description}{' '}
            <span className="whitespace-nowrap">
              {project.links.map((link) => (
                <span key={link.label}>
                  [<Link href={link.href}>{link.label}</Link>]{' '}
                </span>
              ))}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export default OtherProjects
