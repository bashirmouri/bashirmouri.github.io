import { Link, Section } from './ui'

const REPO = 'https://github.com/bashirmouri/adv-patch-traffic-signs'

// Newest first.
const items = [
  {
    date: 'Dec 2026',
    text: (
      <>
        Released the <Link href={`${REPO}/blob/main/report/report.pdf`}>technical report</Link> and{' '}
        <Link href={REPO}>code</Link> for Adversarial Patch Attacks on Traffic-Sign Perception.
      </>
    ),
  },
  {
    date: 'Sep 2026',
    text: 'Became President of the WhiteOps Cybersecurity Club (400+ members), which was named Best Educational Club, Fall 2026.',
  },
  {
    date: 'Sep 2026',
    text: 'Returned as a Teaching Lab Assistant at the Center for Teaching & Learning, Al Akhawayn University.',
  },
  {
    date: 'Summer 2026',
    text: 'Research intern at the College of Computing, UM6P (Rabat), with Prof. Meriem Benyahya, on steering-command tampering in automated driving.',
  },
  {
    date: 'Spring 2026',
    text: 'Exchange semester at Hanyang University, Seoul.',
  },
]

function News() {
  return (
    <Section id="news" title="News">
      <ul className="divide-y divide-border border-y border-border">
        {items.map((item, i) => (
          <li key={i} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-4 py-3">
            <span className="pt-0.5 font-mono text-sm text-muted-foreground">{item.date}</span>
            <p>{item.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export default News
