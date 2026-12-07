// Importe le plugin Vue.js
import vue from '@vitejs/plugin-vue'

// Importe la fonction de configuration de Vite
import { defineConfig } from 'vite'

// Importe le plugin Tailwind CSS
import tailwindcss from '@tailwindcss/vite'

// Définit la configuration de Vite
export default defineConfig({
  // Active les plugins Vue.js et Tailwind CSS
  plugins: [
    vue(),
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
