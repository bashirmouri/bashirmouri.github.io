import { Section, Tags } from './ui'

const interests = [
  'Adversarial machine learning',
  'Security of automated driving systems',
  'Control-command integrity',
  'Threat modeling',
]

const skills =
  'Python, C++, PyTorch, ROS 2, Autoware, adversarial ML (FGSM/PGD, patches, EOT), STRIDE threat modeling, penetration testing, Linux, Docker, Git, React, Node.js, PostgreSQL.'

function About() {
  return (
    <Section id="about" title="About">
      <p className="text-lg leading-8">
        I study the security of machine learning in cyber-physical systems: how attackers can manipulate what an
        automated vehicle perceives and the commands it executes, and how to evaluate defenses against adversaries who
        adapt. I am a final-year B.S. student in Computer Science, with a concentration in Artificial Intelligence, at Al
        Akhawayn University in Ifrane, Morocco (GPA 3.80/4.00, expected May 2027), and I spent Spring 2026 on exchange at
        Hanyang University in Seoul. I am applying to graduate programs for Fall 2027.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-x-6 sm:gap-y-5">
        <h3 className="eyebrow sm:pt-1.5">Interests</h3>
        <Tags items={interests} label="Research interests" />

        <h3 className="eyebrow sm:pt-0.5">Skills</h3>
        <p className="text-sm leading-6 text-muted-foreground">{skills}</p>
      </div>
    </Section>
  )
}

export default About
