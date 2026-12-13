import { Link, Section } from './ui'

const REPO = 'https://github.com/bashirmouri/adv-patch-traffic-signs'

function Me() {
  return <strong className="font-bold text-board-50">B. Mouri</strong>
}

function Publications() {
  return (
    <Section id="publications" title="Publications & Reports">
      <ol className="space-y-5 text-base leading-7">
        <li>
          <Me />, M. Benyahya.{' '}
          <em>Simulation-based penetration testing of control-command tampering in automated driving.</em> Manuscript
          in preparation, 2026.
        </li>
        <li>
          <Me />. Research internship report, College of Computing, Mohammed VI Polytechnic University (UM6P), 2026.
          Available on request.
        </li>
        <li>
          <Me />. <em>Adversarial Patch Attacks on Traffic-Sign Perception: From Pixels to Driving Behaviour.</em>{' '}
          Technical report, 2026.{' '}
          <span className="whitespace-nowrap">
            [<Link href={`${REPO}/blob/main/report/report.pdf`}>PDF</Link>] [<Link href={REPO}>Code</Link>]
          </span>
        </li>
      </ol>
    </Section>
  )
}

export default Publications
