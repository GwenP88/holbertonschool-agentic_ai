# Analyse comparative : React, Vue.js et Svelte

## 1. Introduction

Dans le cadre de ma formation Agentic AI à Holberton School, j'ai développé une même application web avec trois frameworks front-end : React, Vue.js 3 et Svelte 5.

Le premier projet consistait à construire l'application avec React. Le deuxième projet avait pour objectif de migrer cette application vers Vue.js. Cette troisième étape consiste à reproduire l'application avec Svelte, tout en conservant son architecture, ses fonctionnalités, son contenu, sa charte graphique et son comportement responsive.

Les trois projets utilisent JavaScript, Vite, Tailwind CSS, Lucide Icons, Bootstrap Icons, AOS, ESLint et GitHub Pages.

La migration vers Svelte a concerné les 18 composants de l'application. Les fichiers de données, les ressources graphiques, les styles globaux et le service de récupération des données Insights ont également été réutilisés.

Une première analyse comparative de React et Vue.js a été réalisée dans le projet précédent : [Comparatif React et Vue.js](../vue/comparison.md).

Cette nouvelle analyse se concentre principalement sur Svelte 5, sur les différences introduites par son modèle de réactivité et sur les connaissances supplémentaires acquises pendant cette troisième implémentation.

Les exemples présentés sont issus des composants de mes applications et sont parfois simplifiés afin de mettre en évidence les différences de syntaxe et de fonctionnement.

## 2. Comparaison générale des trois frameworks

### Concepts communs

Malgré leurs différences de syntaxe, les trois frameworks reposent sur des concepts similaires.

Dans les trois applications, j'ai retrouvé :

- Une architecture basée sur des composants réutilisables.
- La transmission de données entre les composants avec les props.
- La gestion d'états qui évoluent pendant l'utilisation de l'application.
- La mise à jour automatique de l'interface lorsque les données changent.
- Le rendu conditionnel.
- Le rendu dynamique de listes.
- La gestion des événements utilisateur.
- La gestion des formulaires.
- Le déclenchement d'opérations lors du montage des composants.
- La récupération asynchrone de données.
- La séparation des responsabilités entre les composants, les données et les services.

Par exemple, dans les trois versions de l'application, la section Insights possède les mêmes responsabilités : récupérer des données, afficher un indicateur de chargement, gérer les erreurs et générer les cartes correspondant aux articles récupérés.

La logique fonctionnelle reste identique. Ce sont principalement les mécanismes permettant de déclarer les états, de les modifier et de les afficher qui changent.

### Principales différences

| Concept | React | Vue.js | Svelte 5 |
| --- | --- | --- | --- |
| Composants | Fonctions JavaScript avec JSX | Single File Components | Composants `.svelte` |
| Template | JSX | HTML enrichi de directives | HTML enrichi de blocs et de directives |
| Props | Paramètres de fonction | `defineProps()` | `$props()` |
| État réactif | `useState()` | `ref()` | `$state()` |
| Modification d'un état | Fonction de mise à jour | Affectation avec `.value` | Affectation directe |
| Valeurs dérivées | Calcul direct ou `useMemo()` | `computed()` | `$derived()` |
| Montage | `useEffect()` avec `[]` | `onMounted()` | `onMount()` |
| Effets réactifs | `useEffect()` | `watchEffect()` | `$effect()` |
| Rendu conditionnel | Expressions JavaScript | `v-if` | `{#if}` |
| Rendu dynamique | `.map()` | `v-for` | `{#each}` |
| Formulaires | État et événements | `v-model` | `bind:value` |
| Communication enfant-parent | Callbacks | Événements personnalisés | Callbacks ou bindings |
| Mise à jour du DOM | Réconciliation du DOM virtuel | DOM virtuel et optimisations du compilateur | Compilation et mises à jour réactives ciblées |

### Une approche davantage orientée vers la compilation

React et Vue.js utilisent un DOM virtuel pour représenter l'interface et déterminer les modifications à appliquer au DOM réel.

Vue utilise également un compilateur qui analyse les templates afin d'optimiser les mises à jour effectuées pendant l'exécution.

Svelte adopte une approche différente. Son compilateur transforme les composants `.svelte` en JavaScript pendant la compilation.

Avec Svelte 5, les runes permettent notamment d'indiquer quelles données sont réactives et quelles valeurs dépendent de ces données. Le code compilé s'appuie sur le runtime de Svelte pour suivre les dépendances réactives et effectuer les mises à jour nécessaires.

Svelte n'utilise pas de DOM virtuel pour effectuer ces mises à jour.

Cette approche ne signifie pas que Svelte ne possède aucun runtime, mais qu'une partie importante du travail est réalisée pendant la compilation.

Cette troisième implémentation m'a permis de comprendre que plusieurs frameworks peuvent produire un résultat visuellement identique tout en utilisant des mécanismes internes différents.

## 3. Les composants Svelte

### Organisation d'un composant

Svelte utilise des fichiers portant l'extension `.svelte`.

Un composant peut contenir trois parties :

- Une balise `<script>` pour les imports, les propriétés, les états et la logique JavaScript.
- Une structure HTML enrichie par la syntaxe de Svelte pour décrire l'interface.
- Une balise `<style>` facultative pour les styles spécifiques au composant.

Contrairement à Vue.js, Svelte ne nécessite pas de balise `<template>` pour délimiter la structure de l'interface.

Dans notre application, les styles sont principalement définis avec Tailwind CSS et le fichier `global.css`. Il n'est donc pas nécessaire d'ajouter une balise `<style>` dans chaque composant.

### Exemple du composant StatCard

Le composant `StatCard` est utilisé plusieurs fois dans la section Hero afin d'afficher différentes statistiques.

Dans React, sa version simplifiée est la suivante :

```jsx
function StatCard({ value, label }) {
  return (
    <div className="card-stat">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  )
}

export default StatCard
```

Dans Vue.js :

```html
<script setup>
defineProps({
  value: { type: String, required: true },
  label: { type: String, required: true }
})
</script>

<template>
  <div class="card-stat">
    <strong>{{ value }}</strong>
    <span>{{ label }}</span>
  </div>
</template>
```

Dans Svelte 5 :

```svelte
<script>
  /** @type {{ value: string, label: string }} */
  let { value, label } = $props()
</script>

<div class="card-stat">
  <strong>{value}</strong>
  <span>{label}</span>
</div>
```

Les trois composants possèdent les mêmes responsabilités et reçoivent les mêmes données.

Dans Svelte, il n'est pas nécessaire de déclarer une fonction principale, d'utiliser `return` ou d'écrire explicitement `export default`.

Comme dans Vue, la logique JavaScript est séparée visuellement de la structure HTML. Cependant, Svelte supprime également la balise `<template>`.

### Observations pendant la migration

La découverte de Vue.js m'avait déjà permis de comprendre l'intérêt de séparer la logique JavaScript de l'affichage.

Cette connaissance a facilité la lecture des composants Svelte.

J'ai trouvé la structure des composants Svelte particulièrement concise pour les composants simples, comme `StatCard`, `SectionBadge` ou `SocialLink`.

La syntaxe combine certains éléments que je connaissais déjà :

- Une structure HTML proche des templates Vue.
- Des accolades simples similaires à celles de JSX.
- Une déclaration des props par déstructuration, proche de React.

La principale nouveauté concernait les runes et leur utilisation dans la partie JavaScript.

## 4. Les templates et la syntaxe

### Fonctionnement des templates Svelte

Les templates Svelte utilisent une syntaxe proche du HTML classique.

Les expressions JavaScript sont intégrées avec des accolades simples.

Exemple simplifié provenant de l'affichage des articles Insights :

```svelte
<h3 class="text-sm font-bold">{title}</h3>
<img src={image} alt={title} />
```

Cette syntaxe reprend les accolades simples utilisées dans React, mais conserve les attributs HTML classiques de Vue.js.

Contrairement à React, Svelte utilise notamment `class` et `for` au lieu de `className` et `htmlFor`.

Contrairement à Vue, il n'est pas nécessaire d'utiliser les doubles accolades pour les interpolations ou le préfixe `:` pour les attributs dynamiques.

### Comparaison des syntaxes

| Utilisation | React | Vue.js | Svelte |
| --- | --- | --- | --- |
| Classe statique | `className="card"` | `class="card"` | `class="card"` |
| Classe dynamique | `className={classes}` | `:class="classes"` | `class={classes}` |
| Affichage d'une variable | `{title}` | `{{ title }}` | `{title}` |
| Adresse d'une image | `src={image}` | `:src="image"` | `src={image}` |
| Texte alternatif | `alt={title}` | `:alt="title"` | `alt={title}` |
| Association d'un label | `htmlFor={name}` | `:for="name"` | `for={name}` |
| Événement au clic | `onClick={handler}` | `@click="handler"` | `onclick={handler}` |
| Attribut désactivé | `disabled={isSending}` | `:disabled="isSending"` | `disabled={isSending}` |

Svelte présente une syntaxe relativement homogène pour la transmission de valeurs dynamiques.

Une expression JavaScript est généralement placée entre accolades, qu'elle soit utilisée dans le contenu d'une balise ou dans un attribut.

Cette cohérence m'a permis de retrouver certaines habitudes acquises pendant le projet React, sans devoir réutiliser toutes les conventions spécifiques à JSX.

### Gestion des classes CSS dynamiques

La gestion des classes dynamiques est utilisée dans plusieurs composants de l'application.

Par exemple, dans `InsightCard`, le premier article doit occuper davantage d'espace dans la grille.

Dans React, cette condition est intégrée à une chaîne de caractères :

```jsx
<article className={`group relative min-h-80 ${
  index === 0 ? 'sm:col-span-2' : ''
}`}>
```

Dans Vue, les classes statiques et dynamiques peuvent être séparées :

```html
<article
  class="group relative min-h-80"
  :class="index === 0 ? 'sm:col-span-2' : ''"
>
```

Dans Svelte, il est possible d'utiliser une expression JavaScript directement dans l'attribut `class`.

```svelte
<article class={`group relative min-h-80 ${
  index === 0 ? 'sm:col-span-2' : ''
}`}>
```

Svelte permet également de calculer des classes à partir de valeurs réactives avec `$derived()`.

Dans notre application, cette approche est utile lorsque les classes dépendent de plusieurs propriétés, notamment dans les composants de formulaire et les boutons.

Le résultat visuel reste identique dans les trois versions.

### Avantages et limites observés

| Approche | Avantages | Limites |
| --- | --- | --- |
| React | Grande flexibilité grâce à JavaScript et JSX. | Les conditions et les expressions imbriquées peuvent rendre le JSX plus difficile à lire. |
| Vue.js | Templates proches du HTML et directives adaptées aux besoins courants. | Nécessite de distinguer plusieurs syntaxes pour les interpolations, les attributs et les événements. |
| Svelte | Syntaxe concise, attributs HTML classiques et utilisation cohérente des accolades. | Nécessite d'apprendre les blocs spécifiques et les conventions liées aux runes. |

Svelte m'a semblé relativement accessible après avoir étudié React et Vue.js.

Certaines syntaxes sont proches de JavaScript classique, mais il reste nécessaire de comprendre les fonctionnalités spécifiques au compilateur Svelte.

## 5. Les props et le flux de données

### Déclaration des props avec `$props()`

Dans Svelte 5, les propriétés d'un composant sont récupérées avec la rune `$props()`.

Cette rune permet notamment de déstructurer directement les propriétés reçues.

```svelte
<script>
  let { value, label } = $props()
</script>
```

Cette syntaxe rappelle la déstructuration utilisée dans les paramètres des composants React.

Dans React :

```jsx
function StatCard({ value, label }) {
  // Logique du composant
}
```

Dans Vue :

```javascript
defineProps({
  value: { type: String, required: true },
  label: { type: String, required: true }
})
```

Dans Svelte :

```javascript
let { value, label } = $props()
```

Dans les trois cas, le composant reçoit des informations provenant de son parent.

La manière de déclarer ces informations change, mais leur rôle reste identique.

### Déclaration des valeurs par défaut

Svelte permet de définir des valeurs par défaut directement pendant la déstructuration.

Cette fonctionnalité est notamment utile dans `FormField`, où le type de champ possède une valeur par défaut.

Dans React :

```jsx
function FormField({ type = 'text' }) {
  // Logique du composant
}
```

Dans Vue :

```javascript
defineProps({
  type: { type: String, default: 'text' }
})
```

Dans Svelte :

```javascript
let { type = 'text' } = $props()
```

La syntaxe de Svelte est ici très proche de JavaScript classique et de React.

### Typage des props avec JSDoc

L'une des différences importantes rencontrées pendant la migration concerne le typage des propriétés.

Dans Vue, les types peuvent être déclarés directement dans `defineProps()`.

Dans notre projet Svelte, qui utilise JavaScript et non TypeScript, j'ai utilisé JSDoc pour préciser les types attendus.

Exemple simplifié de `StatCard.svelte` :

```javascript
/** @type {{ value: string, label: string }} */
let { value, label } = $props()
```

JSDoc permet d'indiquer aux outils d'analyse et à l'éditeur que les propriétés `value` et `label` doivent être des chaînes de caractères.

Pour les composants recevant davantage de propriétés, cette documentation peut également préciser les propriétés facultatives et les types complexes.

Cette approche ne constitue pas une validation des types pendant l'exécution. Elle permet principalement d'améliorer l'analyse statique, l'autocomplétion et la compréhension du code.

La migration m'a ainsi permis de découvrir une manière de typer du JavaScript sans convertir l'ensemble du projet en TypeScript.

### Transmission des classes CSS

Dans React, le composant `SectionTitle` recevait explicitement une propriété `className`.

Dans Vue, les classes pouvaient être transmises automatiquement à l'élément racine grâce aux Fallthrough Attributes.

Svelte nécessite de gérer explicitement les propriétés et attributs que l'on souhaite appliquer à l'élément HTML généré.

Cette différence est importante lors de la migration d'un composant Vue vers Svelte, car il ne faut pas supposer que les attributs seront automatiquement transmis de la même manière.

Elle m'a permis de mieux comprendre que le comportement d'un composant ne dépend pas uniquement de son template, mais également de la manière dont le framework gère ses propriétés.

### Le flux de données

Dans les trois frameworks, le parent transmet des données à ses composants enfants.

Par exemple, la section Features transmet à chaque `FeatureCard` son titre, sa description, son icône et son délai d'animation.

Le composant enfant utilise ces propriétés pour construire son interface.

Svelte permet également d'autoriser explicitement une liaison bidirectionnelle avec `$bindable()`.

Cette fonctionnalité a été utilisée pour les champs du formulaire de contact et sera détaillée dans la partie consacrée aux formulaires.

Le principe architectural reste identique : les données doivent posséder un propriétaire clairement identifié et les échanges entre composants doivent rester compréhensibles.

## 6. Gestion des états et réactivité

### Le modèle de réactivité de Svelte 5

Svelte 5 introduit les runes, qui sont des syntaxes reconnues par son compilateur.

Les principales runes utilisées dans notre application sont :

| Rune | Responsabilité |
| --- | --- |
| `$props()` | Récupérer les propriétés d'un composant. |
| `$state()` | Déclarer une donnée réactive. |
| `$derived()` | Calculer une valeur à partir de dépendances réactives. |
| `$bindable()` | Autoriser une liaison bidirectionnelle sur une propriété. |

Svelte propose également `$effect()` pour exécuter des effets réactifs.

Dans notre application, les besoins principaux liés au montage des composants sont couverts par `onMount()`.

Les runes ne sont pas des fonctions JavaScript ordinaires importées depuis une bibliothèque. Elles font partie de la syntaxe comprise par le compilateur Svelte.

### Comparaison avec le menu mobile

Le menu mobile constitue un exemple simple de gestion d'un état booléen.

Dans React :

```jsx
const [isMenuOpen, setIsMenuOpen] = useState(false)
```

Pour modifier cet état :

```javascript
setIsMenuOpen(!isMenuOpen)
```

Dans Vue :

```javascript
const isMenuOpen = ref(false)
```

Pour modifier cet état dans le script :

```javascript
isMenuOpen.value = !isMenuOpen.value
```

Dans Svelte :

```javascript
let isMenuOpen = $state(false)
```

Pour modifier cet état :

```javascript
isMenuOpen = !isMenuOpen
```

Les trois versions permettent d'obtenir exactement le même comportement.

Svelte supprime cependant la nécessité d'utiliser une fonction de mise à jour ou d'accéder à une propriété `.value`.

### Comparaison des manipulations d'état

| Action | React | Vue.js | Svelte |
| --- | --- | --- | --- |
| Initialiser un état | `useState(false)` | `ref(false)` | `$state(false)` |
| Lire une valeur dans le script | `isMenuOpen` | `isMenuOpen.value` | `isMenuOpen` |
| Modifier une valeur | `setIsMenuOpen(true)` | `isMenuOpen.value = true` | `isMenuOpen = true` |
| Inverser un booléen | `setIsMenuOpen(!isMenuOpen)` | `isMenuOpen.value = !isMenuOpen.value` | `isMenuOpen = !isMenuOpen` |
| Afficher la valeur | `{isMenuOpen}` | `{{ isMenuOpen }}` | `{isMenuOpen}` |

Dans Svelte, la manipulation des états est proche de celle des variables JavaScript classiques.

Il faut cependant distinguer une variable ordinaire d'une donnée déclarée avec `$state()`.

Une affectation sur une variable ordinaire ne garantit pas une mise à jour réactive de l'interface dans un composant utilisant les runes.

### Réactivité des objets

La gestion du formulaire de contact illustre une différence plus importante entre les trois frameworks.

Dans React :

```jsx
const [formData, setFormData] = useState({
  name: '',
  email: '',
  message: ''
})
```

Pour modifier un champ tout en conservant les autres propriétés :

```javascript
setFormData(previous => ({
  ...previous,
  [name]: value
}))
```

Dans Vue :

```javascript
const formData = ref({
  name: '',
  email: '',
  message: ''
})
```

Une propriété peut être modifiée directement dans le script :

```javascript
formData.value.name = newValue
```

Dans Svelte :

```javascript
let formData = $state({
  name: '',
  email: '',
  message: ''
})
```

Une propriété peut être modifiée directement :

```javascript
formData.name = newValue
```

Avec `$state()`, les objets simples et les tableaux bénéficient d'une réactivité profonde grâce à des proxies.

Svelte peut ainsi détecter les modifications apportées aux propriétés internes de l'objet.

Dans notre formulaire React, il était nécessaire de créer un nouvel objet à chaque modification afin de respecter le fonctionnement de l'état React.

Dans Svelte, cette opération n'est plus nécessaire pour les propriétés de notre objet réactif.

Cette différence réduit la quantité de code nécessaire à certaines manipulations.

Elle ne signifie pas que toutes les données JavaScript sont automatiquement réactives. Le comportement dépend de la manière dont elles sont déclarées et de leur type.

### Les valeurs dérivées avec `$derived()`

Le formulaire contient plusieurs validations qui dépendent directement de ses données.

Par exemple, le nom doit contenir au moins deux caractères.

Dans React :

```javascript
const isNameValid = formData.name.trim().length >= 2
```

Cette expression est recalculée lors du rendu du composant.

Dans Vue :

```javascript
const isNameValid = computed(
  () => formData.value.name.trim().length >= 2
)
```

Dans Svelte :

```javascript
let isNameValid = $derived(
  formData.name.trim().length >= 2
)
```

La validité globale du formulaire dépend également des validations individuelles.

Dans Vue :

```javascript
const isFormValid = computed(
  () => isNameValid.value &&
        isEmailValid.value &&
        isMessageValid.value
)
```

Dans Svelte :

```javascript
let isFormValid = $derived(
  isNameValid &&
  isEmailValid &&
  isMessageValid
)
```

Svelte identifie les dépendances réactives utilisées dans l'expression.

Lorsque l'une de ces dépendances change, la valeur dérivée est invalidée et peut être recalculée lorsqu'elle est nécessaire.

La rune `$derived()` évite ainsi de maintenir manuellement un état supplémentaire pour une valeur qui peut être calculée à partir d'autres données.

Dans Vue, `computed()` répond à un besoin similaire.

React permet également de mémoriser certains calculs avec `useMemo()`, mais cette mémorisation n'était pas nécessaire pour les validations simples de notre application.

### Les différences de réactivité

Dans React, la mise à jour d'un état provoque normalement une nouvelle exécution de la fonction du composant. React détermine ensuite les modifications à appliquer à l'interface.

Vue utilise un système de suivi des dépendances réactives. Lorsqu'une référence ou une propriété réactive change, les effets et les rendus qui en dépendent peuvent être déclenchés.

Svelte combine la compilation des composants et un système de réactivité permettant de mettre à jour les parties de l'interface dépendantes des données modifiées.

Dans les trois cas, le développeur n'a pas besoin de modifier manuellement le DOM pour actualiser les informations affichées.

### Enseignements tirés de la réactivité

Avant ces projets, je pouvais principalement associer la réactivité à la capacité d'un framework à mettre automatiquement l'interface à jour.

La comparaison des trois frameworks m'a permis de comprendre que cette fonctionnalité peut reposer sur différents mécanismes.

React utilise des états et des fonctions de mise à jour.

Vue utilise notamment des références réactives accessibles avec `.value`.

Svelte utilise des runes permettant de manipuler des données réactives avec une syntaxe proche de celle des variables JavaScript classiques.

Dans le cadre de notre application, j'ai trouvé la gestion des états avec Svelte plus directe, particulièrement pour les objets du formulaire et les validations qui en dépendent.

## 7. Le rendu conditionnel et dynamique

### Le rendu conditionnel avec `{#if}`

Svelte utilise des blocs spécifiques pour afficher ou masquer des éléments en fonction d'une condition.

Le menu mobile permet de comparer simplement les trois approches.

Dans React :

```jsx
{isMenuOpen ? <X /> : <Menu />}
```

Dans Vue :

```html
<X v-if="isMenuOpen" />
<Menu v-else />
```

Dans Svelte :

```svelte
{#if isMenuOpen}
  <X />
{:else}
  <Menu />
{/if}
```

Svelte distingue explicitement le début du bloc, les cas alternatifs et la fin du bloc.

Contrairement à Vue, la condition n'est pas placée directement sur une balise HTML ou sur un composant.

Elle encadre l'ensemble des éléments concernés.

### Gestion de plusieurs états d'affichage

La section Insights utilise trois états d'affichage principaux :

- Le chargement des données.
- L'affichage d'un message d'erreur.
- L'affichage des articles lorsque les données sont disponibles.

Dans React, ces situations peuvent être distinguées avec des expressions conditionnelles JavaScript.

Dans Vue, elles sont gérées avec `v-if`, `v-else-if` et `v-else`.

Dans Svelte, elles sont gérées avec les blocs `{#if}`, `{:else if}` et `{:else}`.

Exemple simplifié de la section Insights :

```svelte
{#if isLoading}
  <div>Loading insights...</div>
{:else if error}
  <p>{error}</p>
{:else}
  <!-- Affichage des cartes -->
{/if}
```

Cette structure permet d'identifier rapidement les différents états de l'interface.

Elle m'a semblé particulièrement lisible lorsque plusieurs éléments HTML doivent être regroupés dans une même condition.

La logique fonctionnelle reste identique à celle des versions React et Vue.

### Le rendu dynamique avec `{#each}`

Svelte utilise le bloc `{#each}` pour parcourir un tableau et générer des éléments à partir de ses données.

La section About constitue un exemple commun aux trois applications.

Dans React :

```jsx
{steps.map((step) => (
  <div key={step.number}>
    <h3>{step.title}</h3>
    <p>{step.description}</p>
  </div>
))}
```

Dans Vue :

```html
<div v-for="step in steps" :key="step.number">
  <h3>{{ step.title }}</h3>
  <p>{{ step.description }}</p>
</div>
```

Dans Svelte :

```svelte
{#each steps as step (step.number)}
  <div>
    <h3>{step.title}</h3>
    <p>{step.description}</p>
  </div>
{/each}
```

Comme dans Vue, Svelte ne nécessite pas de fonction fléchée pour parcourir les données dans le template.

La syntaxe `{#each}` permet également de délimiter explicitement la zone répétée.

### Utilisation de l'index

La section Features utilise l'index des fonctionnalités afin de calculer progressivement le délai des animations AOS.

Exemple simplifié en Svelte :

```svelte
{#each features as feature, index (feature.title)}
  <FeatureCard
    icon={feature.icon}
    title={feature.title}
    description={feature.description}
    delay={index * 100}
  />
{/each}
```

Dans cet exemple, `feature.title` constitue la clé de l'élément, tandis que `index` sert uniquement à calculer le délai d'animation.

Les clés permettent d'associer les éléments affichés à leurs données de manière stable.

Dans Svelte, un bloc `{#each}` peut être utilisé sans clé explicite. Cependant, une clé stable est particulièrement utile lorsque les éléments peuvent être ajoutés, supprimés ou réorganisés.

La compréhension du rôle des clés dans React et Vue m'a permis de retrouver directement ce concept dans Svelte.

### Les composants dynamiques

Notre application utilise plusieurs composants capables d'afficher dynamiquement une balise HTML ou un autre composant.

Svelte distingue ces deux situations.

#### Balises HTML dynamiques

Le composant `SectionTitle` reçoit une propriété `as` permettant de choisir le niveau du titre, notamment `h1` ou `h2`.

Dans React :

```jsx
function SectionTitle({ as: Tag, title }) {
  return <Tag>{title}</Tag>
}
```

Dans Vue :

```html
<component :is="as">
  {{ title }}
</component>
```

Dans Svelte :

```svelte
<svelte:element this={as}>
  {title}
</svelte:element>
```

L'élément spécial `<svelte:element>` permet de déterminer dynamiquement la balise HTML à générer.

#### Composants dynamiques

Dans `FeatureCard`, les icônes Lucide sont transmises par les données des fonctionnalités.

Dans React, une référence de composant peut être utilisée sous un nom commençant par une majuscule.

Dans Vue, l'affichage dynamique est réalisé avec `<component :is="icon">`.

Dans Svelte 5, une référence de composant peut également être utilisée directement sous un nom commençant par une majuscule.

Exemple simplifié :

```svelte
<script>
  let { icon: Icon } = $props()
</script>

<Icon class="w-5 h-5" />
```

La propriété `icon` est récupérée sous le nom `Icon` grâce à la déstructuration JavaScript.

Svelte peut alors interpréter cette référence comme un composant.

Dans les composants utilisant les runes de Svelte 5, il n'est pas nécessaire d'utiliser l'ancienne syntaxe `<svelte:component>` pour rendre dynamique cette référence.

Cette différence m'a permis de mieux comprendre la distinction entre une balise HTML choisie dynamiquement et un composant transmis par une propriété.

#### Ressources graphiques

Comme dans React et Vue, les fichiers SVG importés dans `SocialLink` représentent des ressources graphiques et non des références de composants Lucide.

Ils restent donc affichés avec une balise HTML `<img>`.

Cette distinction ne dépend pas du framework, mais de la nature des données transmises au composant.

### Bilan du rendu dynamique

Dans le cadre de notre application, les blocs Svelte permettent de réduire certaines expressions JavaScript directement présentes dans les templates.

Ils offrent une structure explicite pour les conditions et les répétitions.

La principale difficulté consiste à apprendre leurs délimiteurs et à distinguer les fonctionnalités spécifiques au template de celles appartenant au JavaScript classique.

## 8. Le cycle de vie et les effets

### Le montage des composants avec `onMount()`

Dans notre application, le cycle de vie des composants est principalement utilisé pour deux opérations :

- Initialiser les animations AOS.
- Récupérer les données de la section Insights.

Svelte utilise la fonction `onMount()` pour déclencher une opération après le montage du composant dans le DOM.

Cette fonction est importée depuis `svelte`.

### Comparaison de l'initialisation d'AOS

Dans React :

```jsx
useEffect(() => {
  AOS.init({
    duration: 800,
    once: true,
    offset: 80
  })
}, [])
```

Dans Vue :

```javascript
onMounted(() => {
  AOS.init({
    duration: 800,
    once: true,
    offset: 80
  })
})
```

Dans Svelte :

```javascript
onMount(() => {
  AOS.init({
    duration: 800,
    once: true,
    offset: 80
  })
})
```

La logique d'initialisation d'AOS est identique dans les trois versions.

La différence concerne le mécanisme utilisé pour déterminer le moment où cette logique doit être exécutée.

Svelte et Vue possèdent ici des syntaxes très proches.

Aucun tableau de dépendances n'est nécessaire avec `onMount()` ou `onMounted()`.

### Chargement asynchrone des Insights

La section Insights utilise un service indépendant du framework afin de récupérer les données depuis un fichier JSON.

Ce service est appelé avec `getInsights()`.

Dans la version Svelte, la logique de récupération des données peut être représentée de manière simplifiée ainsi :

```javascript
onMount(async () => {
  try {
    const data = await getInsights()
    insights = data
  } catch (newError) {
    error = newError instanceof Error
      ? newError.message
      : 'An error occurred'
  } finally {
    isLoading = false
  }
})
```

Les instructions `async`, `await`, `try`, `catch` et `finally` sont identiques aux versions précédentes.

La principale différence concerne la mise à jour des états.

Dans React, il faut utiliser les fonctions associées aux états :

```javascript
setInsights(data)
setIsLoading(false)
```

Dans Vue :

```javascript
insights.value = data
isLoading.value = false
```

Dans Svelte :

```javascript
insights = data
isLoading = false
```

Le service `getInsights()` n'a pas nécessité de réécriture complète.

Cette partie de la migration montre que les opérations asynchrones appartiennent principalement à JavaScript.

Le framework intervient surtout dans le déclenchement de l'opération et dans la synchronisation entre les données récupérées et l'interface utilisateur.

### Distinction entre montage et effets réactifs

Il est important de ne pas considérer `onMount()` comme un équivalent de toutes les utilisations de `useEffect()`.

Dans React, `useEffect()` peut être utilisé pour synchroniser un composant avec un système externe et réexécuter un effet lorsque ses dépendances changent.

Vue distingue notamment le montage avec `onMounted()` et les effets réactifs avec `watch()` ou `watchEffect()`.

Svelte distingue également le montage avec `onMount()` et les effets réactifs avec `$effect()`.

| Besoin | React | Vue.js | Svelte |
| --- | --- | --- | --- |
| Initialisation après le montage | `useEffect()` avec `[]` | `onMounted()` | `onMount()` |
| Exécution selon des dépendances | `useEffect()` | `watch()` ou `watchEffect()` | `$effect()` |
| Calcul d'une valeur dérivée | Calcul direct ou `useMemo()` | `computed()` | `$derived()` |

Dans notre application, les besoins liés à AOS et au chargement initial des Insights sont couverts par les mécanismes de montage.

Je n'ai donc pas eu besoin de remplacer systématiquement chaque `useEffect()` par `$effect()`.

Cette distinction montre qu'une migration ne consiste pas simplement à rechercher une équivalence syntaxique pour chaque fonction.

Il faut également comprendre le rôle de la fonctionnalité utilisée dans le composant d'origine.

## 9. Les formulaires et les événements

### Architecture du formulaire

Le formulaire de contact constitue l'un des exemples les plus intéressants pour comparer les trois frameworks.

Dans les trois applications, son architecture repose sur deux composants principaux :

- `ContactForm`, qui possède les données et gère la validation et la soumission.
- `FormField`, qui affiche un champ de formulaire réutilisable.

Les règles de validation et le comportement utilisateur restent identiques.

La principale différence concerne la synchronisation des données entre le formulaire et ses champs.

### Gestion des champs dans React

Dans React, le parent transmet la valeur du champ et une fonction de modification.

```jsx
<FormField
  value={formData.name}
  onChange={handleChange}
/>
```

La fonction `handleChange()` récupère les informations de l'événement et met à jour l'objet contenant les données du formulaire.

```javascript
function handleChange(event) {
  const { name, value } = event.target

  setFormData(previous => ({
    ...previous,
    [name]: value
  }))
}
```

Cette approche rend le flux de données explicite, mais nécessite une fonction supplémentaire pour synchroniser les champs.

### Gestion des champs dans Vue

Dans Vue, la synchronisation est réalisée avec `v-model:value`.

```html
<FormField v-model:value="formData.name" />
```

Le composant enfant reçoit la propriété `value` et transmet les modifications grâce à un événement personnalisé.

```javascript
const emit = defineEmits(['update:value'])
```

Le champ utilise ensuite cet événement :

```html
<input
  :value="value"
  @input="emit('update:value', $event.target.value)"
>
```

Le parent peut ainsi mettre automatiquement à jour la donnée correspondante.

La fonction générique `handleChange()` utilisée dans React n'est plus nécessaire.

### Gestion des champs dans Svelte

Dans Svelte, la synchronisation est réalisée avec la directive `bind:value`.

Dans le composant parent :

```svelte
<FormField bind:value={formData.name} />
```

Pour autoriser cette liaison, le composant enfant doit déclarer sa propriété comme compatible avec un binding.

Exemple simplifié dans `FormField.svelte` :

```svelte
<script>
  let { value = $bindable('') } = $props()
</script>

<input bind:value={value} />
```

La rune `$bindable()` indique que la propriété peut être liée à une donnée du parent.

La directive `bind:value` synchronise ensuite la valeur du champ avec cette propriété.

Lorsque l'utilisateur modifie le champ, la nouvelle valeur est répercutée dans l'état du formulaire parent.

Contrairement à notre implémentation Vue, il n'est pas nécessaire de déclarer explicitement un événement personnalisé `update:value`.

Contrairement à React, il n'est pas nécessaire de transmettre une fonction `handleChange()`.

La liaison bidirectionnelle reste néanmoins explicite grâce à `$bindable()` et à la directive `bind:`.

### Comparaison de la synchronisation

| Responsabilité | React | Vue.js | Svelte |
| --- | --- | --- | --- |
| Stocker les données | `useState()` | `ref()` | `$state()` |
| Transmettre la valeur | Prop `value` | `v-model:value` | `bind:value` |
| Autoriser la modification | Callback | `defineEmits()` | `$bindable()` |
| Déclencher la modification | `onChange` | `emit('update:value', ...)` | Binding du champ |
| Modifier les données du parent | Setter | Mise à jour de la référence | Mise à jour de la donnée liée |

L'architecture reste identique dans les trois projets.

Le composant `ContactForm` reste responsable des données, tandis que `FormField` reste responsable de l'affichage et de la saisie.

Svelte simplifie le mécanisme de synchronisation sans supprimer cette séparation des responsabilités.

### Validation du formulaire

Les règles de validation ont été conservées :

- Le nom doit contenir au moins deux caractères.
- L'adresse email doit contenir un caractère `@` et au moins un point selon la validation personnalisée du projet.
- Le message doit contenir au moins dix caractères.
- Les champs sont obligatoires.
- Le bouton de soumission doit être désactivé lorsque le formulaire est invalide ou en cours d'envoi.

Dans Svelte, les validations sont déclarées avec `$derived()`.

Exemple simplifié :

```javascript
let isNameValid = $derived(
  formData.name.trim().length >= 2
)

let isEmailValid = $derived(
  formData.email.includes('@') &&
  formData.email.includes('.')
)

let isMessageValid = $derived(
  formData.message.trim().length >= 10
)

let isFormValid = $derived(
  isNameValid &&
  isEmailValid &&
  isMessageValid
)
```

Les valeurs sont automatiquement liées aux données du formulaire.

Lorsque l'utilisateur modifie un champ, les validations concernées sont mises à jour et l'interface peut afficher les messages d'aide correspondants.

Cette logique est proche des propriétés calculées de Vue, mais ne nécessite pas l'utilisation de `.value`.

### Gestion des événements

Svelte 5 permet de gérer les événements DOM avec des attributs tels que `onclick` ou `onsubmit`.

Exemple avec le menu mobile :

Dans React :

```jsx
<button onClick={() => setIsMenuOpen(!isMenuOpen)}>
```

Dans Vue :

```html
<button @click="isMenuOpen = !isMenuOpen">
```

Dans Svelte :

```svelte
<button onclick={() => isMenuOpen = !isMenuOpen}>
```

La syntaxe utilisée dans Svelte 5 est proche de JSX, mais les noms des événements suivent une écriture en minuscules.

Lors de la migration, il a été nécessaire de distinguer cette syntaxe moderne de l'ancienne syntaxe de Svelte utilisant des directives telles que `on:click`.

### Soumission du formulaire

Dans React :

```jsx
<form onSubmit={handleSubmit}>
```

Dans Vue :

```html
<form @submit.prevent="handleSubmit">
```

Dans Svelte :

```svelte
<form onsubmit={handleSubmit}>
```

Dans Vue, le modificateur `.prevent` permet d'empêcher directement le comportement par défaut du navigateur.

Dans Svelte, cette opération est réalisée dans la fonction de soumission, comme dans notre version React.

Exemple simplifié :

```javascript
/** @param {SubmitEvent} event */
async function handleSubmit(event) {
  event.preventDefault()

  // Traitement du formulaire
}
```

Le commentaire JSDoc permet de préciser le type de l'événement reçu.

Cette précision améliore également l'analyse du code par l'éditeur.

### Réinitialisation du formulaire

Après la simulation de l'envoi, les données sont réinitialisées.

Dans React :

```javascript
setFormData({
  name: '',
  email: '',
  message: ''
})

setIsSending(false)
```

Dans Vue :

```javascript
formData.value = {
  name: '',
  email: '',
  message: ''
}

isSending.value = false
```

Dans Svelte :

```javascript
formData = {
  name: '',
  email: '',
  message: ''
}

isSending = false
```

Les trois versions produisent le même résultat.

Le formulaire simule uniquement un envoi. Il n'effectue aucune transmission réelle de données vers un serveur.

### Observations pendant la migration

La gestion des formulaires m'a semblé être l'une des différences les plus significatives entre les trois frameworks.

React demande une gestion explicite des modifications avec les états et les callbacks.

Vue simplifie cette gestion grâce à `v-model`, mais nécessite de comprendre les événements personnalisés lorsque la liaison concerne un composant enfant.

Svelte permet d'obtenir une synchronisation similaire avec `$bindable()` et `bind:value`.

Dans notre application, cette dernière approche permet de réduire la quantité de code consacrée à la synchronisation des champs.

Elle nécessite cependant de comprendre précisément quelles propriétés peuvent être modifiées par un composant enfant et pourquoi leur liaison bidirectionnelle est autorisée.

## 10. Organisation des projets

### Architecture commune

L'architecture générale a été conservée pendant les deux migrations.

```text
src/
├── assets/
│   └── icons/
├── components/
│   ├── cards/
│   ├── forms/
│   ├── layout/
│   ├── sections/
│   └── ui/
├── data/
└── services/
```

Les 18 composants du dossier `components/` sont répartis en cinq catégories.

| Dossier | Responsabilité |
| --- | --- |
| `cards/` | Cartes réutilisables pour les statistiques, les fonctionnalités et les articles. |
| `forms/` | Formulaire de contact et champs de saisie. |
| `layout/` | Structure générale, navigation et pied de page. |
| `sections/` | Sections principales de l'application. |
| `ui/` | Boutons, titres et autres éléments d'interface réutilisables. |

Cette organisation a permis de migrer progressivement les composants indépendants avant de les intégrer dans leurs composants parents.

### Réutilisation des données et des services

Les fichiers contenant les données des fonctionnalités, des étapes et des liens de navigation ont pu être réutilisés.

Certaines adaptations ont néanmoins été nécessaires lorsque ces fichiers contenaient des références à des composants d'icônes propres à un framework.

Par exemple, le fichier `features.js` devait utiliser les imports correspondant à la bibliothèque Lucide Svelte plutôt que Lucide React ou Lucide Vue.

Le service `insightsService.js` a pu être conservé, car sa responsabilité consiste principalement à récupérer des données avec JavaScript.

Les ressources graphiques, les classes Tailwind CSS et les styles globaux ont également été réutilisés.

Cette séparation entre la logique dépendante du framework et la logique JavaScript indépendante du framework a considérablement facilité la migration.

### Différences de configuration

| Élément | React | Vue.js | Svelte |
| --- | --- | --- | --- |
| Composants | `.jsx` | `.vue` | `.svelte` |
| Composant principal | `App.jsx` | `App.vue` | `App.svelte` |
| Point d'entrée | `main.jsx` | `main.js` | `main.js` |
| Plugin Vite | `@vitejs/plugin-react` | `@vitejs/plugin-vue` | `@sveltejs/vite-plugin-svelte` |
| Bibliothèque d'icônes | `lucide-react` | `lucide-vue-next` | `@lucide/svelte` |
| Analyse statique | ESLint React | ESLint Vue | ESLint Svelte |
| Styles | Tailwind CSS | Tailwind CSS | Tailwind CSS |
| Compilation | Vite | Vite | Vite |
| Déploiement | GitHub Pages | GitHub Pages | GitHub Pages |

Les configurations restent relativement proches, car les trois projets utilisent Vite et JavaScript.

Les principales adaptations concernent les dépendances spécifiques au framework, les plugins Vite, les règles ESLint et le montage de l'application.

### Conventions de nommage

Pendant la migration vers Vue, certains composants avaient été renommés afin de respecter la règle ESLint `vue/multi-word-component-names`.

Par exemple, `Header.jsx` était devenu `AppHeader.vue`.

Cette règle n'est pas une contrainte générale commune à tous les frameworks.

Dans Svelte, les noms de composants ont pu reprendre les conventions utilisées dans le projet React.

| React | Vue.js | Svelte |
| --- | --- | --- |
| `Header.jsx` | `AppHeader.vue` | `Header.svelte` |
| `Footer.jsx` | `AppFooter.vue` | `Footer.svelte` |
| `Brand.jsx` | `AppBrand.vue` | `Brand.svelte` |
| `Button.jsx` | `AppButton.vue` | `Button.svelte` |
| `Hero.jsx` | `HeroSection.vue` | `Hero.svelte` |
| `About.jsx` | `AboutSection.vue` | `About.svelte` |
| `Features.jsx` | `FeaturesSection.vue` | `Features.svelte` |
| `Insights.jsx` | `InsightsSection.vue` | `Insights.svelte` |
| `Contact.jsx` | `ContactSection.vue` | `Contact.svelte` |

Cette observation montre que certaines conventions de développement proviennent des outils et des règles configurés dans un projet, plutôt que des fonctionnalités fondamentales du framework.

### Importance de l'architecture

La migration a confirmé l'intérêt d'une architecture modulaire.

Un composant correctement séparé des autres parties de l'application peut être migré indépendamment.

Par exemple, il est possible de modifier la syntaxe de `StatCard` sans remettre en question le fonctionnement de la section Hero.

De la même manière, le service de récupération des Insights peut être conservé même lorsque le mécanisme de réactivité utilisé pour afficher les articles change.

Cette organisation facilite la maintenance, les tests, la compréhension du projet et son évolution vers une autre technologie.

## 11. Performances, compilation et déploiement

### Compilation des applications

Les trois applications ont été compilées avec Vite et déployées sur GitHub Pages dans des sous-dossiers distincts du même dépôt.

Les compilations réalisées pendant les projets React et Svelte ont notamment produit les résultats suivants :

| Ressource | React | Svelte |
| --- | ---: | ---: |
| JavaScript | 264,91 Ko | 104,18 Ko |
| JavaScript compressé avec gzip | 83,08 Ko | 37,29 Ko |
| CSS | 56,30 Ko | 136,89 Ko |
| CSS compressé avec gzip | 8,16 Ko | 22,39 Ko |

Dans les compilations observées, la taille du fichier JavaScript généré par Svelte est inférieure à celle du fichier JavaScript généré par React.

La taille du JavaScript compressé avec gzip est réduite d'environ 55 %.

En revanche, le fichier CSS généré dans la version Svelte est plus volumineux.

Ces observations montrent qu'il est nécessaire d'examiner l'ensemble des ressources générées et non uniquement le JavaScript.

Les différences peuvent notamment dépendre des bibliothèques utilisées, de leurs versions, des configurations de compilation et des ressources CSS intégrées.

Les valeurs présentées correspondent à des compilations réalisées pendant le développement. Elles ne constituent pas une mesure contrôlée du poids intrinsèque de chaque framework.

Les tailles de compilation de Vue ne sont pas présentées ici afin de ne pas introduire de valeurs qui n'ont pas été relevées dans des conditions comparables.

### Résultats Lighthouse

Les résultats des audits React et Vue proviennent de l'analyse comparative précédente.

Les résultats Svelte proviennent des audits effectués après le déploiement sur GitHub Pages.

| Critère | React en local | Vue en local | Vue sur GitHub Pages | Svelte sur GitHub Pages |
| --- | ---: | ---: | ---: | ---: |
| Performances | 99 | 99 | 100 | 100 |
| Accessibilité | 96 | 96 | 96 | 96 |
| Bonnes pratiques | 100 | 100 | 100 | 100 |
| SEO | 92 | 92 | 100 | 100 |

Les audits Svelte ont obtenu les mêmes résultats sur desktop et mobile.

Les scores de Svelte en production sont également identiques à ceux de Vue en production.

### Analyse des résultats SEO

Lors de la comparaison précédente, les audits locaux de React et Vue avaient obtenu un score SEO de 92.

Après investigation, le problème provenait du comportement du serveur de prévisualisation lorsqu'un fichier `robots.txt` inexistant était demandé.

Le serveur retournait le contenu de `index.html`, que Lighthouse interprétait comme un fichier `robots.txt` invalide.

Après le déploiement de Vue sur GitHub Pages, le score SEO était remonté à 100 sans modification de l'application.

La version Svelte déployée obtient également un score de 100.

Cette expérience montre qu'un résultat Lighthouse peut dépendre de l'environnement dans lequel l'application est exécutée.

Il serait donc incorrect d'attribuer directement l'amélioration du score SEO à un changement de framework.

### Analyse de l'accessibilité

Les trois applications obtiennent un score d'accessibilité de 96.

L'audit de la version Svelte identifie principalement des contrastes insuffisants sur certains éléments :

- Les boutons principaux.
- Les textes secondaires des cartes de statistiques.
- Certains textes de la section About.
- Les liens et les textes secondaires du Footer.

Ces limitations concernent les couleurs utilisées dans la charte graphique de l'application.

La charte graphique étant imposée par le projet et l'équivalence visuelle constituant une exigence de la migration, j'ai choisi de conserver les couleurs originales.

Une modification de ces couleurs aurait constitué un changement de design plutôt qu'une correction nécessaire à la migration vers Svelte.

Le rapport mentionne également une recommandation non notée concernant la description de liens possédant une même destination.

Ces résultats ne permettent pas de conclure que l'application est entièrement accessible. Lighthouse ne vérifie automatiquement qu'une partie des critères d'accessibilité.

### Déploiement

Les trois applications sont accessibles indépendamment sur GitHub Pages :

- [Application React](https://gwenp88.github.io/holbertonschool-agentic_ai/front_end-frameworks/react/)
- [Application Vue.js](https://gwenp88.github.io/holbertonschool-agentic_ai/front_end-frameworks/vue/)
- [Application Svelte](https://gwenp88.github.io/holbertonschool-agentic_ai/front_end-frameworks/svelte/)

Chaque application possède son propre dossier de déploiement dans la branche `gh-pages`.

Une configuration relative des chemins permet de conserver les différentes applications dans le même dépôt sans écraser les autres versions.

### Limites de la comparaison des performances

Les résultats montrent que les trois frameworks permettent d'obtenir de très bonnes performances pour notre application.

Cependant, ils ne permettent pas d'affirmer que Svelte est systématiquement plus rapide que React ou Vue.

L'application étudiée est une application monopage relativement limitée en volume de données et en complexité fonctionnelle.

Une comparaison plus approfondie nécessiterait notamment :

- Des conditions de test identiques.
- Plusieurs mesures pour chaque application.
- Des versions de dépendances précisément identifiées.
- Une analyse des ressources réellement transférées.
- Des scénarios utilisant davantage de composants et de données réactives.
- Des mesures des mises à jour de l'interface et de la consommation de ressources.

L'intérêt principal de ce projet reste la compréhension des frameworks et de leurs mécanismes, plutôt que l'établissement d'un classement général de leurs performances.

## 12. Migration assistée par l'intelligence artificielle

### Outil utilisé

J'ai utilisé ChatGPT comme outil d'accompagnement pendant la migration vers Svelte.

L'objectif n'était pas de générer automatiquement une application complète, mais de comprendre les concepts de Svelte et de réaliser progressivement la conversion des composants.

La migration a principalement été réalisée manuellement, en m'appuyant sur les explications, les exemples et les corrections proposés par l'intelligence artificielle.

### Méthode de travail

Pour chaque composant, j'ai suivi une démarche progressive :

1. Identifier les responsabilités du composant React.
2. Examiner son équivalent dans le projet Vue.js lorsque cela était utile.
3. Identifier les fonctionnalités propres à Svelte nécessaires à la conversion.
4. Comprendre les nouvelles syntaxes à partir d'explications et d'exemples.
5. Réaliser moi-même une première proposition de composant.
6. Faire relire et analyser cette proposition.
7. Corriger les erreurs identifiées.
8. Intégrer le composant dans son parent.
9. Vérifier son fonctionnement.

Cette méthode m'a permis de travailler sur une notion à la fois et de comprendre les mécanismes avant de les intégrer au projet.

Elle limite également le risque de recevoir une solution fonctionnelle sans comprendre les raisons pour lesquelles elle fonctionne.

### Apport des projets précédents

Le projet React constituait la référence fonctionnelle et visuelle de l'application.

Le projet Vue constituait une seconde référence particulièrement utile pour certaines notions.

Par exemple, la connaissance de `ref()` et de `computed()` a facilité la compréhension de `$state()` et de `$derived()`.

La compréhension de `v-model` et des événements personnalisés a également facilité la découverte de `$bindable()` et de `bind:value`.

Les habitudes acquises avec React ont été utiles pour comprendre la déstructuration des propriétés, l'utilisation des accolades et les références dynamiques de composants.

La migration vers Svelte a ainsi été facilitée par les connaissances acquises dans les deux projets précédents.

Je n'ai pas eu besoin de découvrir à nouveau les concepts de composants, d'états, de props ou de rendu dynamique. J'ai principalement dû comprendre la manière dont Svelte permet de les utiliser.

### Ce qui a bien fonctionné

L'intelligence artificielle a été particulièrement utile pour expliquer les équivalences entre les trois frameworks.

Elle m'a notamment accompagnée dans :

- La compréhension des runes de Svelte 5.
- La déclaration et le typage des propriétés.
- La conversion des templates.
- La gestion des états réactifs.
- La déclaration des valeurs dérivées.
- La compréhension des liaisons bidirectionnelles.
- La conversion des composants dynamiques.
- L'analyse des erreurs de syntaxe.
- L'identification des erreurs de typage.
- L'organisation des vérifications techniques et fonctionnelles.

Les comparaisons directes avec mes propres composants React et Vue ont été plus utiles que des exemples génériques sans lien avec le projet.

Elles permettaient de comprendre une nouvelle syntaxe tout en conservant une logique fonctionnelle déjà connue.

### Difficultés rencontrées et corrections manuelles

Plusieurs difficultés ont nécessité des explications supplémentaires et des corrections pendant la migration.

| Difficulté | Correction ou apprentissage |
| --- | --- |
| Déclaration des props | Compréhension de `$props()` et de la déstructuration des propriétés. |
| Typage des props | Utilisation de JSDoc pour préciser les types attendus. |
| Gestion des états | Distinction entre les variables ordinaires et les données déclarées avec `$state()`. |
| Validation des champs | Utilisation de `$derived()` pour les valeurs dépendant de données réactives. |
| Synchronisation des champs | Compréhension de `$bindable()` et de `bind:value`. |
| Balises HTML dynamiques | Utilisation de `<svelte:element>` dans `SectionTitle`. |
| Composants d'icônes dynamiques | Utilisation d'une référence de composant commençant par une majuscule. |
| Typage des tableaux | Déclaration explicite des types des données Insights. |
| Gestion des erreurs | Vérification du type des erreurs avec `instanceof Error`. |
| Typage des événements | Utilisation de JSDoc pour préciser notamment le type `SubmitEvent`. |
| Gestion des événements DOM | Utilisation de la syntaxe moderne `onclick` et `onsubmit`. |
| Montage de l'application | Correction de l'identifiant HTML utilisé par le point d'entrée Svelte. |

Ces difficultés montrent que la migration ne peut pas se limiter à un remplacement automatique des syntaxes.

Certaines modifications nécessitent de comprendre le fonctionnement du framework, les types manipulés et la communication entre les composants.

### Influence de la structure du projet sur la migration

L'organisation initiale de l'application React a facilité les deux migrations.

Les composants possédaient des responsabilités identifiables. Les données, les ressources et les services étaient séparés de l'interface.

Cette structure a permis de fournir à l'intelligence artificielle un contexte limité et précis pour chaque composant.

Il était ainsi plus facile de vérifier les propositions et d'identifier les modifications nécessaires.

À l'inverse, une application dans laquelle la logique, les données et l'affichage seraient fortement mélangés serait plus difficile à migrer et à analyser.

Une architecture claire améliore donc aussi bien la maintenance humaine que la qualité du travail assisté par intelligence artificielle.

### Vérification du code

Les propositions de l'intelligence artificielle ont été relues et adaptées progressivement.

Plusieurs vérifications ont été réalisées :

- Analyse du code avec ESLint.
- Compilation de production avec Vite.
- Vérification visuelle de l'application.
- Comparaison avec les maquettes fournies.
- Vérification du comportement responsive.
- Vérification du menu mobile.
- Vérification du chargement des Insights.
- Simulation d'une erreur de récupération des données.
- Vérification de l'indicateur de chargement.
- Vérification des validations du formulaire.
- Vérification de la simulation de soumission.
- Vérification de l'application après son déploiement.
- Audits Lighthouse sur desktop et mobile.

Ces vérifications sont complémentaires.

ESLint permet de détecter certains problèmes statiques, tandis que la compilation permet de vérifier que le projet peut être transformé en fichiers de production.

Les tests dans le navigateur permettent de vérifier le fonctionnement réel des composants et de leurs interactions.

Lighthouse apporte des informations supplémentaires concernant les performances, l'accessibilité, les bonnes pratiques et le SEO.

Aucun de ces outils ne permet, à lui seul, de garantir le fonctionnement complet d'une application.

## 13. Perspective professionnelle

### Capacité d'adaptation à un nouveau framework

Ces trois projets m'ont permis de constater qu'une partie importante des connaissances acquises avec un framework peut être réutilisée avec un autre.

Lors de la découverte de React, j'ai principalement dû apprendre les concepts fondamentaux du développement front-end moderne.

Lors de la migration vers Vue, j'ai retrouvé ces concepts dans une syntaxe et un modèle de réactivité différents.

Lors de la migration vers Svelte, j'ai pu m'appuyer sur les deux expériences précédentes.

Cette progression m'a permis de comprendre plus rapidement les responsabilités des composants et les mécanismes nécessaires à leur fonctionnement.

La découverte d'un nouveau framework ne nécessite donc pas de recommencer entièrement l'apprentissage du développement front-end.

Il est cependant nécessaire de comprendre les différences propres à la technologie utilisée.

### Importance de l'architecture par rapport à la syntaxe

L'architecture des trois applications est restée globalement identique.

La section Hero continue d'utiliser des composants de statistiques.

La section Features continue d'afficher des cartes générées à partir de données.

La section Insights continue de dépendre d'un service de récupération des articles.

Le formulaire continue de séparer la gestion des données de l'affichage des champs.

Ces responsabilités ne dépendent pas directement de React, de Vue ou de Svelte.

La syntaxe utilisée pour exprimer ces responsabilités peut changer, mais leur organisation reste pertinente.

Dans un contexte professionnel, cette distinction est importante.

Un développeur capable de comprendre l'architecture d'une application peut identifier les parties dépendantes d'une technologie et celles qui peuvent être réutilisées.

La mémorisation de toutes les syntaxes d'un framework est donc moins importante que la compréhension de ses concepts, des flux de données et des responsabilités des composants.

### Apport de l'intelligence artificielle

L'intelligence artificielle peut réduire le temps nécessaire pour découvrir les équivalences entre plusieurs frameworks.

Elle peut notamment expliquer comment adapter :

- Un état React vers un état Svelte.
- Une propriété calculée Vue vers une valeur dérivée Svelte.
- Un formulaire contrôlé vers une liaison bidirectionnelle.
- Une boucle JSX vers un bloc `{#each}`.
- Un mécanisme de montage vers celui d'un autre framework.

Cette assistance facilite l'accès à une nouvelle technologie, particulièrement lorsque le développeur possède déjà des connaissances dans un domaine similaire.

Elle peut également aider à identifier les différences entre plusieurs versions d'un même framework.

Dans le cas de Svelte, il est important de distinguer les anciennes syntaxes des mécanismes introduits par Svelte 5.

Une proposition générée par une intelligence artificielle peut être fonctionnelle tout en utilisant une syntaxe qui ne correspond pas aux conventions recherchées dans le projet.

Le développeur doit donc être capable d'identifier ces différences et de choisir l'approche adaptée.

### Responsabilité du développeur

L'utilisation de l'intelligence artificielle ne supprime pas la nécessité de comprendre le code.

Dans un contexte professionnel, le développeur reste responsable de plusieurs éléments :

- L'adéquation du code aux besoins fonctionnels.
- Le respect de l'architecture du projet.
- La lisibilité et la maintenabilité.
- La compatibilité avec les versions utilisées.
- La gestion des erreurs.
- La sécurité.
- L'accessibilité.
- Les performances.
- La qualité des tests.
- La validation avant le déploiement.

L'erreur de montage rencontrée pendant la migration constitue un exemple concret de cette responsabilité.

Malgré la réussite des vérifications statiques et de la compilation, un problème de configuration empêchait totalement le fonctionnement de l'application.

Seule une vérification dans le navigateur a permis de détecter cette erreur.

L'intelligence artificielle représente donc un outil d'assistance et de productivité, mais elle ne remplace ni l'analyse technique ni les vérifications réalisées par le développeur.

### Choix d'un framework dans un contexte professionnel

Ce projet ne permet pas de désigner un framework comme systématiquement meilleur que les autres.

React propose une approche flexible basée sur JavaScript et JSX.

Vue propose une structure claire fondée sur les Single File Components, les templates et la Composition API.

Svelte propose une syntaxe concise, un modèle réactif permettant des affectations directes et une approche davantage orientée vers la compilation.

Dans le cadre de notre application, Svelte m'a permis de simplifier certaines opérations, notamment la modification des états, les valeurs dérivées et la synchronisation des formulaires.

Cependant, la concision du code ne constitue pas le seul critère de choix d'une technologie.

Dans un contexte professionnel, le choix d'un framework doit également prendre en compte :

- Les besoins fonctionnels du projet.
- La complexité de l'application.
- Les compétences de l'équipe.
- L'écosystème de bibliothèques disponibles.
- Les outils de développement et de test.
- Les contraintes de maintenance.
- Les exigences de performance.
- Les technologies déjà utilisées dans l'entreprise.
- Les possibilités d'évolution du projet.

Ces trois expériences me permettent désormais de mieux comprendre les différences entre plusieurs approches et de raisonner davantage en fonction des besoins d'une application.

## 14. Conclusion

La migration de l'application Agentic AI vers Svelte 5 m'a permis de consolider les connaissances acquises pendant les projets React et Vue.js.

Les trois frameworks reposent sur des concepts communs, notamment les composants réutilisables, les props, les états, le rendu conditionnel, le rendu dynamique, les événements et les formulaires.

La découverte de Svelte m'a cependant permis d'étudier un modèle de réactivité différent.

Les runes `$state()`, `$derived()`, `$props()` et `$bindable()` proposent une manière explicite de déclarer les responsabilités des données au sein d'un composant.

Dans le cadre de notre application, j'ai trouvé certaines opérations plus simples à écrire avec Svelte.

La modification directe des états évite l'utilisation systématique de fonctions de mise à jour ou de propriétés `.value`.

Les valeurs dérivées permettent d'exprimer directement les dépendances entre les données.

Les bindings simplifient la synchronisation entre les champs du formulaire et leur composant parent.

Les blocs `{#if}` et `{#each}` permettent également de structurer clairement les conditions et les répétitions dans les templates.

La migration a néanmoins nécessité l'apprentissage de nouvelles conventions, notamment le typage des propriétés avec JSDoc, les composants dynamiques, les balises dynamiques et les mécanismes spécifiques de Svelte 5.

Les résultats des vérifications techniques et fonctionnelles montrent que l'application a pu être reproduite avec les mêmes fonctionnalités et la même identité visuelle.

Les audits Lighthouse confirment également que les trois frameworks permettent d'obtenir de très bons résultats pour ce type d'application, sans pour autant établir une supériorité générale de l'un d'entre eux.

L'un des principaux enseignements de ces trois projets concerne l'importance de l'architecture.

Une application correctement structurée, dont les responsabilités sont clairement séparées, peut être adaptée à une autre technologie sans nécessiter une remise en question complète de son fonctionnement.

L'intelligence artificielle a facilité cette adaptation en m'accompagnant dans la compréhension des nouvelles syntaxes, l'identification des erreurs et la comparaison des implémentations.

La réalisation manuelle des composants et les différentes vérifications m'ont cependant permis de conserver la maîtrise du code et de comprendre les décisions techniques.

Cette expérience a renforcé mes compétences en JavaScript, en architecture de composants, en réactivité, en débogage et en développement front-end.

Elle m'a également permis de développer une capacité d'adaptation à différentes technologies, compétence essentielle dans un environnement professionnel où les outils et les frameworks évoluent régulièrement.

## 15. Ressources

### Documentation officielle

- [React](https://react.dev/)
- [Vue.js](https://vuejs.org/)
- [Svelte](https://svelte.dev/docs)
- [Svelte 5 : migration guide](https://svelte.dev/docs/svelte/v5-migration-guide)
- [Svelte : $state](https://svelte.dev/docs/svelte/$state)
- [Svelte : $derived](https://svelte.dev/docs/svelte/$derived)
- [Svelte : $props](https://svelte.dev/docs/svelte/$props)
- [Svelte : $bindable](https://svelte.dev/docs/svelte/$bindable)
- [JSDoc](https://jsdoc.app/)
- [Vite](https://vite.dev/)
- [Lighthouse](https://developer.chrome.com/docs/lighthouse/)

### Projets de référence

- [Projet React](../react/)
- [Projet Vue.js](../vue/)
- [Projet Svelte](./)
- [Analyse comparative React et Vue.js](../vue/comparison.md)
