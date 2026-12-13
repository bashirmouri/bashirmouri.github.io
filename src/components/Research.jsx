import { Bullets, ButtonLink, Card, EntryHeader, Figure, Link, Section, StatGrid, Tags } from './ui'
import { primaryEmail } from '../navigation'

const REPO = 'https://github.com/bashirmouri/adv-patch-traffic-signs'
const REPORT = `${REPO}/blob/main/report/report.pdf`
const FIGURE = '/figures/adv-patch-fig2.png'

export function ResearchExperience() {
  return (
    <Section id="research" title="Research Experience">
      <Card>
        <EntryHeader
          title="Research Intern, College of Computing, Mohammed VI Polytechnic University (UM6P)"
          date="Summer 2026"
          meta="Rabat, Morocco · Supervisor: Prof. Meriem Benyahya"
        />

        <p className="mt-5 font-semibold text-foreground">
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
              'Trajectory deviation grew with attack magnitude and outlasted the attack.',
            ]}
          />
        </div>

        <div className="mt-6">
          <StatGrid
            label="Internship results"
            stats={[
              { value: '25', label: 'Simulated drives' },
              { value: '4', label: 'Steering-bias levels' },
              { value: '1.55 m', label: 'Maximum trajectory deviation' },
              { value: '86–99%', label: 'of post-attack positions still off the baseline path' },
            ]}
          />
        </div>

        {/* TODO(trajectory plot): add the plot to public/figures/ (e.g. um6p-trajectory.png), set its
            path and its pixel width and height below, then uncomment this block.
        <div className="mt-6">
          <Figure
            src="/figures/um6p-trajectory.png"
            width="TODO"
            height="TODO"
            alt="Simulated vehicle path with and without a steering-bias attack"
          >
            Simulated vehicle path with and without a steering-bias attack injected after Autoware&rsquo;s Vehicle
            Command Gate. The deviation persists after the attack ends.
          </Figure>
        </div>
        */}

        <p className="mt-6 text-sm leading-6 text-muted-foreground">
          Manuscript in preparation with Prof. Benyahya. Internship report available on request (
          <Link href={`mailto:${primaryEmail}?subject=UM6P%20internship%20report`}>{primaryEmail}</Link>).
        </p>
      </Card>
    </Section>
  )
}

export function ResearchProject() {
  return (
    <Section id="research-project" title="Research Project">
      <Card>
        <EntryHeader title="Adversarial Patch Attacks on Traffic-Sign Perception" date="2026" meta="Independent project" />

        <p className="mt-5">
          Universal adversarial patches against a GTSRB traffic-sign classifier (ResNet-18), evaluated against adaptive
          attackers and in a closed-loop driving simulator, not only by classifier accuracy. All experiments are digital
          and simulated.
        </p>

        <div className="mt-6">
          <StatGrid
            label="Key results"
            stats={[
              { value: '68%', label: 'Unseen views where a 10% patch makes Stop read as “Speed limit 80 km/h”' },
              { value: '11% → 39%', label: 'Patch success against adversarial training, once the attack adapts' },
              { value: '93% vs 0.7%', label: 'Simulated approaches that ran the stop line, with vs without the patch' },
            ]}
          />
        </div>

        <p className="mt-6">
          Adversarial training looked effective until the attack adapted, and it cost accuracy: the defended model
          misread 11% of clean Stop signs. Hypotheses were pre-registered, and every figure and table reproduces from
          the raw results with one command.
        </p>

        <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <Tags items={['PyTorch', 'torchvision', 'GTSRB']} label="Tools" />
          <div className="flex flex-wrap gap-2">
            <ButtonLink href={REPORT} variant="primary">
              Technical report (PDF)
            </ButtonLink>
            <ButtonLink href={REPO}>Code on GitHub</ButtonLink>
          </div>
        </div>

        <div className="mt-8">
          <Figure
            src={FIGURE}
            width="1468"
            height="1229"
            alt="Grid of held-out Stop-sign images. Without a patch, all six are classified as Stop. With 2% and 5% patches, most are still Stop. With a 10% patch, four of six are classified as Speed 80, and with a 15% patch, all six are."
          >
            Universal patches covering 2–15% of the image on held-out Stop signs under random viewing conditions.
            Labels show the classifier&rsquo;s prediction; ✓ marks the attacker&rsquo;s target, Speed limit 80. Fig. 2
            of the <Link href={REPORT}>technical report</Link>; select the image to enlarge.
          </Figure>
        </div>
      </Card>
    </Section>
  )
}
