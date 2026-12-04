import { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Header from './components/layout/Header.jsx'
import Hero from './components/sections/Hero.jsx'
import About from './components/sections/About.jsx'
import Features from './components/sections/Features.jsx'
import Insights from './components/sections/Insights.jsx'
import Contact from './components/sections/Contact.jsx'
import Footer from './components/layout/Footer.jsx'

function App() {
  // Fragment (<> </>) : Regroupe les composants sans ajouter de balise HTML au DOM
  // car on ne peux pas retourner plusieurs éléments racine côte à côte

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 80,
    });
  }, []);

  return (
    <> 
      <Header />
      <main>
        <Hero />
        <About />
        <Features />
        <Insights />
        <Contact />
      </main> 
      <Footer />  
    </>
  )
}

export default App
