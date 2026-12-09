# Front-end Frameworks - Svelte

## Description

Ce projet est réalisé dans le cadre de la formation Holberton School.
Il constitue la troisième étape d'une série de projets consacrés aux frameworks front-end modernes : React, Vue.js et Svelte.
L'objectif est de migrer une application initialement développée avec React vers Svelte, tout en conservant son architecture, son design, ses fonctionnalités et son comportement responsive.
Ce projet introduit également l'utilisation de l'intelligence artificielle comme outil d'assistance à la migration, à la compréhension et à la validation du code.

## Objectifs pédagogiques

- Comprendre le fonctionnement de Svelte 5.
- Créer et organiser des composants réutilisables.
- Comprendre les props et le flux de données.
- Manipuler les états réactifs avec `$state()`.
- Utiliser `$props()` et `$derived()`.
- Gérer le rendu dynamique et conditionnel.
- Comprendre le cycle de vie des composants.
- Gérer les événements et les formulaires.
- Utiliser les bindings avec `bind:value`.
- Migrer une application entre différents frameworks.
- Analyser, tester et valider du code généré par une IA.
- Comparer React, Vue.js et Svelte.

## Technologies utilisées

| Technologie | Utilisation |
| --- | --- |
| Svelte 5 | Composants et réactivité |
| JavaScript | Logique applicative |
| Vite | Serveur de développement et compilation |
| Tailwind CSS 4 | Styles et responsive design |
| Lucide Svelte | Bibliothèque d'icônes |
| Bootstrap Icons | Icônes complémentaires |
| ESLint | Analyse de la qualité du code |
| GitHub Pages | Hébergement de l'application |
| npm | Gestion des dépendances |
| Git / GitHub | Gestion de versions |

## Fonctionnalités attendues

- Header avec navigation responsive.
- Section Hero.
- Section About.
- Section Features avec composants réutilisables.
- Section Insights avec chargement dynamique des données.
- Formulaire de contact avec validation.
- Gestion des états de chargement et des erreurs.
- Footer.
- Interface adaptée aux mobiles, tablettes et ordinateurs.

## Installation

Cloner le dépôt :

```bash
git clone https://github.com/GwenP88/holbertonschool-agentic_ai.git
```

Accéder au projet :

```bash
cd holbertonschool-agentic_ai/front_end-frameworks/svelte
```

Installer les dépendances :

```bash
npm install
```

## Lancement du projet

```bash
npm run dev
```

L'application est accessible à l'adresse :

http://localhost:3000/

Le serveur de développement est configuré sur le host `0.0.0.0` et le port `3000`.

## Commandes disponibles

| Commande | Description |
| --- | --- |
| `npm install` | Installer les dépendances |
| `npm run dev` | Démarrer le serveur de développement |
| `npm run lint` | Vérifier la qualité du code |
| `npm run fix` | Corriger automatiquement les erreurs ESLint compatibles |
| `npm run test` | Exécuter le lint et vérifier la compilation |
| `npm run build` | Compiler l'application pour la production |
| `npm run preview` | Prévisualiser le build de production |
| `npm run deploy` | Compiler et déployer sur GitHub Pages |

## Organisation du projet

L'architecture du projet repose sur la séparation des responsabilités entre les composants, les données, les services et les fichiers de configuration.

Les composants Svelte utilisent l'extension `.svelte`, permettant de regrouper la logique JavaScript, le template et les éventuels styles spécifiques dans un même fichier.

Les styles globaux sont centralisés dans `src/global.css`.

Les ressources statiques sont placées dans le dossier `public/`.

## Déploiement

L'application est destinée à être déployée sur GitHub Pages avec la commande :

```bash
npm run deploy
```

Le projet utilise une configuration relative `base: './'` et un dossier de déploiement dédié afin de préserver les versions React et Vue.js hébergées sur la même branche `gh-pages`.

Adresse de déploiement prévue :

https://gwenp88.github.io/holbertonschool-agentic_ai/front_end-frameworks/svelte/

## Comparaison des frameworks

| Concept | React | Vue.js | Svelte |
| --- | --- | --- | --- |
| Composants | JSX | Single File Components | Composants `.svelte` |
| Props | Paramètres | `defineProps()` | `$props()` |
| État réactif | `useState()` | `ref()` | `$state()` |
| Valeurs dérivées | `useMemo()` ou calcul direct | `computed()` | `$derived()` |
| Montage | `useEffect()` avec `[]` | `onMounted()` | `onMount()` |
| Rendu conditionnel | Expressions JavaScript | `v-if` | `{#if}` |
| Rendu dynamique | `.map()` | `v-for` | `{#each}` |
| Liaison des formulaires | `value` et `onChange` | `v-model` | `bind:value` |
| Gestion des événements | `onClick` | `@click` | `onclick` |
| Classes CSS | `className` | `class` | `class` |

Une analyse approfondie des trois frameworks sera réalisée dans le fichier `comparison.md` à la fin de la migration.

## Développement assisté par IA

Contrairement au premier projet React, l'utilisation d'outils d'intelligence artificielle est autorisée et encouragée pour cette migration.

L'IA est utilisée pour :

- Faciliter la conversion des composants.
- Comprendre les différences de syntaxe.
- Identifier les erreurs et proposer des corrections.
- Accompagner la validation du code.
- Comparer les différentes implémentations.

Le code généré doit être compris, relu, testé et validé par le développeur.

## Avancement

- [x] Task 0 - Project setup
- [ ] Task 1 - React to Svelte migration
- [ ] Task 2 - Framework analysis
- [ ] Task 3 - Final assessment

## Ressources

- [Svelte](https://svelte.dev/docs)
- [Svelte Tutorial](https://svelte.dev/tutorial)
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide](https://lucide.dev/)
- [Bootstrap Icons](https://icons.getbootstrap.com/)
- [ESLint](https://eslint.org/)
- [GitHub Pages](https://docs.github.com/pages)

## Auteur

Gwenaëlle Pichot

Étudiante en développement - Holberton School

GitHub : [GwenP88](https://github.com/GwenP88)
