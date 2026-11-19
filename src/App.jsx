import { Link, Route, Routes, useParams } from 'react-router-dom'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Works from './components/Works.jsx'
import Process from './components/Process.jsx'
import Prices from './components/Prices.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

function Home() {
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

// Placeholder until the demo pages land.
function DemoStub() {
  const { id } = useParams()
  return (
    <main className="demo-stub">
      <p className="label">Демо · {id}</p>
      <p>Сторінка демо ще в роботі.</p>
      <Link to="/">← назад</Link>
    </main>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/demo/:id" element={<DemoStub />} />
    </Routes>
  )
}
