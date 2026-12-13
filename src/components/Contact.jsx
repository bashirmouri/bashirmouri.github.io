import { Link, Section } from './ui'

const contacts = [
  { label: 'Email', text: 'b.mouri@aui.ma', href: 'mailto:b.mouri@aui.ma' },
  { label: 'GitHub', text: 'github.com/bashirmouri', href: 'https://github.com/bashirmouri' },
  { label: 'LinkedIn', text: 'linkedin.com/in/bashir-mouri', href: 'https://www.linkedin.com/in/bashir-mouri' },
]

function Contact() {
  return (
    <Section id="contact" title="Contact">
      <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-base leading-7">
        {contacts.map((contact) => (
          <div key={contact.label} className="contents">
            <dt className="font-semibold text-board-50">{contact.label}</dt>
            <dd>
              <Link href={contact.href}>{contact.text}</Link>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

export default Contact
