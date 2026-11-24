import './styles/App.css'
import { AdminApp } from './admin/AdminApp'
import { FooterSection } from './layout/footer/FooterSection'
import { HeaderSection } from './layout/header/HeaderSection'
import { PageBackground } from './layout/page-background/PageBackground'
import { ContactSection } from './sections/contact/ContactSection'
import { HeroSection } from './sections/hero/HeroSection'
import { LatestReleaseSection } from './sections/latest-release/LatestReleaseSection'
import { ShowsSection } from './sections/shows/ShowsSection'

function App() {
  if (window.location.pathname.startsWith('/admin')) {
    return <AdminApp />
  }

  return (
    <div className="app">
      <PageBackground />
      <HeaderSection />
      <main className="app-main">
        <HeroSection />
        <LatestReleaseSection />
        <ShowsSection />
        <ContactSection />
      </main>
      <FooterSection />
    </div>
  )
}

export default App
