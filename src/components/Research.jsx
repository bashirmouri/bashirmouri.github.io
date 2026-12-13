import { Bullets, Entry, Link, Section } from './ui'

const REPO = 'https://github.com/bashirmouri/adv-patch-traffic-signs'
const REPORT = `${REPO}/blob/main/report/report.pdf`

export function ResearchExperience() {
  return (
    <Section id="research" title="Research Experience">
      <Entry
        title="Research Intern"
        date="Summer 2026"
        org="College of Computing, Mohammed VI Polytechnic University (UM6P), Rabat, Morocco · Supervisor: Prof. Meriem Benyahya"
      >
        <p className="font-semibold text-board-50">
          Simulation-based penetration testing of steering-command tampering after Autoware&rsquo;s Vehicle Command Gate
        </p>
        <div className="mt-3">
          <Bullets
            items={[
              'Built a STRIDE threat model of the automated-driving control-command path.',
              <>
                Developed a C++ ROS 2 injector that tampers with steering commands after Autoware&rsquo;s Vehicle
                Command Gate.
              </>,
              'Ran 25 simulated drives across four bias levels. Trajectory deviation grew with attack magnitude, reaching 1.55 m, and outlasted the attack: 86–99% of post-attack positions stayed displaced from the baseline trajectory.',
            ]}
          />
        </div>
        <p className="mt-4 text-sm leading-6">
          Manuscript in preparation with Prof. Benyahya. Internship report available on request (
          <Link href="mailto:b.mouri@aui.ma?subject=UM6P%20internship%20report">b.mouri@aui.ma</Link>).
        </p>
      </Entry>
    </Section>
  )
}

export function ResearchProject() {
  return (
    <Section id="research-project" title="Research Project">
      <Entry title="Adversarial Patch Attacks on Traffic-Sign Perception" date="2026" org="Independent project">
        <p>
          Universal adversarial patches against a GTSRB traffic-sign classifier (ResNet-18), evaluated against adaptive
          attackers and in a closed-loop driving simulator, not only by classifier accuracy. All experiments are digital
          and simulated.
        </p>
        <div className="mt-3">
          <Bullets
            items={[
              <>
                A patch covering 10% of the sign made the classifier read Stop as &ldquo;Speed limit 80 km/h&rdquo; in
                68% of unseen views.
              </>,
              'Adversarial training looked effective, cutting patch success to 11%, until an adaptive attack raised it to 39%. The defended model also misread 11% of clean Stop signs.',
              'In a closed-loop simulator, the car ran the stop line in 93% of approaches with the patch, versus 0.7% without it.',
              'Hypotheses were pre-registered, and every figure and table reproduces from the raw results with one command.',
            ]}
          />
        </div>

        <p className="mt-4 text-sm leading-6">
          <span className="font-semibold text-board-50">Tools: </span>PyTorch, torchvision, GTSRB
        </p>
        <p className="mt-4 flex flex-wrap gap-3">
          <Link href={REPORT} className="btn btn-primary">
            Technical report (PDF)
          </Link>
          <Link href={REPO} className="btn btn-secondary">
            Code on GitHub
          </Link>
        </p>

        <figure className="mt-8 rounded-xl border border-board-600/80 bg-white p-3 sm:p-4">
          <img
            src="/figures/adv-patch-fig2.png"
            width="1468"
            height="1229"
            loading="lazy"
            className="h-auto w-full"
            alt="Grid of held-out Stop-sign images. Without a patch, all six are classified as Stop. With 2% and 5% patches, most are still Stop. With a 10% patch, four of six are classified as Speed 80, and with a 15% patch, all six are."
          />
          <figcaption className="mt-3 text-sm leading-6 text-board-200">
            Universal patches covering 2–15% of the image on held-out Stop signs under random viewing conditions.
            Labels show the classifier&rsquo;s prediction; ✓ marks the attacker&rsquo;s target, Speed limit 80. (Fig. 2
            of the <Link href={REPORT}>technical report</Link>.)
          </figcaption>
        </figure>
      </Entry>
    </Section>
  )
}
