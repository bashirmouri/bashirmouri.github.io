const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Research', href: '#research' },
  { label: 'Publications', href: '#publications' },
  { label: 'Teaching', href: '#teaching' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-board-600/80 bg-board-800/95 backdrop-blur supports-[backdrop-filter]:bg-board-800/85">
      <nav
        aria-label="Main"
        className="page-shell flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
      >
        <a href="#about" className="flex items-center gap-3">
          <img
            src="/bashirlogo.png"
            alt=""
            width="36"
            height="36"
            className="h-9 w-9 rounded-md border border-board-600/80 object-cover"
          />
          <span className="leading-tight">
            <span className="block font-heading text-base font-semibold text-board-50">Bashir Mouri</span>
            <span className="block text-xs font-semibold text-accent-700">
              Security · Machine Learning · Autonomous Systems
            </span>
          </span>
        </a>

        <ul className="-mx-1 flex gap-x-4 overflow-x-auto whitespace-nowrap px-1 text-sm font-semibold sm:gap-x-5">
          {navItems.map((item) => (
            <li key={item.href}>
              <a className="text-board-100 transition-colors hover:text-accent-700" href={item.href}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
