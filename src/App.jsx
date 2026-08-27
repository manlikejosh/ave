import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Portfolio from './pages/Portfolio.jsx'

/**
 * The ooo site. A tiny path-based router keeps things simple: it reads the URL
 * and shows the matching page. Navbar and Footer are shared across every page.
 *
 * Routes:
 *   /        → Home (all the marketing sections)
 *   /work    → Portfolio
 *
 * (Deep links like /work work in production because vercel.json rewrites any
 * unknown path back to index.html so this router can handle it.)
 */
export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'

  const page = path === '/work' ? <Portfolio /> : <Home />

  return (
    <>
      <Navbar />
      <main>{page}</main>
      <Footer />
    </>
  )
}
