# Front-end - Frameworks : React

## Présentation

Ce projet réalisé dans le cadre de la formation Holberton School
introduit le développement front-end moderne avec React et
l'écosystème JavaScript.

L'objectif est de construire progressivement une application web
monopage responsive, basée sur une architecture par composants
réutilisables.

Cette application présente les concepts, les fonctionnalités et
les possibilités offertes par l'Agentic AI.

Elle constitue également le projet de référence pour les migrations
vers Vue.js et Svelte.

## Démonstration

- [Application React](https://gwenp88.github.io/holbertonschool-agentic_ai/front_end-frameworks/react/)
- [Application Vue.js](https://gwenp88.github.io/holbertonschool-agentic_ai/front_end-frameworks/vue/)
- [Application Svelte](https://gwenp88.github.io/holbertonschool-agentic_ai/front_end-frameworks/svelte/)
- [Page d'accueil des projets Agentic AI](https://gwenp88.github.io/holbertonschool-agentic_ai/)

## Objectifs pédagogiques

### React et JavaScript

- Comprendre le fonctionnement de React et de Vite.
- Comprendre la syntaxe JSX.
- Créer et organiser des composants réutilisables.
- Comprendre et utiliser les props.
- Gérer les états avec `useState()`.
- Comprendre les effets avec `useEffect()`.
- Gérer le rendu réactif, conditionnel et dynamique.
- Utiliser les clés pour identifier les éléments d'une liste.
- Gérer les interactions utilisateur.
- Créer et gérer des formulaires contrôlés.
- Valider les données saisies par l'utilisateur.

### Interface utilisateur et accessibilité

- Utiliser un HTML sémantique.
- Concevoir une interface responsive.
- Respecter les bonnes pratiques d'accessibilité.
- Respecter les maquettes et le guide de styles fournis.
- Intégrer des animations au défilement.

### Tailwind CSS

- Comprendre l'approche utility-first.
- Styliser les composants avec les classes utilitaires.
- Construire des mises en page avec Flexbox et Grid.
- Adapter l'interface aux différentes tailles d'écran.
- Centraliser les styles et les couleurs.

### Consommation de données

- Comprendre les requêtes asynchrones.
- Récupérer et afficher des données externes.
- Séparer la logique de récupération des données de l'interface.
- Gérer les états de chargement et les erreurs.

### Déploiement

- Générer une version de production.
- Déployer une application avec GitHub Pages.
- Évaluer la qualité de l'application avec Lighthouse.

## Technologies utilisées

| Technologie | Utilisation |
| --- | --- |
| React | Construction de l'interface utilisateur |
| JavaScript | Logique applicative |
| JSX | Syntaxe de description de l'interface |
| Vite | Environnement de développement et compilation |
| Tailwind CSS 4 | Mise en forme et responsive design |
| Lucide React | Bibliothèque d'icônes |
| Bootstrap Icons | Bibliothèque d'icônes complémentaire |
| AOS | Animations au défilement |
| ESLint | Analyse statique et qualité du code |
| Lighthouse | Audit de la qualité de l'application |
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
- Fermeture du menu lors de la sélection d'un lien.

### Hero

- Présentation de l'Agentic AI.
- Boutons d'action.
- Affichage des statistiques avec des composants réutilisables.

### About

- Présentation du fonctionnement de l'Agentic AI.
- Comparaison entre l'intelligence artificielle traditionnelle
  et l'Agentic AI.
- Affichage dynamique des étapes à partir d'un fichier de données.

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
- Rendu dynamique des articles.
- Galerie responsive.

### Contact

- Formulaire contrôlé avec `useState()`.
- Composants de formulaire réutilisables.
- Validation dynamique des champs.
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

- Application monopage responsive.
- Respect des maquettes et du guide de styles fournis.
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
cd holbertonschool-agentic_ai/front_end-frameworks/react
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
react/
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
│   │   │   ├── FeatureCard.jsx
│   │   │   ├── InsightCard.jsx
│   │   │   └── StatCard.jsx
│   │   ├── forms/
│   │   │   ├── ContactForm.jsx
│   │   │   └── FormField.jsx
│   │   ├── layout/
│   │   │   ├── Footer.jsx
│   │   │   ├── FooterNav.jsx
│   │   │   └── Header.jsx
│   │   ├── sections/
│   │   │   ├── About.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── Features.jsx
│   │   │   ├── Hero.jsx
│   │   │   └── Insights.jsx
│   │   └── ui/
│   │       ├── Brand.jsx
│   │       ├── Button.jsx
│   │       ├── SectionBadge.jsx
│   │       ├── SectionTitle.jsx
│   │       └── SocialLink.jsx
│   ├── data/
│   │   ├── features.js
│   │   ├── footerNav.js
│   │   ├── insights.js
│   │   └── steps.js
│   ├── services/
│   │   └── insightsService.js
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

## Architecture

L'application repose sur une architecture par composants.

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

Cette organisation permet de séparer les responsabilités,
de limiter la duplication du code et de faciliter la maintenance.

## Rôle des principaux fichiers

| Fichier ou dossier | Description |
| --- | --- |
| `src/App.jsx` | Composant principal de l'application |
| `src/main.jsx` | Point d'entrée de l'application React |
| `src/global.css` | Styles globaux et configuration Tailwind CSS |
| `src/components/` | Composants React réutilisables |
| `src/data/` | Données utilisées par les composants |
| `src/services/` | Services indépendants de l'interface |
| `src/assets/` | Ressources utilisées par les composants |
| `public/` | Ressources statiques |
| `index.html` | Point d'entrée HTML |
| `vite.config.js` | Configuration de Vite |
| `eslint.config.js` | Configuration ESLint |
| `package.json` | Dépendances et scripts |
| `package-lock.json` | Versions exactes des dépendances |
| `.gitignore` | Fichiers et dossiers exclus du suivi Git |

## Concepts React utilisés

| Concept | Utilisation dans le projet |
| --- | --- |
| JSX | Description de l'interface utilisateur |
| Composants fonctionnels | Construction des différentes parties de l'application |
| Props | Transmission des données aux composants enfants |
| `useState()` | Gestion du menu mobile, des Insights et du formulaire |
| `useEffect()` | Initialisation des animations et récupération des données |
| `.map()` | Rendu dynamique des listes et des cartes |
| `key` | Identification des éléments d'une liste |
| Conditions ternaires | Rendu conditionnel et classes dynamiques |
| `onClick` | Gestion des interactions utilisateur |
| `onChange` | Gestion des champs contrôlés |
| `onSubmit` | Gestion de la soumission du formulaire |
| `preventDefault()` | Empêchement du rechargement du formulaire |
| Callbacks | Transmission des modifications au composant parent |
| Fragments | Regroupement d'éléments sans balise HTML supplémentaire |

## Approche pédagogique

Ce premier projet a été réalisé sans génération de code par
intelligence artificielle, conformément aux objectifs pédagogiques
du curriculum.

L'objectif était d'acquérir les bases du développement front-end
et de comprendre le fonctionnement des composants, des props,
de l'état et des interactions utilisateur.

L'intelligence artificielle a été utilisée comme outil
d'accompagnement pédagogique pour expliquer les concepts,
orienter la réflexion et relire le code.

L'application React constitue la référence fonctionnelle et
visuelle utilisée lors des migrations vers Vue.js et Svelte.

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

### Résultats de compilation

| Ressource | Taille | Taille compressée (gzip) |
| --- | --- | --- |
| HTML | 0,62 Ko | 0,38 Ko |
| CSS | 56,30 Ko | 8,16 Ko |
| JavaScript | 264,91 Ko | 83,08 Ko |

Ces valeurs correspondent à un build réalisé pendant le projet.

## Tests et validation

- Vérification du code avec ESLint.
- Compilation de production réussie.
- Vérification de l'affichage des différentes sections.
- Vérification du comportement responsive.
- Vérification du menu de navigation mobile.
- Vérification du chargement dynamique des Insights.
- Vérification des états de chargement et d'erreur.
- Vérification du formulaire et de sa validation.
- Audit Lighthouse sur desktop et mobile.
- Déploiement de l'application sur GitHub Pages.

## Déploiement

Pour déployer l'application :

```bash
npm run deploy
```

Les fichiers de production sont publiés dans le sous-dossier
`front_end-frameworks/react` de la branche `gh-pages`.

L'utilisation de chemins relatifs et de sous-dossiers dédiés permet
d'héberger plusieurs applications front-end dans un même dépôt
sans écraser les autres projets.

Application déployée :

https://gwenp88.github.io/holbertonschool-agentic_ai/front_end-frameworks/react/

## Comparaison des frameworks

L'application React constitue la base des migrations réalisées
vers Vue.js et Svelte.

Les analyses comparatives permettent d'étudier les différentes
syntaxes et approches utilisées pour répondre aux mêmes besoins.

- [Comparaison React et Vue.js](../vue/comparison.md)
- [Projet Vue.js](../vue/)
- [Projet Svelte](../svelte/)

## Bonnes pratiques

- Utiliser des composants réutilisables.
- Respecter les règles ESLint.
- Utiliser un HTML sémantique et accessible.
- Ne pas utiliser de styles inline.
- Utiliser Tailwind CSS pour la mise en forme.
- Respecter les maquettes et la charte graphique fournies.
- Concevoir une interface responsive.
- Séparer les données, les services et l'interface.
- Maintenir une architecture claire et évolutive.
- Terminer chaque fichier par un saut de ligne.

## État du projet

Application terminée, testée et déployée sur GitHub Pages.

## Ressources

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide](https://lucide.dev/)
- [Bootstrap Icons](https://icons.getbootstrap.com/)
- [AOS](https://michalsnik.github.io/aos/)
- [ESLint](https://eslint.org/)
- [Lighthouse](https://developer.chrome.com/docs/lighthouse/)
- [GitHub Pages](https://docs.github.com/pages)

## Auteur

Gwenaëlle Pichot

Étudiante en développement - Holberton School

Parcours Agentic AI

GitHub : [GwenP88](https://github.com/GwenP88)
