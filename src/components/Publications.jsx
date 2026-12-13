import { Link, Section } from './ui'

const REPO = 'https://github.com/bashirmouri/adv-patch-traffic-signs'

function Me() {
  return <strong className="font-semibold text-foreground">B. Mouri</strong>
}

const entries = [
  {
    body: (
      <>
        <Me />, M. Benyahya.{' '}
        <em>Simulation-based penetration testing of control-command tampering in automated driving.</em>
      </>
    ),
    venue: 'Manuscript in preparation, 2026.',
  },
  {
    body: (
      <>
        <Me />. Research internship report, College of Computing, Mohammed VI Polytechnic University (UM6P).
      </>
    ),
    venue: '2026. Available on request.',
  },
  {
    body: (
      <>
        <Me />. <em>Adversarial Patch Attacks on Traffic-Sign Perception: From Pixels to Driving Behaviour.</em>
      </>
    ),
    venue: 'Technical report, 2026.',
    links: [
      { label: 'PDF', href: `${REPO}/blob/main/report/report.pdf` },
      { label: 'Code', href: REPO },
    ],
  },
]

function Publications() {
  return (
    <Section id="publications" title="Publications & Reports">
      <ol className="divide-y divide-border border-y border-border">
        {entries.map((entry, i) => (
          <li key={i} className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-2 py-5">
            <span aria-hidden="true" className="pt-0.5 font-mono text-sm text-muted-foreground">
              [{i + 1}]
            </span>
            <div>
              <p>{entry.body}</p>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                {entry.venue}
                {entry.links?.map((link) => (
                  <span key={link.label}>
                    {' '}
                    [<Link href={link.href}>{link.label}</Link>]
                  </span>
                ))}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export default Publications
