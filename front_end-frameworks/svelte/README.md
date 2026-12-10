# Front-end Frameworks - Svelte

## Description

Ce projet est réalisé dans le cadre de la formation Holberton School.

Il constitue la troisième étape d'une série de projets consacrés aux frameworks front-end modernes : React, Vue.js et Svelte.

L'objectif est de migrer une application initialement développée avec React vers Svelte, tout en conservant son architecture, son design, ses fonctionnalités et son comportement responsive.

Ce projet utilise également l'intelligence artificielle comme outil d'assistance à la migration, à la compréhension et à la validation du code.

## Démonstration

- [Application Svelte](https://gwenp88.github.io/holbertonschool-agentic_ai/front_end-frameworks/svelte/)
- [Application Vue.js](https://gwenp88.github.io/holbertonschool-agentic_ai/front_end-frameworks/vue/)
- [Application React](https://gwenp88.github.io/holbertonschool-agentic_ai/front_end-frameworks/react/)
- [Page d'accueil des projets Agentic AI](https://gwenp88.github.io/holbertonschool-agentic_ai/)

## Objectifs pédagogiques

- Comprendre le fonctionnement de Svelte 5.
- Créer et organiser des composants réutilisables.
- Comprendre les props et le flux de données.
- Manipuler les états réactifs avec `$state()`.
- Déclarer les propriétés avec `$props()`.
- Calculer des valeurs réactives avec `$derived()`.
- Autoriser les liaisons bidirectionnelles avec `$bindable()`.
- Utiliser les bindings avec `bind:value`.
- Gérer le rendu dynamique avec `{#each}`.
- Gérer le rendu conditionnel avec `{#if}`.
- Utiliser les composants et les balises HTML dynamiques.
- Comprendre le cycle de vie des composants avec `onMount()`.
- Gérer les événements et les formulaires.
- Documenter et typer le code JavaScript avec JSDoc.
- Migrer une application entre différents frameworks.
- Analyser, tester et valider du code avec l'assistance d'une IA.
- Comparer React, Vue.js et Svelte.

## Technologies utilisées

| Technologie | Utilisation |
| --- | --- |
| Svelte 5 | Composants et réactivité |
| JavaScript | Logique applicative |
| JSDoc | Documentation et typage JavaScript |
| Vite | Serveur de développement et compilation |
| Tailwind CSS 4 | Styles et responsive design |
| Lucide Svelte | Bibliothèque d'icônes |
| Bootstrap Icons | Bibliothèque d'icônes complémentaire |
| AOS | Animations au défilement |
| ESLint | Analyse de la qualité du code |
| Lighthouse | Audit de la qualité de l'application |
| GitHub Pages | Hébergement de l'application |
| npm | Gestion des dépendances |
| Git / GitHub | Gestion de versions |

## Fonctionnalités

### Header

- Navigation responsive.
- Menu hamburger sur mobile.
- Ouverture et fermeture dynamique du menu.
- Fermeture automatique du menu lors de la sélection d'un lien.
- Navigation vers les différentes sections.

### Hero

- Présentation de l'Agentic AI.
- Boutons d'action.
- Affichage des statistiques avec des composants réutilisables.

### About

- Présentation du fonctionnement de l'Agentic AI.
- Comparaison entre l'intelligence artificielle traditionnelle et l'Agentic AI.
- Rendu dynamique des étapes à partir d'un fichier de données.

### Features

- Présentation des fonctionnalités de l'Agentic AI.
- Cartes réutilisables.
- Affichage dynamique des icônes Lucide.
- Animations progressives avec AOS.

### Insights

- Récupération asynchrone des données depuis un fichier JSON.
- Séparation de la logique de récupération des données dans un service.
- Indicateur de chargement.
- Gestion des erreurs.
- Rendu dynamique des articles.
- Galerie responsive.

### Contact

- Formulaire de contact réactif.
- Champs de formulaire réutilisables.
- Liaison bidirectionnelle des données.
- Validation dynamique des champs.
- Messages d'aide contextuels.
- Désactivation du bouton lorsque le formulaire est invalide ou en cours de soumission.
- Simulation de l'envoi d'un message.
- Affichage des messages de confirmation.
- Réinitialisation automatique du formulaire.

### Footer

- Navigation dynamique.
- Liens vers les réseaux sociaux.
- Composants réutilisables.
- Affichage automatique de l'année courante.

### Interface générale

- Design conforme aux versions React et Vue.js.
- Charte graphique originale conservée.
- Interface adaptée aux mobiles, tablettes et ordinateurs.
- Animations au défilement.
- Styles centralisés.
- Aucun style CSS inline.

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

```text
svelte/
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
│   │   │   ├── FeatureCard.svelte
│   │   │   ├── InsightCard.svelte
│   │   │   └── StatCard.svelte
│   │   ├── forms/
│   │   │   ├── ContactForm.svelte
│   │   │   └── FormField.svelte
│   │   ├── layout/
│   │   │   ├── Footer.svelte
│   │   │   ├── FooterNav.svelte
│   │   │   └── Header.svelte
│   │   ├── sections/
│   │   │   ├── About.svelte
│   │   │   ├── Contact.svelte
│   │   │   ├── Features.svelte
│   │   │   ├── Hero.svelte
│   │   │   └── Insights.svelte
│   │   └── ui/
│   │       ├── Brand.svelte
│   │       ├── Button.svelte
│   │       ├── SectionBadge.svelte
│   │       ├── SectionTitle.svelte
│   │       └── SocialLink.svelte
│   ├── data/
│   │   ├── features.js
│   │   ├── footerNav.js
│   │   └── steps.js
│   ├── services/
│   │   └── insightsService.js
│   ├── App.svelte
│   ├── global.css
│   └── main.js
├── .gitignore
├── eslint.config.js
├── index.html
├── jsconfig.json
├── package-lock.json
├── package.json
├── README.md
├── svelte.config.js
└── vite.config.js
```

L'architecture du projet repose sur la séparation des responsabilités entre les composants, les données, les services et les fichiers de configuration.

Les 18 composants de l'application sont répartis en cinq catégories :

| Dossier | Responsabilité | Nombre de composants |
| --- | --- | --- |
| `cards/` | Cartes réutilisables | 3 |
| `forms/` | Gestion des formulaires | 2 |
| `layout/` | Structure générale et navigation | 3 |
| `sections/` | Sections principales de la page | 5 |
| `ui/` | Éléments d'interface réutilisables | 5 |
| **Total** | | **18** |

Le composant principal `App.svelte` assemble les différentes parties de l'application.

Le fichier `main.js` constitue le point d'entrée de l'application et permet de monter le composant principal dans le DOM.

Les styles globaux sont centralisés dans `src/global.css`.

Les données et les services indépendants du framework sont séparés des composants afin de faciliter leur maintenance et leur réutilisation.

## Concepts Svelte 5 utilisés

| Concept | Utilisation dans le projet |
| --- | --- |
| `$props()` | Réception des propriétés dans les composants enfants |
| `$state()` | Gestion du menu mobile, des Insights et du formulaire |
| `$derived()` | Validation des champs et calcul des classes CSS |
| `$bindable()` | Déclaration de propriétés compatibles avec les bindings |
| `bind:value` | Synchronisation des champs et du formulaire parent |
| `{#if}` | Affichage conditionnel des composants |
| `{:else if}` | Gestion des différents états de chargement |
| `{#each}` | Rendu dynamique des listes et des cartes |
| `onMount()` | Initialisation des animations et chargement des données |
| `onclick` | Gestion des interactions utilisateur |
| `onsubmit` | Gestion de la soumission du formulaire |
| `<svelte:element>` | Affichage dynamique des niveaux de titre |
| Composants dynamiques | Affichage des icônes transmises par les props |
| JSDoc | Typage des props, des tableaux et des événements |

## Comparaison des frameworks

| Concept | React | Vue.js | Svelte |
| --- | --- | --- | --- |
| Composants | JSX | Single File Components | Composants `.svelte` |
| Template | JSX | `<template>` | HTML directement dans le composant |
| Props | Paramètres | `defineProps()` | `$props()` |
| État réactif | `useState()` | `ref()` | `$state()` |
| Modification d'un état | Setter | `.value` | Affectation directe |
| Valeurs dérivées | `useMemo()` ou calcul direct | `computed()` | `$derived()` |
| Montage | `useEffect()` avec `[]` | `onMounted()` | `onMount()` |
| Effets réactifs | `useEffect()` | `watchEffect()` | `$effect()` |
| Rendu conditionnel | Expressions JavaScript | `v-if` | `{#if}` |
| Rendu dynamique | `.map()` | `v-for` | `{#each}` |
| Clés uniques | `key` | `:key` | Clé dans le bloc `{#each}` |
| Liaison des formulaires | `value` et `onChange` | `v-model` | `bind:value` |
| Liaison parent-enfant | Props et callbacks | Props et événements | `$bindable()` et `bind:` |
| Gestion des événements | `onClick` | `@click` | `onclick` |
| Classes CSS | `className` | `class` | `class` |
| Interpolation | Accolades simples | Accolades doubles | Accolades simples |
| Balises dynamiques | Variable représentant la balise | `<component :is>` | `<svelte:element>` |

Une analyse approfondie des trois frameworks sera réalisée dans le fichier `comparison.md` lors de la Task 2.

## Développement assisté par IA

Contrairement au premier projet React, l'utilisation d'outils d'intelligence artificielle est autorisée et encouragée pour cette migration.

ChatGPT a été utilisé comme outil d'accompagnement pédagogique pour :

- Analyser les composants React et Vue.js existants.
- Identifier les équivalences syntaxiques en Svelte.
- Expliquer les nouvelles notions de Svelte 5.
- Fournir des exemples indépendants des composants à migrer.
- Accompagner la conversion progressive des composants.
- Relire et corriger le code.
- Identifier les erreurs de syntaxe et de typage.
- Accompagner le débogage.
- Organiser les tests techniques et fonctionnels.
- Comparer les différentes implémentations.

La migration a principalement été réalisée manuellement, composant par composant, en s'appuyant sur les explications et les corrections proposées par l'IA.

Cette approche permet de conserver la maîtrise du code tout en facilitant l'apprentissage d'un nouveau framework.

## Débogage

Plusieurs difficultés ont été rencontrées et corrigées pendant la migration :

- Adaptation des syntaxes React et Vue.js aux templates Svelte.
- Utilisation des runes `$props()`, `$state()`, `$derived()` et `$bindable()`.
- Typage des propriétés avec JSDoc.
- Typage des tableaux d'objets réactifs.
- Vérification du type des erreurs avec `instanceof Error`.
- Gestion des événements avec la syntaxe moderne de Svelte 5.
- Adaptation des liaisons bidirectionnelles du formulaire.
- Correction de l'identifiant de montage de l'application dans `index.html`.

Cette dernière erreur empêchait l'affichage de l'application malgré la réussite du lint et du build. Le fichier `main.js` recherchait un élément identifié par `app`, alors que le fichier HTML utilisait encore l'identifiant `root` de React.

Cette expérience montre l'importance de compléter les vérifications statiques par des tests réels dans le navigateur.

## Tests et validation

### Vérifications techniques

- [x] Installation des dépendances.
- [x] Démarrage du serveur de développement.
- [x] Vérification ESLint sans erreur.
- [x] Compilation de production réussie.
- [x] Déploiement GitHub Pages.

### Vérifications fonctionnelles

- [x] Affichage de toutes les sections.
- [x] Conformité visuelle avec React et Vue.js.
- [x] Navigation entre les sections.
- [x] Ouverture et fermeture du menu mobile.
- [x] Affichage des icônes.
- [x] Fonctionnement des liens externes.
- [x] Chargement dynamique des Insights.
- [x] Affichage de l'indicateur de chargement.
- [x] Gestion des erreurs de récupération des données.
- [x] Validation dynamique du formulaire.
- [x] Désactivation du bouton de soumission.
- [x] Simulation de l'envoi du formulaire.
- [x] Affichage des messages de confirmation.
- [x] Réinitialisation du formulaire.
- [x] Animations au défilement.

### Vérifications responsive

| Support | Largeur testée | Résultat |
| --- | --- | --- |
| Mobile | 375 px | Conforme |
| Tablette | 768 px | Conforme |
| Desktop | 1440 px | Conforme |

## Audit Lighthouse

Un audit Lighthouse a été réalisé sur la version déployée de l'application, en mode desktop et mobile.

### Résultats

| Critère | Desktop | Mobile |
| --- | --- | --- |
| Performances | 100/100 | 100/100 |
| Accessibilité | 96/100 | 96/100 |
| Bonnes pratiques | 100/100 | 100/100 |
| SEO | 100/100 | 100/100 |

Les résultats sont identiques sur les deux supports.

### Accessibilité

L'audit identifie des contrastes insuffisants sur certains textes secondaires, boutons et liens.

Ces limitations sont liées aux couleurs de la charte graphique originale.

La charte graphique étant imposée par le projet et l'équivalence visuelle avec les versions React et Vue.js constituant une exigence de la migration, les couleurs originales ont volontairement été conservées.

Le score Lighthouse ne constitue toutefois pas une garantie d'accessibilité complète.

## Build de production

La compilation de production a été réalisée avec succès.

| Ressource | Taille | Taille compressée (gzip) |
| --- | --- | --- |
| HTML | 0,66 Ko | 0,38 Ko |
| CSS | 136,89 Ko | 22,39 Ko |
| JavaScript | 104,18 Ko | 37,29 Ko |

Les fichiers de police de Bootstrap Icons sont également générés lors de la compilation.

## Déploiement

L'application est déployée sur GitHub Pages avec la commande :

```bash
npm run deploy
```

Le projet utilise une configuration relative `base: './'` et un dossier de déploiement dédié.

La commande de déploiement compile l'application et publie le contenu du dossier `dist/` dans le sous-dossier `front_end-frameworks/svelte` de la branche `gh-pages`.

Cette organisation permet de préserver les versions React et Vue.js ainsi que la page d'accueil du dépôt.

Adresse de l'application :

https://gwenp88.github.io/holbertonschool-agentic_ai/front_end-frameworks/svelte/

## Avancement

- [x] Task 0 - Project setup
- [x] Task 1 - React to Svelte migration
- [ ] Task 2 - Framework analysis
- [ ] Task 3 - Final assessment

## Ressources

- [Svelte](https://svelte.dev/docs)
- [Svelte Tutorial](https://svelte.dev/tutorial)
- [React](https://react.dev/)
- [Vue.js](https://vuejs.org/)
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide](https://lucide.dev/)
- [Bootstrap Icons](https://icons.getbootstrap.com/)
- [AOS](https://michalsnik.github.io/aos/)
- [JSDoc](https://jsdoc.app/)
- [ESLint](https://eslint.org/)
- [Lighthouse](https://developer.chrome.com/docs/lighthouse/)
- [GitHub Pages](https://docs.github.com/pages)

## Auteur

Gwenaëlle Pichot

Étudiante en développement - Holberton School

GitHub : [GwenP88](https://github.com/GwenP88)
