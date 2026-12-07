// Importe la fonction de création de l'application Vue.js
import { createApp } from 'vue'

// Importe les styles globaux et Tailwind CSS
import './global.css'

// Importe les icônes Bootstrap
import 'bootstrap-icons/font/bootstrap-icons.css'

// Importe le composant principal de l'application
import App from './App.vue'

// Initialise et affiche l'application dans l'élément HTML app :
// createApp(App) => Crée une instance de l'app à partir du composant ppl
// .mount('#app') => Monte l'application dans l'élément HTML dont l'id est app
createApp(App).mount('#app')
