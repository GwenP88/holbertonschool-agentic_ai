// Importe le plugin React
import react from '@vitejs/plugin-react'

// Importe la fonction de configuration de Vite
import { defineConfig } from 'vite'

// Importe le plugin Tailwind CSS
import tailwindcss from '@tailwindcss/vite'

// Définit la configuration de Vite
export default defineConfig({
  // Active les plugins React et Tailwind CSS
  plugins: [
    react(),
    tailwindcss(),
  ],

  // Utilise des chemins relatifs
  base: './',

  // Configure le serveur de développement
  server: {
    // Définit le port d'écoute
    port: 3000,

    // Permet l'accès au serveur depuis le réseau local
    host: '0.0.0.0',
  }
})
