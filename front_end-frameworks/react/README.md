# Front-end - Frameworks : React

## Présentation

Ce projet réalisé dans le cadre de la formation Holberton School
introduit le développement front-end moderne avec React et
l'écosystème JavaScript.

L'objectif est de construire progressivement une application web
monopage responsive, basée sur une architecture par composants
réutilisables.

Ce projet servira également de référence pour la comparaison avec
d'autres frameworks front-end, notamment Vue.js et Svelte.

## Objectifs pédagogiques

### React et JavaScript

- Comprendre le fonctionnement de React et de Vite.
- Comprendre la syntaxe JSX.
- Créer et organiser des composants réutilisables.
- Comprendre et utiliser les props et le state.
- Gérer le rendu réactif, conditionnel et dynamique.
- Gérer les interactions utilisateur.

### Interface utilisateur et accessibilité

- Utiliser un HTML sémantique.
- Concevoir une interface responsive.
- Respecter les bonnes pratiques d'accessibilité.
- Respecter les maquettes et le guide de styles fournis.

### Tailwind CSS

- Comprendre l'approche utility-first.
- Styliser les composants avec les classes utilitaires.
- Construire des mises en page avec Flexbox et Grid.
- Adapter l'interface aux différentes tailles d'écran.

### Consommation de données

- Comprendre les requêtes asynchrones.
- Récupérer et afficher des données externes.
- Gérer les états de chargement.

### Déploiement

- Générer une version de production.
- Déployer une application avec GitHub Pages.
- Évaluer la qualité de l'application avec Lighthouse.

## Technologies utilisées

| Technologie | Utilisation |
|-------------|-------------|
| React | Construction de l'interface utilisateur |
| JavaScript | Logique applicative |
| Vite | Environnement de développement et compilation |
| Tailwind CSS | Mise en forme et responsive design |
| Lucide React | Bibliothèque d'icônes |
| Bootstrap Icons | Bibliothèque d'icônes complémentaire |
| ESLint | Analyse statique et qualité du code |
| GitHub Pages | Hébergement de l'application |
| Node.js | Environnement d'exécution JavaScript |
| npm | Gestion des dépendances |

## Prérequis

- Node.js
- npm
- Git

## Installation

Se placer dans le dossier du projet :

```bash
cd front_end-frameworks/react
```

Installer les dépendances :

```bash
npm install
```

## Lancement de l'application

Démarrer le serveur de développement :

```bash
npm run dev
```

L'application est accessible à l'adresse :

http://localhost:3000

### Configuration du serveur

- Port : `3000`
- Host : `0.0.0.0`

## Commandes disponibles

| Commande | Description |
|----------|-------------|
| `npm run dev` | Démarre le serveur de développement |
| `npm run lint` | Analyse le code avec ESLint |
| `npm run fix` | Corrige automatiquement les problèmes ESLint corrigibles |
| `npm run build` | Génère la version de production |
| `npm run preview` | Prévisualise la version de production |
| `npm run deploy` | Déploie l'application sur GitHub Pages |

## Structure du projet

```text
react/
├── public/
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── global.css
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── vite.config.js
└── README.md
```

## Rôle des principaux fichiers

| Fichier | Description |
|---------|-------------|
| `src/App.jsx` | Composant principal de l'application |
| `src/main.jsx` | Point d'entrée de l'application React |
| `src/global.css` | Styles globaux et configuration Tailwind CSS |
| `index.html` | Point d'entrée HTML de l'application |
| `vite.config.js` | Configuration de Vite |
| `eslint.config.js` | Configuration des règles ESLint |
| `package.json` | Dépendances et scripts du projet |
| `package-lock.json` | Versions exactes des dépendances |
| `.gitignore` | Fichiers et dossiers exclus du suivi Git |

## Compilation

Générer la version de production :

```bash
npm run build
```

Les fichiers compilés sont générés dans le dossier `dist/`.

Pour prévisualiser cette version localement :

```bash
npm run preview
```

## Déploiement

Le projet est configuré pour être déployé sur GitHub Pages.

Pour déployer l'application :

```bash
npm run deploy
```

Les fichiers de production sont publiés dans le sous-dossier
`front_end-frameworks/react` de la branche `gh-pages`.

L'utilisation de chemins relatifs et de sous-dossiers dédiés permet
d'héberger plusieurs applications front-end dans un même dépôt
sans écraser les autres projets.

## Bonnes pratiques

- Utiliser des composants réutilisables.
- Respecter les règles ESLint.
- Utiliser un HTML sémantique et accessible.
- Ne pas utiliser de styles inline.
- Utiliser Tailwind CSS pour la mise en forme.
- Respecter les maquettes fournies.
- Concevoir une interface responsive.
- Maintenir une architecture claire et évolutive.
- Terminer chaque fichier par un saut de ligne.

## État du projet

Projet en cours de développement.

## Formation

Holberton School - Parcours Agentic AI
