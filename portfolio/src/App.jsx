import './App.css'
import SiteHeader from './components/layout/SiteHeader.jsx'
import HeroSection from './components/sections/HeroSection.jsx'

function App() {
  return (
    <>
      <SiteHeader />
      <main className="portfolio-shell" id="main-content">
        <HeroSection />
      </main>
    </>
  )
}

export default App
