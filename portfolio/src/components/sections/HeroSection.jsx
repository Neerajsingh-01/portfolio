import './HeroSection.css'

function HeroSection() {
  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="hero-section__copy">
        <p className="hero-section__eyebrow">
          <span aria-hidden="true" />
          Hello, I’m
        </p>

        <h1 className="hero-section__title" id="hero-title">
          <span>Neeraj</span>
          <span>Singh</span>
        </h1>

        <p className="hero-section__intro">
          I’m a BCA student at Graphic Era Hill University in Haldwani,
          currently in my fifth semester.
        </p>

        <p className="hero-section__supporting">
          I’m interested in software development and building practical
          projects. Learning by making things and working through problems is
          helping me grow my skills.
        </p>

        <div className="hero-section__education">
          <span className="hero-section__education-marker" aria-hidden="true" />
          <p>
            <span className="hero-section__education-label">Currently studying</span>
            <span className="hero-section__education-detail">
              BCA · 5th semester
            </span>
          </p>
        </div>
      </div>

      <div className="hero-section__visual">
        <div
          className="hero-section__portrait-frame"
          role="img"
          aria-label="Abstract placeholder for a future portrait"
        >
          {/* Replace this abstract artwork with an image using the same frame class when a portrait is available. */}
          <div className="hero-section__abstract" aria-hidden="true">
            <span className="hero-section__abstract-orbit" />
            <span className="hero-section__abstract-disc" />
            <span className="hero-section__abstract-panel" />
            <span className="hero-section__abstract-accent" />
            <span className="hero-section__abstract-line" />
          </div>
        </div>
        <p className="hero-section__visual-caption">
          <span aria-hidden="true">01</span>
          A work in progress, by design.
        </p>
      </div>
    </section>
  )
}

export default HeroSection
