import { useEffect, useRef, useState } from 'react'
import './ExperienceSection.css'

function ExperienceSection() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(
    () => typeof window === 'undefined' || !('IntersectionObserver' in window),
  )

  useEffect(() => {
    const section = sectionRef.current

    if (!section || !('IntersectionObserver' in window)) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.12 },
    )

    observer.observe(section)

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className={`experience-section${isVisible ? ' is-visible' : ''}`}
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className="experience-section__heading">
        <p className="experience-section__eyebrow">
          <span aria-hidden="true" />
          Experience &amp; Leadership
        </p>
        <h2 className="experience-section__title" id="experience-title">
          Campus communities, meaningful roles.
        </h2>
      </div>

      <div className="experience-section__grid">
        <article className="experience-card experience-card--tech experience-section__reveal">
          <header className="experience-card__header">
            <p className="experience-card__organization-label">GEHU Haldwani</p>
            <h3 className="experience-card__organization">Tech Geeks Club</h3>
          </header>

          <div
            className="experience-card__progression"
            role="group"
            aria-label="Role progression: Crew Member, then Logistic Commander"
          >
            <div className="experience-card__role">
              <span className="experience-card__role-label">Previous role</span>
              <span className="experience-card__role-name">Crew Member</span>
            </div>
            <span className="experience-card__progression-arrow" aria-hidden="true">
              →
            </span>
            <div className="experience-card__role experience-card__role--current">
              <span className="experience-card__role-label">Current role</span>
              <span className="experience-card__role-name">
                Logistic Commander
              </span>
            </div>
          </div>

          <aside className="experience-event" aria-labelledby="watch-the-code-title">
            <div className="experience-event__topline">
              <span className="experience-event__index" aria-hidden="true">
                Event detail
              </span>
              <span className="experience-event__symbol" aria-hidden="true">
                ↗
              </span>
            </div>
            <h4 className="experience-event__title" id="watch-the-code-title">
              WATCH THE CODE
            </h4>
            <p className="experience-event__description">
              Helped organize this 24-hour national-level hackathon.
            </p>
            <dl className="experience-event__facts">
              <div>
                <dt>Theme</dt>
                <dd>Pokémon</dd>
              </div>
              <div>
                <dt>Participation</dt>
                <dd>25 teams from different states</dd>
              </div>
            </dl>
          </aside>
        </article>

        <article className="experience-card experience-card--pratyay experience-section__reveal">
          <p className="experience-card__organization-label">GEHU Haldwani</p>
          <h3 className="experience-card__organization">
            PRATYAY <span>– The Cultural Club</span>
          </h3>
          <div className="experience-card__current-role">
            <span className="experience-card__role-label">Current role</span>
            <p className="experience-card__role-name">Vice President</p>
          </div>
          <span className="experience-card__ornament" aria-hidden="true">
            P.
          </span>
        </article>
      </div>
    </section>
  )
}

export default ExperienceSection
