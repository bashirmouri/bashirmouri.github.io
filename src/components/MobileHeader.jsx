import { useEffect, useRef, useState } from 'react'
import { navItems } from '../navigation'

// Sticky header with a disclosure menu, shown below the lg breakpoint.
// The button reports its state with aria-expanded; Escape closes the menu and
// returns focus to the button; a tap outside or on a link closes it.
function MobileHeader({ active }) {
  const [open, setOpen] = useState(false)
  const [pastIntro, setPastIntro] = useState(false)
  const buttonRef = useRef(null)
  const menuRef = useRef(null)

  // The intro block already shows the name at the top of the page, so the header
  // shows it only once the intro has scrolled away.
  useEffect(() => {
    const onScroll = () => setPastIntro(window.scrollY > 240)
    const initial = setTimeout(onScroll, 0)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      clearTimeout(initial)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    if (!open) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    const onPointerDown = (event) => {
      if (!menuRef.current?.contains(event.target) && !buttonRef.current?.contains(event.target)) setOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur lg:hidden">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#about"
          className={`min-w-0 rounded-sm transition-[opacity,visibility] duration-200 ${
            pastIntro || open ? 'visible opacity-100' : 'invisible opacity-0'
          }`}
        >
          <span className="block truncate text-sm font-semibold text-foreground">Bashir Mouri</span>
          <span className="block truncate text-xs text-muted-foreground">
            Security · Machine Learning · Autonomous Systems
          </span>
        </a>

        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
          className="-mr-2 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-foreground transition-colors duration-150 hover:bg-surface-muted"
        >
          <span className="sr-only">Menu</span>
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      <nav id="mobile-menu" ref={menuRef} aria-label="Sections" hidden={!open} className="border-t border-border bg-background shadow-card">
        <ul className="mx-auto max-w-6xl px-3 py-2 sm:px-6">
          {navItems.map((item) => {
            const isActive = item.sections.includes(active)
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setOpen(false)}
                  className={`flex min-h-11 items-center rounded-lg px-2 transition-colors duration-150 ${
                    isActive ? 'bg-surface-muted font-semibold text-foreground' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}

export default MobileHeader
