# Front-end - Frameworks : Vue.js

## Présentation

Ce projet réalisé dans le cadre de la formation Holberton School
introduit le développement front-end moderne avec Vue.js et
l'écosystème JavaScript.

L'objectif est de migrer l'application React développée lors du
projet précédent vers Vue.js, tout en conservant les mêmes
fonctionnalités, la même structure et la même expérience utilisateur.

Ce projet permet de comprendre et de comparer les concepts,
les syntaxes et les approches de différents frameworks front-end.

L'utilisation d'outils d'intelligence artificielle est autorisée
afin d'accompagner la migration et l'apprentissage de Vue.js.

## Objectifs pédagogiques

### Vue.js et JavaScript

- Comprendre le fonctionnement de Vue.js et de Vite.
- Comprendre les Single File Components (SFC).
- Comprendre la syntaxe des templates Vue.js.
- Comprendre et utiliser la Composition API.
- Créer et organiser des composants réutilisables.
- Comprendre et utiliser les props.
- Comprendre la réactivité et la gestion de l'état.
- Comprendre le cycle de vie des composants.
- Utiliser les directives `v-if`, `v-for` et `v-model`.
- Gérer le rendu réactif, conditionnel et dynamique.
- Gérer les interactions utilisateur et les formulaires.

### Migration et comparaison des frameworks

- Migrer une application React vers Vue.js.
- Comparer JSX et les templates Vue.js.
- Comparer la gestion des props et de l'état.
- Comparer les mécanismes de réactivité.
- Comparer les cycles de vie des composants.
- Comparer la gestion des événements et des formulaires.
- Identifier les similitudes et les différences entre les frameworks.
- Comprendre les différentes architectures de composants.

### Interface utilisateur et accessibilité

- Utiliser un HTML sémantique.
- Concevoir une interface responsive.
- Respecter les bonnes pratiques d'accessibilité.
- Respecter les maquettes et le guide de styles fournis.
- Préserver l'identité visuelle de l'application React.
- Conserver les fonctionnalités et les interactions existantes.

### Tailwind CSS

- Comprendre l'approche utility-first.
- Styliser les composants avec les classes utilitaires.
- Construire des mises en page avec Flexbox et Grid.
- Adapter l'interface aux différentes tailles d'écran.
- Réutiliser les styles indépendamment du framework.

### Consommation de données

- Comprendre les requêtes asynchrones.
- Récupérer et afficher des données externes.
- Gérer les états de chargement.
- Gérer le rendu dynamique des données.

### Développement assisté par intelligence artificielle

- Utiliser l'intelligence artificielle comme outil d'apprentissage.
- Comprendre les mécanismes de migration entre frameworks.
- Analyser et comprendre le code généré.
- Vérifier et corriger les propositions de l'intelligence artificielle.
- Valider le fonctionnement du code avant son intégration.
- Développer une compréhension autonome de Vue.js.

### Déploiement

- Générer une version de production.
- Déployer une application avec GitHub Pages.
- Préserver les autres applications hébergées dans le même dépôt.
- Évaluer la qualité de l'application avec Lighthouse.

## Technologies utilisées

| Technologie | Utilisation |
|-------------|-------------|
| Vue.js | Construction de l'interface utilisateur |
| JavaScript | Logique applicative |
| Vite | Environnement de développement et compilation |
| Tailwind CSS | Mise en forme et responsive design |
| Lucide Vue | Bibliothèque d'icônes |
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
cd front_end-frameworks/vue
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
vue/
├── .vscode/
│   └── extensions.json
├── public/
│   └── favicon.png
├── src/
│   ├── assets/
│   ├── components/
│   ├── App.vue
│   ├── global.css
│   └── main.js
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
| `src/App.vue` | Composant principal de l'application |
| `src/main.js` | Point d'entrée et initialisation de l'application Vue.js |
| `src/global.css` | Styles globaux et configuration Tailwind CSS |
| `src/components/` | Composants Vue.js réutilisables |
| `src/assets/` | Ressources utilisées par les composants |
| `public/` | Ressources statiques accessibles publiquement |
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
`front_end-frameworks/vue` de la branche `gh-pages`.

L'utilisation de chemins relatifs et de sous-dossiers dédiés permet
d'héberger plusieurs applications front-end dans un même dépôt
sans écraser les autres projets.

## Comparaison des frameworks

Une analyse comparative des versions React et Vue.js sera
documentée dans le fichier `comparison.md`.

Cette analyse s'appuiera sur les deux implémentations de
l'application afin d'identifier leurs similitudes et leurs
différences.

Elle abordera notamment les composants, les templates, les props,
la gestion de l'état, les cycles de vie, le rendu conditionnel
et dynamique, les formulaires, les événements et l'organisation
du projet.

## Bonnes pratiques

- Utiliser des composants réutilisables.
- Utiliser les Single File Components de Vue.js.
- Respecter les règles ESLint.
- Utiliser un HTML sémantique et accessible.
- Ne pas utiliser de styles inline.
- Utiliser Tailwind CSS pour la mise en forme.
- Respecter les maquettes fournies.
- Concevoir une interface responsive.
- Préserver les fonctionnalités de l'application React.
- Maintenir une architecture claire et évolutive.
- Comprendre et vérifier le code généré par l'intelligence artificielle.
- Terminer chaque fichier par un saut de ligne.

## État du projet

Projet en cours de développement.

L'environnement Vue.js est configuré et une page d'accueil
temporaire permet de vérifier le fonctionnement des outils
et des bibliothèques installés.

La migration de l'application React reste à réaliser.

## Formation

Holberton School - Parcours Agentic AI
