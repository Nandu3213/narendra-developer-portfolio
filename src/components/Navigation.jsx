import { useEffect, useRef, useState } from 'react'
import { Github, Menu, X } from 'lucide-react'
import { profile } from '../data/portfolio'

const destinations = [
  ['work', 'Work'],
  ['about', 'About'],
  ['experience', 'Experience'],
  ['skills', 'Skills'],
  ['logs', 'Logs'],
]

export function Navigation() {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState('')
  const toggle = useRef(null)

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const sections = document.querySelectorAll('main > section[id]')
    const observer = new IntersectionObserver(entries => {
      const active = entries.find(entry => entry.isIntersecting)
      if (active) setCurrent(active.target.id)
    }, { rootMargin: '-16% 0px -68% 0px' })
    sections.forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const desktop = window.matchMedia('(min-width: 760px)')
    function closeAtDesktop(event) {
      if (event.matches) setOpen(false)
    }
    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    desktop.addEventListener('change', closeAtDesktop)
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      desktop.removeEventListener('change', closeAtDesktop)
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [open])

  function visitSection(event, id) {
    if (!open) return
    event.preventDefault()
    setOpen(false)
    window.history.pushState(null, '', `#${id}`)
    const section = document.getElementById(id)
    section?.focus({ preventScroll: true })
    section?.scrollIntoView({ block: 'start' })
  }

  return (
    <header className="site-header">
      <div className="page-shell nav-row">
        <a className="wordmark" href="#top" aria-label="Narendra Medarametla, home" onClick={event => visitSection(event, 'top')}>
          <span className="brand-symbol" aria-hidden="true">NM</span><span>Narendra<span className="wordmark-dot">.</span></span>
        </a>
        <button ref={toggle} className="menu-toggle" type="button" aria-expanded={open} aria-controls="main-nav" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(value => !value)}>
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
        <nav className={`main-nav ${open ? 'is-open' : ''}`} id="main-nav" aria-label="Main navigation">
          {destinations.map(([id, label]) => (
            <a href={`#${id}`} key={id} onClick={event => visitSection(event, id)} aria-current={current === id ? 'location' : undefined}>{label}</a>
          ))}
          <a className="mobile-contact" href="#contact" onClick={event => visitSection(event, 'contact')} aria-current={current === 'contact' ? 'location' : undefined}>Contact</a>
        </nav>
        <div className="nav-actions">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile (opens in a new tab)" className="nav-github"><Github size={18} aria-hidden="true" /></a>
          <a href="#contact" className="nav-contact" aria-current={current === 'contact' ? 'location' : undefined}>Contact</a>
        </div>
      </div>
    </header>
  )
}
