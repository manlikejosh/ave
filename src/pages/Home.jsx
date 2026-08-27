import Hero from '../components/Hero.jsx'
import About from '../components/About.jsx'
import Services from '../components/Services.jsx'
import Campaign from '../components/Campaign.jsx'
import Consultation from '../components/Consultation.jsx'
import ContactForm from '../components/ContactForm.jsx'

/**
 * The home page — all the main sections in order. (Navbar and Footer are shared
 * across pages, so they live in App.jsx, not here.)
 */
export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Campaign />
      <Consultation />
      <ContactForm />
    </>
  )
}
