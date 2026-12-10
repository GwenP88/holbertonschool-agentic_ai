# Holberton School - Agentic AI

## Présentation

Ce dépôt regroupe les projets réalisés dans le cadre de la formation
Agentic AI de Holberton School.

L'objectif de cette formation est de développer des compétences en
développement logiciel, en architecture applicative et dans
l'utilisation des outils d'intelligence artificielle.

Les projets permettent d'explorer différentes technologies,
de comprendre leurs concepts fondamentaux et de développer
des applications maintenables et évolutives.

## Portfolio

Les applications web réalisées dans le cadre de cette formation
sont accessibles depuis une page d'accueil dédiée.

[Accéder au portfolio Agentic AI](https://gwenp88.github.io/holbertonschool-agentic_ai/)

## Projets

### Front-end - Frameworks

Découverte des frameworks front-end modernes à travers la réalisation
d'une même application web responsive avec trois technologies
différentes : React, Vue.js et Svelte.

| Framework | Description | Code source | Application |
| --- | --- | --- | --- |
| React | Développement initial d'une interface basée sur des composants réutilisables | [Projet](./front_end-frameworks/react/) | [Démo](https://gwenp88.github.io/holbertonschool-agentic_ai/front_end-frameworks/react/) |
| Vue.js | Migration de l'application React et découverte de la Composition API | [Projet](./front_end-frameworks/vue/) | [Démo](https://gwenp88.github.io/holbertonschool-agentic_ai/front_end-frameworks/vue/) |
| Svelte | Migration de l'application vers Svelte 5 et découverte des runes | [Projet](./front_end-frameworks/svelte/) | [Démo](https://gwenp88.github.io/holbertonschool-agentic_ai/front_end-frameworks/svelte/) |

Les trois applications sont réalisées et déployées sur GitHub Pages.

### Progression pédagogique

#### React

Le premier projet introduit les bases du développement front-end
moderne et de l'architecture par composants.

L'application est construite progressivement sans génération
de code par intelligence artificielle.

Les principales notions étudiées sont :

- JSX.
- Composants fonctionnels.
- Props.
- Gestion de l'état avec `useState()`.
- Effets avec `useEffect()`.
- Rendu conditionnel et dynamique.
- Formulaires contrôlés.
- Gestion des interactions utilisateur.

Cette application constitue la référence fonctionnelle et visuelle
pour les projets suivants.

#### Vue.js

Le deuxième projet consiste à migrer l'application React vers Vue.js.

L'objectif est de conserver la même interface et les mêmes
fonctionnalités tout en découvrant une syntaxe et des mécanismes
de réactivité différents.

Les principales notions étudiées sont :

- Single File Components.
- Composition API.
- Templates Vue.js.
- `defineProps()`.
- `ref()`.
- `computed()`.
- `onMounted()`.
- Directives `v-if`, `v-for` et `v-model`.
- Communication entre composants avec `defineEmits()`.

L'utilisation de l'intelligence artificielle est autorisée
pour accompagner la migration et la compréhension du code.

#### Svelte

Le troisième projet consiste à recréer l'application avec Svelte 5.

Il permet de consolider les connaissances acquises avec React
et Vue.js et de découvrir une autre approche de la réactivité.

Les principales notions étudiées sont :

- Composants `.svelte`.
- `$props()`.
- `$state()`.
- `$derived()`.
- `$bindable()`.
- `bind:value`.
- `onMount()`.
- Blocs `{#if}` et `{#each}`.
- Composants et balises HTML dynamiques.
- Gestion des événements.
- Typage JavaScript avec JSDoc.

La migration est accompagnée par des outils d'intelligence
artificielle, avec une attention particulière portée à la
compréhension, à la validation et au débogage du code.

## Application commune

Les trois implémentations présentent les mêmes contenus,
les mêmes fonctionnalités et la même expérience utilisateur.

L'application comprend les éléments suivants :

| Section | Fonctionnalités |
| --- | --- |
| Header | Navigation et menu mobile |
| Hero | Présentation de l'Agentic AI et statistiques |
| About | Explication du fonctionnement de l'Agentic AI |
| Features | Présentation dynamique des fonctionnalités |
| Insights | Récupération asynchrone et affichage des articles |
| Contact | Formulaire réactif avec validation |
| Footer | Navigation et liens vers les réseaux sociaux |

Les trois versions partagent la même charte graphique,
les mêmes ressources et une architecture similaire.

## Comparaison des frameworks

| Concept | React | Vue.js | Svelte |
| --- | --- | --- | --- |
| Fichiers de composants | `.jsx` | `.vue` | `.svelte` |
| Template | JSX | `<template>` | HTML directement dans le composant |
| Props | Paramètres | `defineProps()` | `$props()` |
| État réactif | `useState()` | `ref()` | `$state()` |
| Modification de l'état | Setter | `.value` | Affectation directe |
| Valeurs dérivées | Calcul direct ou `useMemo()` | `computed()` | `$derived()` |
| Montage | `useEffect()` avec `[]` | `onMounted()` | `onMount()` |
| Rendu conditionnel | Expressions JavaScript | `v-if` | `{#if}` |
| Rendu dynamique | `.map()` | `v-for` | `{#each}` |
| Formulaires | `value` et `onChange` | `v-model` | `bind:value` |
| Communication parent-enfant | Props et callbacks | Props et événements | `$bindable()` et `bind:` |
| Événements | `onClick` | `@click` | `onclick` |
| Classes CSS | `className` | `class` | `class` |

### Analyses comparatives

- [Comparaison React et Vue.js](./front_end-frameworks/vue/comparison.md)

L'analyse comparative de Svelte avec React et Vue.js est en cours
de rédaction dans le cadre du dernier projet de cette série.

## Technologies utilisées

| Technologie | Utilisation |
| --- | --- |
| React | Développement front-end |
| Vue.js 3 | Développement front-end |
| Svelte 5 | Développement front-end |
| JavaScript | Logique applicative |
| HTML | Structure des interfaces |
| CSS | Mise en forme |
| Tailwind CSS 4 | Styles et responsive design |
| Vite | Environnement de développement et compilation |
| Lucide | Bibliothèque d'icônes |
| Bootstrap Icons | Bibliothèque d'icônes complémentaire |
| AOS | Animations au défilement |
| JSDoc | Documentation et typage JavaScript |
| ESLint | Analyse statique et qualité du code |
| Lighthouse | Audit de la qualité des applications |
| Node.js | Environnement d'exécution JavaScript |
| npm | Gestion des dépendances |
| Git / GitHub | Gestion de versions |
| GitHub Pages | Hébergement des applications |

## Objectifs pédagogiques

### Développement logiciel

- Maîtriser les technologies modernes de développement web.
- Comprendre les différentes architectures applicatives.
- Développer des applications maintenables et évolutives.
- Appliquer les bonnes pratiques de développement.
- Organiser et structurer un projet.
- Développer des composants réutilisables.

### Frameworks front-end

- Comprendre les concepts communs aux frameworks modernes.
- Comparer différentes syntaxes et approches de développement.
- Comprendre les mécanismes de réactivité.
- Gérer les états, les événements et les formulaires.
- Adapter une application à un autre framework.
- Préserver les fonctionnalités et l'expérience utilisateur
  pendant une migration.

### Intelligence artificielle

- Comprendre et maîtriser les outils d'intelligence artificielle
  appliqués au développement logiciel.
- Utiliser l'IA comme outil d'apprentissage et de productivité.
- Formuler des demandes adaptées à un contexte technique.
- Comprendre et analyser le code proposé.
- Identifier les erreurs et les incohérences.
- Tester et valider les solutions proposées.
- Conserver la maîtrise des décisions techniques.

## Organisation du dépôt

```text
holbertonschool-agentic_ai/
├── front_end-frameworks/
│   ├── react/
│   │   └── README.md
│   ├── vue/
│   │   ├── README.md
│   │   └── comparison.md
│   └── svelte/
│       └── README.md
├── index.html
├── style.css
└── README.md
```

Cette arborescence présente les principaux dossiers et fichiers
du parcours front-end.

Chaque projet possède son propre dossier, ses dépendances,
sa configuration et sa documentation.

Les applications sont indépendantes les unes des autres,
tout en partageant les mêmes objectifs fonctionnels.

## Installation des projets

### Prérequis

- Node.js
- npm
- Git

Cloner le dépôt :

```bash
git clone https://github.com/GwenP88/holbertonschool-agentic_ai.git
```

Accéder au dépôt :

```bash
cd holbertonschool-agentic_ai
```

Choisir le projet souhaité :

```bash
cd front_end-frameworks/react
```

ou :

```bash
cd front_end-frameworks/vue
```

ou :

```bash
cd front_end-frameworks/svelte
```

Installer les dépendances :

```bash
npm install
```

Démarrer l'application :

```bash
npm run dev
```

Chaque application est configurée pour fonctionner sur le port `3000`.

## Commandes communes

Les trois projets disposent des commandes principales suivantes :

| Commande | Description |
| --- | --- |
| `npm install` | Installation des dépendances |
| `npm run dev` | Démarrage du serveur de développement |
| `npm run lint` | Vérification du code |
| `npm run fix` | Correction automatique des problèmes ESLint compatibles |
| `npm run build` | Compilation de production |
| `npm run preview` | Prévisualisation du build |
| `npm run deploy` | Déploiement sur GitHub Pages |

Les commandes spécifiques sont documentées dans le README
de chaque projet.

## Déploiement

Les applications sont hébergées sur GitHub Pages à partir
de la branche `gh-pages`.

Chaque projet est déployé dans un sous-dossier dédié :

```text
gh-pages/
├── front_end-frameworks/
│   ├── react/
│   ├── vue/
│   └── svelte/
├── index.html
└── style.css
```

Cette organisation permet de déployer chaque application
indépendamment sans écraser les autres versions.

La page d'accueil du dépôt centralise les liens vers les
différentes applications.

## Qualité et validation

Une attention particulière est portée aux éléments suivants :

- Respect des règles ESLint.
- Compilation de production.
- Organisation et lisibilité du code.
- Réutilisation des composants.
- Respect des maquettes et de la charte graphique.
- Comportement responsive.
- Fonctionnement des interactions utilisateur.
- Gestion des données et des erreurs.
- Accessibilité.
- Performances.
- Déploiement des applications.

Les vérifications et les résultats propres à chaque application
sont documentés dans les README correspondants.

## Avancement

| Projet | Développement | Déploiement | Analyse comparative |
| --- | --- | --- | --- |
| React | Terminé | Terminé | Projet de référence |
| Vue.js | Terminé | Terminé | Terminée |
| Svelte | Terminé | Terminé | En cours |

## Formation

Holberton School - Parcours Agentic AI

## Auteur

Gwenaëlle Pichot

Étudiante en développement - Holberton School

GitHub : [GwenP88](https://github.com/GwenP88)
