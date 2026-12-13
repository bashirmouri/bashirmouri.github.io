import { useEffect, useState } from 'react'

// Returns the id of the section currently being read: the last one whose top has
// passed 30% of the viewport height, or the last section at the bottom of the page.
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    // A handful of layout reads per scroll event: cheap enough to run directly,
    // and React skips the re-render when the active section is unchanged.
    // After a click on an in-page link, show that section as active until the
    // scroll it starts has finished (sections near the bottom of the page can't
    // reach the top of the viewport, so position alone would pick another one).
    let locked = false
    let unlockTimer = 0
    const unlock = () => {
      locked = false
      clearTimeout(unlockTimer)
    }

    const onClick = (event) => {
      const link = event.target.closest?.('a[href^="#"]')
      const id = link?.getAttribute('href').slice(1)
      if (!ids.includes(id)) return
      setActive(id)
      locked = true
      clearTimeout(unlockTimer)
      unlockTimer = setTimeout(unlock, 1500) // fallback where scrollend is unsupported
    }

    const update = () => {
      if (locked) return
      // Sections near the end of the page can't scroll up to the 30% line, so over the
      // last 70% of a viewport of scrolling the line moves down to the viewport's bottom
      // edge, and each of those sections is highlighted in turn instead of being skipped.
      const vh = window.innerHeight
      const remaining = document.documentElement.scrollHeight - (vh + window.scrollY)
      const line = vh * 0.3 + Math.max(0, vh * 0.7 - remaining)
      let current = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      setActive(atBottom ? ids[ids.length - 1] : current)
    }

    const initial = setTimeout(update, 0) // e.g. the page was opened at #publications
    document.addEventListener('click', onClick)
    window.addEventListener('scrollend', unlock)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      clearTimeout(initial)
      clearTimeout(unlockTimer)
      document.removeEventListener('click', onClick)
      window.removeEventListener('scrollend', unlock)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [ids])

  return active
}
