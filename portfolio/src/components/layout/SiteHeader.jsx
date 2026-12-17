import { useEffect, useRef, useState } from 'react'
import './SiteHeader.css'

const navigationItems = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Achievements', id: 'achievements' },
  { label: 'Contact', id: 'contact' },
]

function SiteHeader() {
  const [activeSection, setActiveSection] = useState('home')
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const menuButtonRef = useRef(null)

  useEffect(() => {
    const sections = navigationItems
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean)

    if (sections.length === 0 || !('IntersectionObserver' in window)) {
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (first, second) =>
              first.boundingClientRect.top - second.boundingClientRect.top,
          )

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id)
        }
      },
      {
        rootMargin: '-24% 0px -60% 0px',
        threshold: 0,
      },
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const updateScrolledState = () => {
      setIsScrolled(window.scrollY > 12)
    }

    updateScrolledState()
    window.addEventListener('scroll', updateScrolledState, { passive: true })

    return () => window.removeEventListener('scroll', updateScrolledState)
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return undefined

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [isMenuOpen])

  const closeMenu = () => setIsMenuOpen(false)
  const headerClassName = [
    'site-header',
    isScrolled && 'site-header--scrolled',
    isMenuOpen && 'site-header--menu-open',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <header className={headerClassName}>
      <div className="site-header__inner">
        <a className="site-header__wordmark" href="#home" onClick={closeMenu}>
          <span className="site-header__wordmark-name">Portfolio</span>
          <span className="site-header__wordmark-mark" aria-hidden="true">
            .
          </span>
          <span className="site-header__wordmark-note">Personal site</span>
        </a>

        <button
          ref={menuButtonRef}
          className="site-header__menu-button"
          type="button"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="site-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span className="site-header__menu-icon" aria-hidden="true">
            <span />
            <span />
          </span>
        </button>

        <nav
          className={`site-header__nav${isMenuOpen ? ' site-header__nav--open' : ''}`}
          id="site-navigation"
          aria-label="Main navigation"
        >
          <ul className="site-header__nav-list">
            {navigationItems.map(({ label, id }) => (
              <li key={id}>
                <a
                  className={`site-header__nav-link${activeSection === id ? ' is-active' : ''}${id === 'contact' ? ' site-header__nav-link--mobile-contact' : ''}`}
                  href={`#${id}`}
                  aria-current={activeSection === id ? 'location' : undefined}
                  onClick={closeMenu}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          className="site-header__contact-button"
          href="#contact"
          onClick={closeMenu}
        >
          <span>Contact</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  )
}

export default SiteHeader
