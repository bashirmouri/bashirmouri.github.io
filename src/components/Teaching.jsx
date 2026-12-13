import { Entry, Section } from './ui'

function Teaching() {
  return (
    <Section id="teaching" title="Teaching & Leadership">
      <div className="space-y-10">
        <Entry
          title="Teaching Lab Assistant"
          date="Sep 2026 – present · Sep – Dec 2024"
          org="Center for Teaching & Learning, Al Akhawayn University"
        >
          <p>
            Support 100+ undergraduate students in introductory programming labs, helping with Python and C
            programming, debugging, and core computing concepts.
          </p>
        </Entry>

        <Entry
          title="President, WhiteOps Cybersecurity Club"
          date="Sep 2026 – present"
          org="Al Akhawayn University · previously General Secretary (Sep – Dec 2025)"
        >
          <p>
            Lead a club of 400+ members. Organized penetration-testing bootcamps and a capture-the-flag (CTF)
            competition with 1337 Coding School. Named Best Educational Club, Fall 2026.
          </p>
        </Entry>
      </div>
    </Section>
  )
}

export default Teaching
