import Navbar from '../components/Navbar'
import About from '../components/About'
import { ResearchExperience, ResearchProject } from '../components/Research'
import Publications from '../components/Publications'
import Teaching from '../components/Teaching'
import OtherProjects from '../components/OtherProjects'
import Contact from '../components/Contact'

function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="page-shell">
        <About />
        <ResearchExperience />
        <ResearchProject />
        <Publications />
        <Teaching />
        <OtherProjects />
        <Contact />
      </main>
      <footer className="page-shell">
        <p className="border-t border-board-600/80 py-8 text-sm text-board-200">Last updated December 2026.</p>
      </footer>
    </div>
  )
}

export default Home
