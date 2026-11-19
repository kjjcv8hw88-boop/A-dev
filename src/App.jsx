import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import DemoRoute from './pages/DemoRoute.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Works from './components/Works.jsx'
import Process from './components/Process.jsx'
import Prices from './components/Prices.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export const HOME_TITLE = 'Nikita.dev — сайти для малого бізнесу в Києві'

function Home() {
  useEffect(() => {
    document.title = HOME_TITLE
  }, [])
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Works />
        <Process />
        <Prices />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo?.(0, 0)
    // Only on page change; in-page #anchors are handled by the browser.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
    <ScrollToTop />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/demo/:id" element={<DemoRoute />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    </>
  )
}
