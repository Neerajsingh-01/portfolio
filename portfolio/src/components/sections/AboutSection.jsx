import { useEffect, useRef, useState } from 'react'
import './AboutSection.css'

function AboutSection() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(
    () => typeof window === 'undefined' || !('IntersectionObserver' in window),
  )

  useEffect(() => {
    const section = sectionRef.current

    if (!section) return undefined

    if (!('IntersectionObserver' in window)) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.18 },
    )

    observer.observe(section)

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className={`about-section${isVisible ? ' is-visible' : ''}`}
      id="about"
      aria-labelledby="about-title"
    >
      <div className="about-section__lead">
        <div className="about-section__heading-block">
          <p className="about-section__eyebrow">
            <span aria-hidden="true" />
            About me
          </p>
          <h2 className="about-section__title" id="about-title">
            Learning by making useful things.
          </h2>
        </div>

        <div className="about-section__introduction about-section__reveal">
          <p className="about-section__intro">
            I’m pursuing a BCA, currently in my fifth semester at Graphic Era
            Hill University in Haldwani. I’m interested in software development
            and building practical applications.
          </p>
          <p className="about-section__body">
            I’m curious about new technologies and how they can help solve
            practical problems. Learning, trying ideas, and improving my
            problem-solving skills are all part of the process for me.
          </p>
        </div>
      </div>

      <div className="about-section__details">
        <div className="about-section__education about-section__reveal">
          <p className="about-section__detail-label">Currently studying</p>
          <p className="about-section__education-degree">BCA · 5th semester</p>
          <p className="about-section__education-school">
            Graphic Era Hill University
            <span>Haldwani</span>
          </p>
        </div>

        <div className="about-section__campus about-section__reveal">
          <p className="about-section__detail-label">Around campus</p>
          <p className="about-section__campus-copy">
            I’m Logistic Commander at Tech Geeks Club, after previously being a
            Crew Member, and Vice President of PRATYAY – The Cultural Club at
            GEHU Haldwani.
          </p>
        </div>

        <span className="about-section__detail-mark" aria-hidden="true">
          02
        </span>
      </div>
    </section>
  )
}

export default AboutSection
