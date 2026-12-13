import { ButtonLink } from './ui'
import { navItems, profileLinks } from '../navigation'

// Identity, links and section nav. Sticky on large screens; on small screens it is
// the intro block at the top of the page (its nav moves to MobileHeader).
function Sidebar({ active }) {
  return (
    <aside
      aria-label="Profile"
      className="pt-8 sm:pt-10 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:overflow-y-auto lg:pb-14 lg:pt-16"
    >
      <div className="motion-safe:animate-fade-in-up">
        {/* TODO(headshot): add the photo as public/headshot.jpg (224×224 px, under ~60 KB), then
            replace the monogram tile below with:
        <img
          src="/headshot.jpg"
          width="224"
          height="224"
          alt="Portrait of Bashir Mouri"
          className="h-28 w-28 rounded-card object-cover"
        />
        */}
        <div
          aria-hidden="true"
          className="flex h-12 w-12 items-center justify-center rounded-card bg-primary font-mono text-lg font-semibold text-primary-foreground"
        >
          BM
        </div>

        <h1 className="mt-5 text-3xl sm:text-4xl lg:text-3xl">Bashir Mouri</h1>
        {/* Each part stays on one line, so a wrap never starts a line with a separator. */}
        <p className="mt-2 font-mono text-xs font-medium leading-5 text-accent-strong">
          <span className="whitespace-nowrap">Security ·</span>{' '}
          <span className="whitespace-nowrap">Machine Learning ·</span>{' '}
          <span className="whitespace-nowrap">Autonomous Systems</span>
        </p>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">
          B.S. Computer Science (AI)
          <br />
          Al Akhawayn University
        </p>
        <p className="mt-4 inline-flex items-start gap-2.5 rounded-lg border border-border bg-surface px-3 py-2 text-xs leading-5">
          <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" />
          <span>
            <span className="block font-medium text-foreground">Applying to graduate programs</span>
            <span className="block text-muted-foreground">Fall 2027</span>
          </span>
        </p>

        <div className="mt-6 grid gap-2 sm:max-w-sm lg:max-w-none">
          <ButtonLink href={profileLinks.cv} variant="primary" block>
            CV (PDF)
          </ButtonLink>
          <div className="grid grid-cols-3 gap-2">
            <ButtonLink href={profileLinks.github}>GitHub</ButtonLink>
            <ButtonLink href={profileLinks.linkedin}>LinkedIn</ButtonLink>
            <ButtonLink href={profileLinks.email}>Email</ButtonLink>
          </div>
        </div>
      </div>

      <nav aria-label="Sections" className="mt-10 hidden lg:block">
        <ul className="border-l border-border">
          {navItems.map((item) => {
            const isActive = item.sections.includes(active)
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`-ml-px flex min-h-9 items-center border-l-2 pl-4 text-sm transition-colors duration-150 ${
                    isActive
                      ? 'border-accent font-semibold text-foreground'
                      : 'border-transparent text-muted-foreground hover:border-border-strong hover:text-foreground'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>

      <p className="hidden pt-10 text-xs text-muted-foreground lg:block">Last updated December 2026</p>
    </aside>
  )
}

export default Sidebar
