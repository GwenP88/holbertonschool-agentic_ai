// Importe les règles JavaScript recommandées
import js from '@eslint/js'

// Importe les variables globales prédéfinies
import globals from 'globals'

// Importe le plugin vue pour qu'ESLint applique les règles spécifiques à vue.js
import vue from 'eslint-plugin-vue'

// Importe les fonctions de configuration et d'exclusion d'ESLint
import { defineConfig, globalIgnores } from 'eslint/config'

// Définit la configuration d'ESLint
export default defineConfig([
  // Exclut le dossier de compilation de l'analyse
  globalIgnores(['dist']),
  {
    // Analyse les fichiers JavaScript et Vue.js
    files: ['**/*.{js,vue}'],

    // Active les configurations de règles recommandées
    extends: [
      js.configs.recommended,
      vue.configs['flat/recommended'],
    ],

    // Configure l'environnement JavaScript
    languageOptions: {
      // Reconnaît les variables globales du navigateur
      globals: globals.browser,
    },
  },
])
