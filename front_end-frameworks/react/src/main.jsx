// Importe le mode de vérification de React
import { StrictMode } from 'react'

// Importe la fonction de création de la racine React
import { createRoot } from 'react-dom/client'

// Importe les styles globaux et Tailwind CSS
import './global.css'

// Importe le composant principal de l'application
import App from './App.jsx'

// Initialise React dans l'élément HTML root et affiche l'application
createRoot(document.getElementById('root')).render(
  // Active les vérifications supplémentaires en développement
  <StrictMode>
    <App />
  </StrictMode>,
)
