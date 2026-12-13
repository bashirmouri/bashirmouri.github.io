import { Link, Section } from './ui'
import { profileLinks } from '../navigation'

const contacts = [
  { label: 'Email', text: 'b.mouri@aui.ma', href: profileLinks.email },
  { label: 'GitHub', text: 'github.com/bashirmouri', href: profileLinks.github },
  { label: 'LinkedIn', text: 'linkedin.com/in/bashir-mouri', href: profileLinks.linkedin },
]

function Contact() {
  return (
    <Section id="contact" title="Contact">
      <dl className="grid grid-cols-[6rem_minmax(0,1fr)] gap-y-3">
        {contacts.map((contact) => (
          <div key={contact.label} className="contents">
            <dt className="eyebrow pt-1">{contact.label}</dt>
            <dd className="min-w-0 break-words">
              <Link href={contact.href}>{contact.text}</Link>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

export default Contact
