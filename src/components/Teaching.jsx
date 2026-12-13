import { EntryHeader, Section } from './ui'

const entries = [
  {
    title: 'Teaching Lab Assistant',
    date: 'Sep 2026 – present · Sep – Dec 2024',
    meta: 'Center for Teaching & Learning, Al Akhawayn University',
    text: 'Support 100+ undergraduate students in introductory programming labs, helping with Python and C programming, debugging, and core computing concepts.',
  },
  {
    title: 'President, WhiteOps Cybersecurity Club',
    date: 'Sep 2026 – present',
    meta: 'Al Akhawayn University · previously General Secretary (Sep – Dec 2025)',
    text: 'Lead a club of 400+ members. Organized penetration-testing bootcamps and a capture-the-flag (CTF) competition with 1337 Coding School. Named Best Educational Club, Fall 2026.',
  },
]

function Teaching() {
  return (
    <Section id="teaching" title="Teaching & Leadership">
      <div className="divide-y divide-border border-y border-border">
        {entries.map((entry) => (
          <article key={entry.title} className="py-6">
            <EntryHeader title={entry.title} date={entry.date} meta={entry.meta} />
            <p className="mt-3">{entry.text}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}

export default Teaching
