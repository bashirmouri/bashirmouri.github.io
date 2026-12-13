import { Link } from './ui'

const links = [
  { label: 'CV (PDF)', href: '/cv.pdf', primary: true },
  { label: 'GitHub', href: 'https://github.com/bashirmouri' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/bashir-mouri' },
  { label: 'Email', href: 'mailto:b.mouri@aui.ma' },
]

const skills =
  'Python, C++, PyTorch, ROS 2, Autoware, adversarial ML (FGSM/PGD, patches, EOT), STRIDE threat modeling, penetration testing, Linux, Docker, Git, React, Node.js, PostgreSQL.'

function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-28 py-12 sm:scroll-mt-24 sm:py-16">
      <h1 id="about-title" className="text-4xl font-bold sm:text-5xl">
        Bashir Mouri
      </h1>
      <p className="mt-3 text-base font-semibold text-accent-700 sm:text-lg">
        Security of machine learning in cyber-physical systems
      </p>

      <div className="mt-6 space-y-4 text-base leading-7 sm:text-lg sm:leading-8">
        <p>
          I am a final-year B.S. student in Computer Science, with a concentration in Artificial Intelligence, at Al
          Akhawayn University in Ifrane, Morocco (GPA 3.80/4.00, expected May 2027), and I spent Spring 2026 on exchange
          at Hanyang University in Seoul. My research interest is the security of machine learning in cyber-physical
          systems: I evaluate attacks and defenses by their effect on the whole system, such as whether a vehicle still
          stops at a sign or holds its lane, not only by model accuracy. I am applying to PhD programs for Fall 2027.
        </p>
      </div>

      <ul className="mt-8 flex flex-wrap gap-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className={`btn ${link.primary ? 'btn-primary' : 'btn-secondary'}`}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      <p className="mt-8 text-sm leading-6">
        <span className="font-semibold text-board-50">Skills: </span>
        {skills}
      </p>
    </section>
  )
}

export default About
