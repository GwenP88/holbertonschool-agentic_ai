import Header from './components/Header.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'

function App() {
  // Fragment (<> </>) : Regroupe les composants sans ajouter de balise HTML au DOM
  // car on ne peux pas retourner plusieurs éléments racine côte à côte
  return (
    <> 
      <Header />
      <main>
        <Hero />
        <About />
      </main>   
    </>
  )
}

export default App
