# Front-end - Frameworks : Vue.js

## Présentation

Ce projet réalisé dans le cadre de la formation Holberton School
introduit le développement front-end moderne avec Vue.js et
l'écosystème JavaScript.

Il constitue la deuxième étape d'une série de projets consacrés
aux frameworks front-end modernes : React, Vue.js et Svelte.

L'objectif est de migrer l'application React développée lors du
projet précédent vers Vue.js, tout en conservant les mêmes
fonctionnalités, la même structure et la même expérience utilisateur.

Ce projet permet de comprendre et de comparer les concepts,
les syntaxes et les approches de différents frameworks front-end.

L'utilisation d'outils d'intelligence artificielle est autorisée
afin d'accompagner la migration et l'apprentissage de Vue.js.

## Démonstration

- [Application Vue.js](https://gwenp88.github.io/holbertonschool-agentic_ai/front_end-frameworks/vue/)
- [Application React](https://gwenp88.github.io/holbertonschool-agentic_ai/front_end-frameworks/react/)
- [Application Svelte](https://gwenp88.github.io/holbertonschool-agentic_ai/front_end-frameworks/svelte/)
- [Page d'accueil des projets Agentic AI](https://gwenp88.github.io/holbertonschool-agentic_ai/)

## Objectifs pédagogiques

### Vue.js et JavaScript

- Comprendre le fonctionnement de Vue.js et de Vite.
- Comprendre les Single File Components (SFC).
- Comprendre la syntaxe des templates Vue.js.
- Comprendre et utiliser la Composition API.
- Créer et organiser des composants réutilisables.
- Déclarer les propriétés avec `defineProps()`.
- Gérer les états réactifs avec `ref()`.
- Calculer des valeurs réactives avec `computed()`.
- Comprendre le cycle de vie des composants avec `onMounted()`.
- Utiliser les directives `v-if`, `v-for` et `v-model`.
- Gérer les événements personnalisés avec `defineEmits()`.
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
- Séparer les services de l'interface utilisateur.
- Gérer les états de chargement et les erreurs.
- Gérer le rendu dynamique des données.

### Développement assisté par intelligence artificielle

- Utiliser l'intelligence artificielle comme outil d'apprentissage.
- Comprendre les mécanismes de migration entre frameworks.
- Analyser et comprendre le code proposé.
- Vérifier et corriger les propositions de l'intelligence artificielle.
- Valider le fonctionnement du code avant son intégration.
- Développer une compréhension autonome de Vue.js.

### Déploiement

- Générer une version de production.
- Déployer une application avec GitHub Pages.
- Préserver les autres applications hébergées dans le même dépôt.

## Technologies utilisées

| Technologie | Utilisation |
| --- | --- |
| Vue.js 3 | Construction de l'interface utilisateur |
| Composition API | Organisation de la logique des composants |
| JavaScript | Logique applicative |
| Vite | Environnement de développement et compilation |
| Tailwind CSS 4 | Mise en forme et responsive design |
| Lucide Vue | Bibliothèque d'icônes |
| Bootstrap Icons | Bibliothèque d'icônes complémentaire |
| AOS | Animations au défilement |
| ESLint | Analyse statique et qualité du code |
| GitHub Pages | Hébergement de l'application |
| Node.js | Environnement d'exécution JavaScript |
| npm | Gestion des dépendances |
| Git / GitHub | Gestion de versions |

## Fonctionnalités

### Header

- Navigation responsive.
- Menu hamburger sur mobile.
- Ouverture et fermeture dynamique du menu.
- Navigation vers les différentes sections.
- Fermeture automatique du menu lors de la sélection d'un lien.

### Hero

- Présentation de l'Agentic AI.
- Boutons d'action.
- Affichage des statistiques avec des composants réutilisables.

### About

- Présentation du fonctionnement de l'Agentic AI.
- Comparaison entre l'intelligence artificielle traditionnelle
  et l'Agentic AI.
- Affichage dynamique des étapes avec `v-for`.

### Features

- Présentation des fonctionnalités de l'Agentic AI.
- Cartes réutilisables.
- Affichage dynamique des icônes Lucide.
- Animations progressives avec AOS.

### Insights

- Récupération asynchrone des données depuis un fichier JSON.
- Service indépendant pour la récupération des données.
- Indicateur de chargement.
- Gestion des erreurs.
- Rendu conditionnel des différents états.
- Rendu dynamique des articles.
- Galerie responsive.

### Contact

- Formulaire réactif.
- Composants de formulaire réutilisables.
- Liaison bidirectionnelle avec `v-model`.
- Communication entre composants avec `defineEmits()`.
- Validation dynamique avec `computed()`.
- Messages d'aide contextuels.
- Désactivation du bouton lorsque le formulaire est invalide
  ou en cours de soumission.
- Simulation de l'envoi d'un message.
- Affichage d'un message de confirmation.
- Réinitialisation automatique du formulaire.

### Footer

- Navigation dynamique.
- Liens vers les réseaux sociaux.
- Affichage automatique de l'année courante.

### Interface générale

- Design conforme à la version React.
- Charte graphique originale conservée.
- Interface adaptée aux mobiles, tablettes et ordinateurs.
- Animations au défilement.
- Styles centralisés.
- Aucun style CSS inline.

## Prérequis

- Node.js
- npm
- Git

## Installation

Cloner le dépôt :

```bash
git clone https://github.com/GwenP88/holbertonschool-agentic_ai.git
```

Se placer dans le dossier du projet :

```bash
cd holbertonschool-agentic_ai/front_end-frameworks/vue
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

http://localhost:3000/

### Configuration du serveur

- Port : `3000`
- Host : `0.0.0.0`

## Commandes disponibles

| Commande | Description |
| --- | --- |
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
│   ├── data/
│   │   └── insights.json
│   └── favicon.png
├── src/
│   ├── assets/
│   │   └── icons/
│   │       ├── instagram.svg
│   │       ├── tiktok.svg
│   │       ├── twitter-x.svg
│   │       └── youtube.svg
│   ├── components/
│   │   ├── cards/
│   │   │   ├── FeatureCard.vue
│   │   │   ├── InsightCard.vue
│   │   │   └── StatCard.vue
│   │   ├── forms/
│   │   │   ├── ContactForm.vue
│   │   │   └── FormField.vue
│   │   ├── layout/
│   │   │   ├── AppFooter.vue
│   │   │   ├── AppHeader.vue
│   │   │   └── FooterNav.vue
│   │   ├── sections/
│   │   │   ├── AboutSection.vue
│   │   │   ├── ContactSection.vue
│   │   │   ├── FeaturesSection.vue
│   │   │   ├── HeroSection.vue
│   │   │   └── InsightsSection.vue
│   │   └── ui/
│   │       ├── AppBrand.vue
│   │       ├── AppButton.vue
│   │       ├── SectionBadge.vue
│   │       ├── SectionTitle.vue
│   │       └── SocialLink.vue
│   ├── data/
│   │   ├── features.js
│   │   ├── footerNav.js
│   │   └── steps.js
│   ├── services/
│   │   └── insightsService.js
│   ├── App.vue
│   ├── global.css
│   └── main.js
├── .gitignore
├── comparison.md
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── vite.config.js
└── README.md
```

## Architecture

L'architecture de l'application reprend celle du projet React.

Les 18 composants du dossier `components/` sont répartis
en cinq catégories :

| Dossier | Responsabilité | Nombre |
| --- | --- | --- |
| `cards/` | Cartes réutilisables | 3 |
| `forms/` | Gestion des formulaires | 2 |
| `layout/` | Structure générale et navigation | 3 |
| `sections/` | Sections principales | 5 |
| `ui/` | Éléments d'interface réutilisables | 5 |
| **Total** | | **18** |

Certains composants ont été renommés afin de respecter
les conventions de nommage de Vue.js et les règles ESLint
relatives aux noms de composants composés de plusieurs mots.

Les fichiers de données, les services et les ressources statiques
ont été conservés ou adaptés lorsque cela était nécessaire.

## Rôle des principaux fichiers

| Fichier ou dossier | Description |
| --- | --- |
| `src/App.vue` | Composant principal de l'application |
| `src/main.js` | Point d'entrée et initialisation de Vue.js |
| `src/global.css` | Styles globaux et configuration Tailwind CSS |
| `src/components/` | Composants Vue.js réutilisables |
| `src/data/` | Données utilisées par les composants |
| `src/services/` | Services indépendants de l'interface |
| `src/assets/` | Ressources utilisées par les composants |
| `public/` | Ressources statiques |
| `index.html` | Point d'entrée HTML |
| `vite.config.js` | Configuration de Vite |
| `eslint.config.js` | Configuration ESLint |
| `package.json` | Dépendances et scripts |
| `package-lock.json` | Versions exactes des dépendances |
| `comparison.md` | Analyse comparative de React et Vue.js |
| `.gitignore` | Fichiers et dossiers exclus du suivi Git |

## Concepts Vue.js utilisés

| Concept | Utilisation dans le projet |
| --- | --- |
| Single File Components | Organisation des composants `.vue` |
| `<script setup>` | Déclaration de la logique des composants |
| `<template>` | Description de l'interface |
| `defineProps()` | Réception des propriétés |
| `ref()` | Gestion des états réactifs |
| `computed()` | Calcul des valeurs dérivées |
| `onMounted()` | Initialisation des animations et récupération des données |
| `v-if` | Rendu conditionnel |
| `v-else-if` | Gestion des conditions intermédiaires |
| `v-else` | Gestion des cas alternatifs |
| `v-for` | Rendu dynamique des listes |
| `:key` | Identification des éléments d'une liste |
| `v-bind` ou `:` | Liaison des attributs dynamiques |
| `v-model` | Liaison bidirectionnelle des formulaires |
| `defineEmits()` | Communication entre enfant et parent |
| `@click` | Gestion des interactions utilisateur |
| `@submit.prevent` | Gestion de la soumission du formulaire |
| `<component :is>` | Affichage dynamique des balises et composants |

## Comparaison avec React

| Concept | React | Vue.js |
| --- | --- | --- |
| Composants | `.jsx` | `.vue` |
| Template | JSX | `<template>` |
| Props | Paramètres | `defineProps()` |
| État réactif | `useState()` | `ref()` |
| Modification de l'état | Setter | `.value` |
| Valeurs dérivées | Calcul direct ou `useMemo()` | `computed()` |
| Montage | `useEffect()` avec `[]` | `onMounted()` |
| Rendu conditionnel | Expressions JavaScript | `v-if` |
| Rendu dynamique | `.map()` | `v-for` |
| Clés uniques | `key` | `:key` |
| Formulaires | `value` et `onChange` | `v-model` |
| Communication parent-enfant | Props et callbacks | Props et événements |
| Gestion des événements | `onClick` | `@click` |
| Classes CSS | `className` | `class` |
| Interpolation | Accolades simples | Accolades doubles |

Une analyse détaillée est disponible dans le fichier
[comparison.md](./comparison.md).

Cette analyse s'appuie sur les composants réellement développés
dans les projets React et Vue.js.

## Développement assisté par IA

Contrairement au premier projet React, l'utilisation d'outils
d'intelligence artificielle est autorisée pour accompagner
la migration vers Vue.js.

ChatGPT a été utilisé pour :

- Analyser les composants React existants.
- Expliquer les concepts de Vue.js.
- Identifier les équivalences syntaxiques.
- Accompagner la conversion progressive des composants.
- Relire et corriger le code.
- Identifier les erreurs de syntaxe et de logique.
- Accompagner les vérifications techniques et fonctionnelles.
- Comparer les deux implémentations.

L'objectif est de comprendre le code produit et de développer
la capacité à travailler avec un framework différent.

Le code doit être relu, compris, testé et validé avant son intégration.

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

## Tests et validation

Les vérifications portent sur :

- Le respect des règles ESLint.
- La compilation de production.
- L'équivalence visuelle avec React.
- L'affichage des différentes sections.
- Le comportement responsive.
- Le menu de navigation mobile.
- Le chargement dynamique des données.
- La gestion des erreurs.
- La validation du formulaire.
- Les interactions utilisateur.
- Le fonctionnement de l'application déployée.

## Déploiement

Pour déployer l'application :

```bash
npm run deploy
```

Les fichiers de production sont publiés dans le sous-dossier
`front_end-frameworks/vue` de la branche `gh-pages`.

L'utilisation de chemins relatifs et de sous-dossiers dédiés permet
d'héberger plusieurs applications front-end dans un même dépôt
sans écraser les autres projets.

Application déployée :

https://gwenp88.github.io/holbertonschool-agentic_ai/front_end-frameworks/vue/

## Bonnes pratiques

- Utiliser des composants réutilisables.
- Utiliser les Single File Components de Vue.js.
- Utiliser la Composition API.
- Respecter les règles ESLint.
- Utiliser un HTML sémantique et accessible.
- Ne pas utiliser de styles inline.
- Utiliser Tailwind CSS pour la mise en forme.
- Respecter les maquettes et la charte graphique fournies.
- Concevoir une interface responsive.
- Préserver les fonctionnalités de l'application React.
- Maintenir une architecture claire et évolutive.
- Comprendre et vérifier le code proposé par l'intelligence artificielle.
- Terminer chaque fichier par un saut de ligne.

## État du projet

- [x] Configuration de l'environnement Vue.js.
- [x] Migration de l'application React vers Vue.js.
- [x] Déploiement sur GitHub Pages.
- [x] Rédaction de l'analyse comparative React et Vue.js.

Application terminée et déployée sur GitHub Pages.

## Ressources

- [Vue.js](https://vuejs.org/)
- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide](https://lucide.dev/)
- [Bootstrap Icons](https://icons.getbootstrap.com/)
- [AOS](https://michalsnik.github.io/aos/)
- [ESLint](https://eslint.org/)
- [GitHub Pages](https://docs.github.com/pages)

## Auteur

Gwenaëlle Pichot

Étudiante en développement - Holberton School

Parcours Agentic AI

GitHub : [GwenP88](https://github.com/GwenP88)
