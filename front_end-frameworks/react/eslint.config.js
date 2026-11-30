// Importe les règles JavaScript recommandées
import js from '@eslint/js'

// Importe les variables globales prédéfinies
import globals from 'globals'

// Importe les règles de vérification des hooks React
import reactHooks from 'eslint-plugin-react-hooks'

// Importe les règles de compatibilité avec Fast Refresh
import reactRefresh from 'eslint-plugin-react-refresh'

// Importe les fonctions de configuration et d'exclusion d'ESLint
import { defineConfig, globalIgnores } from 'eslint/config'

// Définit la configuration d'ESLint
export default defineConfig([
  // Exclut le dossier de compilation de l'analyse
  globalIgnores(['dist']),
  {
    // Analyse les fichiers JavaScript et JSX
    files: ['**/*.{js,jsx}'],

    // Active les configurations de règles recommandées
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],

    // Configure l'environnement JavaScript
    languageOptions: {
      // Reconnaît les variables globales du navigateur
      globals: globals.browser,

      // Autorise l'analyse de la syntaxe JSX
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
])
