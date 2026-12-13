import MobileHeader from '../components/MobileHeader'
import Sidebar from '../components/Sidebar'
import About from '../components/About'
import News from '../components/News'
import { ResearchExperience, ResearchProject } from '../components/Research'
import Publications from '../components/Publications'
import Teaching from '../components/Teaching'
import OtherProjects from '../components/OtherProjects'
import Contact from '../components/Contact'
import { sectionIds } from '../navigation'
import { useActiveSection } from '../useActiveSection'

function Home() {
  const active = useActiveSection(sectionIds)

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <MobileHeader active={active} />

      <div className="mx-auto max-w-6xl px-5 sm:px-8 min-[1440px]:ml-36 lg:grid lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16 xl:gap-24">
        <Sidebar active={active} />

        <div className="min-w-0 max-w-3xl lg:py-4">
          <main id="main" tabIndex={-1} className="focus:outline-none">
            <About />
            <News />
            <ResearchExperience />
            <ResearchProject />
            <Publications />
            <Teaching />
            <OtherProjects />
            <Contact />
          </main>
          <footer className="border-t border-border py-8 text-sm text-muted-foreground lg:hidden">
            Last updated December 2026.
          </footer>
          <div aria-hidden="true" className="hidden h-16 lg:block" />
        </div>
      </div>
    </>
  )
}

export default Home
