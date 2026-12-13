import { Link, Section } from './ui'
import { personalEmail, profileLinks, universityEmail } from '../navigation'

// Until the personal address is set (see navigation.js), only the university one is listed.
const emails = personalEmail
  ? [
      { text: personalEmail, href: `mailto:${personalEmail}` },
      { text: universityEmail, href: `mailto:${universityEmail}`, note: '(university)' },
    ]
  : [{ text: universityEmail, href: `mailto:${universityEmail}` }]

const contacts = [
  { label: 'Email', links: emails },
  { label: 'GitHub', links: [{ text: 'github.com/bashirmouri', href: profileLinks.github }] },
  { label: 'LinkedIn', links: [{ text: 'linkedin.com/in/bashir-mouri', href: profileLinks.linkedin }] },
]

function Contact() {
  return (
    <Section id="contact" title="Contact">
      <dl className="grid grid-cols-[6rem_minmax(0,1fr)] gap-y-3">
        {contacts.map((contact) => (
          <div key={contact.label} className="contents">
            <dt className="eyebrow pt-1">{contact.label}</dt>
            <dd className="min-w-0 break-words">
              {contact.links.map((link) => (
                <span key={link.href} className="block">
                  <Link href={link.href}>{link.text}</Link>
                  {link.note && <span className="text-muted-foreground"> {link.note}</span>}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

export default Contact
