import './App.css'
import SiteHeader from './components/layout/SiteHeader.jsx'
import HeroSection from './components/sections/HeroSection.jsx'
import AboutSection from './components/sections/AboutSection.jsx'

function App() {
  return (
    <>
      <SiteHeader />
      <main className="portfolio-shell" id="main-content">
        <HeroSection />
        <AboutSection />
      </main>
    </>
  )
}

export default App
