# Comparatif React et Vue.js : Agentic AI

## 1. Introduction

L'objectif de ce projet était de reproduire avec Vue.js 3 l'application Agentic AI précédemment développée avec React.
Cette migration devait conserver le design, les fonctionnalités, le contenu et le comportement responsive de l'application originale, tout en utilisant les outils et les conventions propres à Vue.js.
Les deux projets utilisent JavaScript, Vite, Tailwind CSS, Lucide Icons, AOS, ESLint et GitHub Pages.
La migration a concerné 18 composants. Les fichiers de données, les ressources graphiques, les styles globaux et le service de récupération des données Insights ont été réutilisés.
Cette analyse présente les différences et les similitudes que j'ai observées pendant le développement des deux applications.

## 2. Les composants

### React

Dans React, les composants de notre application sont des fonctions JavaScript qui retournent du JSX.
La logique JavaScript et la structure de l'affichage sont regroupées dans une même fonction.

Exemple simplifié de `StatCard.jsx` :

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

Le composant doit être exporté pour pouvoir être importé et utilisé dans d'autres fichiers.

### Vue.js

Vue utilise des fichiers `.vue`, appelés Single File Components (SFC).
Un composant peut contenir trois parties :

- `<script setup>` pour la logique JavaScript.
- `<template>` pour la structure de l'affichage.
- `<style>` pour les styles spécifiques au composant.

Exemple simplifié de `StatCard.vue` :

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

Avec `<script setup>`, Vue ne nécessite pas de déclarer une fonction principale, d'utiliser `return` ou d'écrire explicitement `export default`.

### Similarités et différences

Les deux frameworks permettent de créer des composants indépendants, réutilisables et personnalisables grâce aux props.
Dans les deux applications, le composant `StatCard` est utilisé plusieurs fois dans la section Hero pour afficher différentes statistiques.
La principale différence concerne l'organisation du code. React regroupe la logique et le JSX dans une fonction, tandis que Vue sépare plus visiblement la logique JavaScript et le template.
Cette séparation m'a permis d'identifier plus rapidement les différentes responsabilités d'un composant Vue.
Vue 3 accepte également plusieurs éléments racines dans un template, alors que le JSX de React nécessite de les regrouper dans un élément parent ou un Fragment.

## 3. Les templates

### JSX dans React

React utilise JSX, une extension syntaxique de JavaScript permettant de décrire une interface avec une syntaxe proche du HTML.
Les expressions JavaScript sont intégrées directement dans le JSX grâce aux accolades.

```jsx
<h3 className="text-sm font-bold">{title}</h3>
<img src={image} alt={title} />
```

Les conditions, les boucles et les calculs peuvent être réalisés directement avec les fonctionnalités de JavaScript.

### Les templates Vue.js

Vue utilise des templates basés sur la syntaxe HTML, auxquels sont ajoutées des directives spécifiques.

```html
<h3 class="text-sm font-bold">{{ title }}</h3>
<img :src="image" :alt="title">
```

Les principales syntaxes utilisées dans notre application sont :

- Les attributs classiques pour les valeurs fixes.
- `v-bind`, ou son raccourci `:`, pour transmettre une expression JavaScript à un attribut.
- Les doubles accolades `{{ }}` pour afficher une valeur sous forme de texte.
- `v-on`, ou son raccourci `@`, pour écouter un événement.
- `v-if` pour gérer les conditions.
- `v-for` pour parcourir les données.

### Comparaison des syntaxes

| Utilisation | React | Vue.js |
| --- | --- | --- |
| Classe CSS statique | `className="card"` | `class="card"` |
| Classe CSS dynamique | `className={classes}` | `:class="classes"` |
| Affichage d'une variable | `{title}` | `{{ title }}` |
| Adresse d'une image | `src={image}` | `:src="image"` |
| Association d'un label | `htmlFor={name}` | `:for="name"` |
| Autocomplétion | `autoComplete="off"` | `autocomplete="off"` |
| Événement au clic | `onClick={handler}` | `@click="handler"` |

### Gestion des classes CSS dynamiques

Dans le composant `InsightCard.jsx`, React utilise une chaîne de caractères contenant les classes fixes et une condition ternaire.

```jsx
<article className={`group relative min-h-80 ${index === 0 ? 'sm:col-span-2' : ''}`}>
```

Dans Vue, les classes fixes et les classes dynamiques peuvent être séparées.

```html
<article
  class="group relative min-h-80"
  :class="index === 0 ? 'sm:col-span-2' : ''"
>
```

Vue fusionne automatiquement les deux ensembles de classes.
Cette syntaxe permet de distinguer plus facilement les styles permanents des styles conditionnels.

### Avantages et inconvénients

| Approche | Avantages | Inconvénients |
| --- | --- | --- |
| JSX | Utilisation directe de JavaScript, grande flexibilité et possibilité de construire des interfaces complexes. | Mélange plus important entre la logique et l'affichage. Les conditions et les boucles peuvent rendre le JSX plus difficile à lire. |
| Templates Vue | Syntaxe proche du HTML, séparation visible entre la logique et l'affichage, directives adaptées aux besoins courants. | Nécessite d'apprendre des syntaxes propres à Vue et de comprendre les règles d'utilisation des directives. |

Pendant la migration, j'ai principalement rencontré des difficultés pour distinguer les attributs statiques, les attributs dynamiques et les interpolations.
J'ai progressivement compris que les doubles accolades servent à afficher une valeur dans le contenu d'une balise, tandis que `:` permet d'utiliser une expression JavaScript dans un attribut.
Une fois cette distinction comprise, la conversion des templates est devenue plus rapide.

## 4. Les props

Les props permettent de transmettre des données d'un composant parent vers un composant enfant.

### React

Dans React, les props sont généralement récupérées dans les paramètres de la fonction du composant.

```jsx
function StatCard({ value, label }) {
  // Logique du composant
}
```

Le parent transmet ensuite les valeurs au composant enfant.

```jsx
<StatCard
  value="10K+"
  label="Active agents"
/>
```

### Vue.js

Dans Vue, les props sont déclarées avec `defineProps()`.

```javascript
defineProps({
  value: { type: String, required: true },
  label: { type: String, required: true }
})
```

Cette déclaration permet de préciser :

- Le type de la donnée attendue avec `type`.
- Son caractère obligatoire avec `required`.
- Sa valeur par défaut avec `default`.

Par exemple, la prop `type` du composant `FormField.vue` possède une valeur par défaut.

```javascript
type: { type: String, default: 'text' }
```

Les informations de type permettent notamment à Vue de signaler certaines utilisations incorrectes des props pendant le développement.
Lorsque les props sont uniquement utilisées dans le template, il n'est pas nécessaire de stocker le résultat de `defineProps()` dans une variable.
Lorsque les props doivent être utilisées dans le script, elles peuvent être récupérées dans un objet.

```javascript
const props = defineProps({
  name: { type: String, required: true }
})

const helperId = computed(() => `${props.name}-helper`)
```

Cet exemple provient du composant `FormField.vue`.
La prop `name` est accessible avec `props.name` dans le script et directement avec `name` dans le template.

### Transmission automatique des attributs

Une différence importante rencontrée pendant la migration concerne la transmission des classes CSS.
Dans React, notre composant `SectionTitle.jsx` recevait explicitement une prop `className`.

```jsx
function SectionTitle({ title, subtitle, as: Tag, className, animation }) {
  return (
    <Tag className={className} data-aos={animation}>
      {title}
      <span className="block text-accent">{subtitle}</span>
    </Tag>
  )
}
```

Dans Vue, la prop `className` n'est plus nécessaire.

Vue possède un mécanisme appelé Fallthrough Attributes. Lorsqu'un composant possède un seul élément racine compatible, les attributs non déclarés comme props peuvent être automatiquement transmis à cet élément.

```html
<SectionTitle
  as="h2"
  title="AI that does more than answer"
  subtitle="It acts with purpose"
  class="max-w-4xl section-title"
  animation="fade-up"
/>
```

Les classes sont automatiquement appliquées à la balise générée par `SectionTitle.vue`.
Ce mécanisme a également été utilisé pour le composant `AppButton.vue`.

### Similarités et différences

Dans les deux frameworks, les props permettent de personnaliser un composant et de transmettre des données du parent vers l'enfant.
Le composant enfant ne doit pas modifier directement les props reçues.
Vue propose cependant une déclaration plus explicite des props dans notre projet JavaScript, avec leurs types et leurs valeurs par défaut.
La transmission automatique de certains attributs permet également de réduire le nombre de props nécessaires.

## 5. Gestion des états et réactivité

La réactivité permet de mettre automatiquement à jour l'affichage lorsqu'une donnée change.
Dans notre application, elle est utilisée pour le menu mobile, le chargement des données Insights et le formulaire de contact.

### React : useState()

React utilise le hook `useState()` pour déclarer un état et obtenir une fonction permettant de le modifier.

Dans `Header.jsx` :

```jsx
const [isMenuOpen, setIsMenuOpen] = useState(false)
```

Pour modifier cet état, il faut utiliser la fonction associée.

```jsx
setIsMenuOpen(!isMenuOpen)
```

La modification de l'état déclenche un nouveau rendu du composant.

### Vue.js : ref()

Vue utilise notamment `ref()` pour créer une donnée réactive.

Dans `AppHeader.vue` :

```javascript
const isMenuOpen = ref(false)
```

Dans le script, la valeur est accessible avec `.value`.

```javascript
isMenuOpen.value = true
```

Dans le template, Vue récupère automatiquement la valeur des références réactives de premier niveau.

```html
<button @click="isMenuOpen = !isMenuOpen">
  Menu
</button>
```

Il n'est donc pas nécessaire d'utiliser `.value` dans cet exemple.

### Comparaison

| Action | React | Vue.js |
| --- | --- | --- |
| Initialiser un état | `useState(false)` | `ref(false)` |
| Lire l'état dans le script | `isMenuOpen` | `isMenuOpen.value` |
| Modifier l'état | `setIsMenuOpen(true)` | `isMenuOpen.value = true` |
| Afficher l'état | `{isMenuOpen}` | `{{ isMenuOpen }}` |

### Les propriétés calculées

Vue utilise `computed()` pour créer des valeurs calculées à partir de données réactives.
Cette fonctionnalité a notamment été utilisée pour la validation du formulaire de contact.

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

Une propriété calculée est mise en cache et sa valeur est recalculée lorsque ses dépendances réactives changent et que son résultat est consulté.
Elle peut également dépendre d'une autre propriété calculée.

```javascript
const isFormValid = computed(
  () => isNameValid.value &&
        isEmailValid.value &&
        isMessageValid.value
)
```

Comme `computed()` retourne une référence calculée, son résultat est accessible avec `.value` dans le script.
React propose également des mécanismes de mémorisation, notamment `useMemo()`, mais ils n'ont pas été nécessaires pour les validations de notre application React.

### Similarités et différences

Les deux frameworks permettent de conserver des données qui évoluent et de mettre automatiquement à jour l'interface.
React utilise une fonction de mise à jour associée à chaque état, tandis que Vue permet de modifier directement la valeur d'une référence réactive.
L'utilisation de `.value` a nécessité un temps d'adaptation pendant la migration, particulièrement dans les validations et la réinitialisation du formulaire.

## 6. Le cycle de vie des composants

Le cycle de vie correspond aux différentes étapes de l'existence d'un composant, notamment sa création, son montage dans le DOM, sa mise à jour et sa suppression.
Dans notre projet, cette notion est principalement utilisée pour initialiser les animations AOS et récupérer les données Insights.

### React : useEffect()

React utilise notamment `useEffect()` pour exécuter des effets après le rendu d'un composant.
Dans notre application, un tableau de dépendances vide permet d'effectuer une initialisation après le montage.

Exemple d'initialisation d'AOS :

```jsx
useEffect(() => {
  AOS.init({
    duration: 800,
    once: true,
    offset: 80
  })
}, [])
```

Le tableau de dépendances permet de contrôler les situations dans lesquelles l'effet doit être exécuté de nouveau.

### Vue.js : onMounted()

Vue propose des hooks correspondant aux différentes étapes du cycle de vie.
`onMounted()` permet d'exécuter une fonction lorsque le composant est monté dans le DOM.

```javascript
onMounted(() => {
  AOS.init({
    duration: 800,
    once: true,
    offset: 80
  })
})
```

Aucun tableau de dépendances n'est nécessaire.

### Chargement asynchrone des données

La section Insights utilise un service JavaScript pour récupérer des données depuis un fichier JSON.
Dans React, le chargement est déclenché avec `useEffect()` et les résultats sont stockés avec les fonctions de mise à jour des états.
Dans Vue, le chargement est déclenché avec `onMounted()`.

```javascript
onMounted(async () => {
  try {
    const data = await getInsights()
    insights.value = data
  } catch (newError) {
    error.value = newError.message
  } finally {
    isLoading.value = false
  }
})
```

Le service `getInsights()` et la logique JavaScript utilisant `async`, `await`, `try`, `catch` et `finally` ont été conservés.

### Similarités et différences

Les deux frameworks permettent de déclencher des opérations lors du montage d'un composant.
Pour les besoins de notre application, `onMounted()` remplace l'utilisation de `useEffect()` avec un tableau de dépendances vide.
Cependant, `onMounted()` n'est pas un équivalent de toutes les utilisations de `useEffect()`.
Vue dispose également d'autres mécanismes, comme `watch()` et `watchEffect()`, qui permettent de réagir aux changements de données.
La migration de cette partie m'a permis de constater que la logique asynchrone appartient principalement à JavaScript. Le framework intervient surtout dans le déclenchement de l'opération et la mise à jour des données réactives.

## 7. Le rendu conditionnel

Le rendu conditionnel permet de déterminer quels éléments doivent être affichés en fonction d'une condition.

### React

React utilise les conditions ternaires et les opérateurs logiques JavaScript.

Dans le menu mobile :

```jsx
{isMenuOpen ? <X /> : <Menu />}
```

L'icône affichée dépend de l'état du menu.

### Vue.js

Vue propose trois directives principales :

- `v-if` pour vérifier une première condition.
- `v-else-if` pour vérifier une condition supplémentaire.
- `v-else` pour afficher un élément lorsque les conditions précédentes sont fausses.

Dans `AppHeader.vue` :

```html
<X v-if="isMenuOpen" class="w-6 h-6" />
<Menu v-else class="w-6 h-6" />
```

La directive `v-else` ne nécessite aucune condition supplémentaire.
Dans `InsightsSection.vue`, ces directives permettent de gérer plusieurs situations.

```html
<div v-if="isLoading">
  Loading insights...
</div>

<p v-else-if="error">
  {{ error }}
</p>

<div v-else>
  <!-- Affichage des cartes -->
</div>
```

### Similarités et différences

Le résultat obtenu est identique dans les deux frameworks.
Dans notre application, le rendu conditionnel permet notamment de gérer :

- L'ouverture et la fermeture du menu mobile.
- Le choix entre un bouton et un lien.
- Le choix entre un input et un textarea.
- Le chargement, les erreurs et l'affichage des données Insights.

React utilise directement les fonctionnalités conditionnelles de JavaScript, alors que Vue propose des directives dédiées dans le template.
J'ai trouvé la syntaxe de Vue plus lisible lorsque plusieurs états d'affichage doivent être distingués, notamment dans la section Insights.

## 8. Le rendu dynamique

Le rendu dynamique permet de générer des éléments à partir de données ou de choisir quel composant doit être affiché.

### Rendu des listes dans React

React utilise généralement la méthode JavaScript `.map()` pour parcourir un tableau et générer plusieurs éléments JSX.

Exemple simplifié de la section About :

```jsx
{steps.map((step) => (
  <div key={step.number}>
    <h3>{step.title}</h3>
    <p>{step.description}</p>
  </div>
))}
```

### Rendu des listes dans Vue.js

Vue utilise la directive `v-for`, placée directement sur l'élément à répéter.

```html
<div v-for="step in steps" :key="step.number">
  <h3>{{ step.title }}</h3>
  <p>{{ step.description }}</p>
</div>
```

Vue permet également de récupérer l'index de chaque élément.

Dans `FeaturesSection.vue` :

```html
<FeatureCard
  v-for="(feature, index) in features"
  :key="feature.title"
  :icon="feature.icon"
  :title="feature.title"
  :description="feature.description"
  :delay="index * 100"
/>
```

L'index permet de décaler progressivement le déclenchement des animations AOS.
L'attribut `key` permet aux deux frameworks d'identifier chaque élément d'une liste de manière unique et stable.
Dans notre projet, les numéros des étapes et les titres uniques des fonctionnalités servent d'identifiants.
L'index est utilisé pour calculer le délai d'animation, et non comme identifiant de la carte.

### Les composants dynamiques

Dans React, il est possible d'utiliser une variable pour déterminer quelle balise ou quel composant afficher.

Exemple simplifié de `SectionTitle.jsx` :

```jsx
function SectionTitle({ as: Tag, title }) {
  return <Tag>{title}</Tag>
}
```

Dans Vue, l'élément spécial `component` et l'attribut `is` remplissent cette fonction.

```html
<component :is="as">
  {{ title }}
</component>
```

La prop `as` permet de choisir entre une balise `h1` et une balise `h2`.
Cette syntaxe est également utilisée dans `FeatureCard.vue` et `FormField.vue` pour afficher les icônes Lucide reçues en props.

```html
<component :is="icon" class="w-5 h-5" />
```

La prop correspondante accepte un objet ou une fonction.

```javascript
icon: { type: [Object, Function], required: true }
```

En revanche, dans `SocialLink.vue`, les icônes des réseaux sociaux sont des fichiers SVG importés par Vite.
Ces fichiers sont récupérés sous forme d'URL et non sous forme de composants Vue.
Ils sont donc affichés avec une balise image.

```html
<img :src="icon" alt="">
```

### Similarités et différences

Les deux frameworks permettent de générer des interfaces à partir de données et de choisir dynamiquement les composants à afficher.
React s'appuie directement sur JavaScript et JSX, tandis que Vue utilise des directives et des éléments spécifiques.
Dans notre application, `v-for` simplifie la génération des listes en supprimant la fonction fléchée nécessaire avec `.map()`.
La migration m'a également permis de comprendre la différence entre un composant d'interface et une ressource graphique importée, même lorsque les deux représentent visuellement une icône.

## 9. La gestion des formulaires

Le formulaire de contact a représenté l'une des parties les plus importantes de la migration.
Dans les deux applications, il est composé de deux éléments principaux :

- `ContactForm`, qui possède les données et gère la validation et la soumission.
- `FormField`, qui affiche un champ de saisie réutilisable.

### React

Dans React, les données du formulaire sont stockées dans un état.

```jsx
const [formData, setFormData] = useState({
  name: '',
  email: '',
  message: ''
})
```

Le parent transmet à chaque champ sa valeur et une fonction permettant de la modifier.

```jsx
<FormField
  value={formData.name}
  onChange={handleChange}
/>
```

La fonction `handleChange()` récupère le nom du champ et sa nouvelle valeur.

```javascript
function handleChange(event) {
  const { name, value } = event.target

  setFormData(previous => ({
    ...previous,
    [name]: value
  }))
}
```

Cette fonction permet de modifier uniquement le champ concerné tout en conservant les autres données du formulaire.

### Vue.js

Dans Vue, les données sont stockées dans une référence réactive.

```javascript
const formData = ref({
  name: '',
  email: '',
  message: ''
})
```

La directive `v-model` permet de synchroniser les données du formulaire avec les champs de saisie.
Dans notre projet, nous utilisons `v-model:value`.

```html
<FormField v-model:value="formData.name" />
```

Cette instruction transmet la valeur à la prop `value` du composant enfant et écoute l'événement `update:value`.
Lorsque l'enfant transmet une nouvelle valeur, Vue met automatiquement à jour la donnée correspondante du parent.
La fonction `handleChange()` utilisée dans React n'est donc plus nécessaire dans notre application Vue.

### Validation des champs

Les règles de validation sont identiques dans les deux projets :

- Le nom doit contenir au moins deux caractères.
- L'adresse email doit contenir un caractère `@` et au moins un point selon la validation personnalisée du projet.
- Le message doit contenir au moins dix caractères.
- Les champs sont obligatoires.
- Le bouton d'envoi est désactivé lorsque le formulaire est invalide.

Dans React, ces validations sont calculées à partir de l'état du formulaire.
Dans Vue, elles sont déclarées avec `computed()`.
Les messages d'aide dépendent également de ces validations.

### Soumission du formulaire

En React, la fonction de soumission appelle `event.preventDefault()` pour empêcher le comportement par défaut du navigateur.

```jsx
<form onSubmit={handleSubmit}>
```

```javascript
async function handleSubmit(event) {
  event.preventDefault()

  // Traitement du formulaire
}
```

Vue permet de réaliser cette opération directement dans le template.

```html
<form @submit.prevent="handleSubmit">
```

La fonction de soumission conserve ensuite la même logique JavaScript.
La principale différence concerne la modification des états.

Dans React :

```javascript
setIsSending(false)
setFormData({ name: '', email: '', message: '' })
```

Dans Vue :

```javascript
isSending.value = false
formData.value = { name: '', email: '', message: '' }
```

### Similarités et différences

Les deux applications conservent les mêmes fonctionnalités :

- Validation des données.
- Affichage des messages d'aide.
- Activation conditionnelle du bouton.
- Simulation asynchrone de l'envoi.
- Affichage d'un message de confirmation.
- Réinitialisation des champs.

Le formulaire simule uniquement un envoi. Il n'effectue aucune transmission réelle de données vers un serveur.
Vue permet de simplifier la synchronisation des champs grâce à `v-model` et de supprimer la fonction générique `handleChange()`.
Cependant, cette simplification nécessite de comprendre le mécanisme de communication entre le composant parent et ses composants enfants.

## 10. Les événements et la communication entre composants

### Événements dans React

React utilise des attributs spécifiques pour écouter les événements.
Dans notre application, les principaux événements sont :

- `onClick` pour les interactions avec le menu mobile.
- `onChange` pour les champs du formulaire.
- `onSubmit` pour la soumission du formulaire.

Exemple d'ouverture et de fermeture du menu :

```jsx
<button onClick={() => setIsMenuOpen(!isMenuOpen)}>
```

Une fonction peut également être transmise en prop pour permettre à un composant enfant de communiquer avec son parent.
C'est le mécanisme utilisé par `FormField.jsx` avec la prop `onChange`.

### Événements dans Vue.js

Vue utilise la directive `v-on`, dont le raccourci est `@`.

```html
<button @click="isMenuOpen = !isMenuOpen">
```

Les fonctions peuvent également être appelées directement depuis le template.
Vue propose des modificateurs d'événements, comme `.prevent`, permettant d'appliquer certains comportements sans ajouter de code supplémentaire dans la fonction associée.

### Communication de l'enfant vers le parent

Dans notre formulaire Vue, le composant enfant `FormField` doit transmettre la nouvelle valeur saisie par l'utilisateur au composant parent `ContactForm`.
Le parent reste propriétaire des données du formulaire.
L'enfant déclare un événement personnalisé avec `defineEmits()`.

```javascript
const emit = defineEmits(['update:value'])
```

Dans cette syntaxe, Vue attend un tableau contenant les noms des événements déclarés, même lorsqu'il n'y en a qu'un seul.
La fonction `emit()` permet ensuite de déclencher l'événement.

```html
<input
  :value="value"
  @input="emit('update:value', $event.target.value)"
>
```

Dans cet exemple :

- `:value` permet d'afficher la valeur reçue du parent.
- `@input` détecte une modification du champ.
- `$event.target.value` récupère le texte saisi.
- `emit()` transmet cette nouvelle valeur au parent.
- `update:value` est le nom de l'événement personnalisé.

Le nom `update:value` respecte la convention utilisée par Vue pour associer un événement à une prop dans le cadre de `v-model:value`.
Le parent peut ainsi recevoir automatiquement cette nouvelle valeur.

```html
<FormField v-model:value="formData.name" />
```

### Similarités et différences

| Fonctionnalité | React | Vue.js |
| --- | --- | --- |
| Événement au clic | `onClick` | `@click` |
| Saisie utilisateur dans notre formulaire | `onChange` | `@input` |
| Soumission | `onSubmit` | `@submit` |
| Empêcher le comportement par défaut | `event.preventDefault()` | `.prevent` |
| Transmission parent vers enfant | Props | Props |
| Communication enfant vers parent | Fonction callback | Événement personnalisé |
| Déclenchement de la communication | Appel de la callback | `emit()` |

Le principe reste identique : le parent possède les données et le composant enfant lui communique les modifications.
La différence concerne le mécanisme utilisé pour réaliser cette communication.
Cette notion a été l'une des plus difficiles à comprendre pendant la migration. La comparaison avec la fonction `onChange` de React m'a permis de mieux comprendre le rôle de `defineEmits()`, de `emit()` et de `v-model`.

## 11. Organisation des projets

### Architecture commune

Les deux applications suivent une architecture basée sur des composants réutilisables.
La structure générale a été conservée pendant la migration.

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

Cette organisation permet de séparer les composants d'interface, les sections principales, les formulaires, les données, les services et les ressources graphiques.
Les fichiers JavaScript contenant les données ainsi que le service `getInsights()` ont pu être réutilisés.
Les classes Tailwind CSS et les styles globaux ont également été conservés.

### Différences de configuration

| Élément | React | Vue.js |
| --- | --- | --- |
| Composants | Fichiers `.jsx` | Fichiers `.vue` |
| Point d'entrée | `main.jsx` | `main.js` |
| Composant principal | `App.jsx` | `App.vue` |
| Plugin Vite | `@vitejs/plugin-react` | `@vitejs/plugin-vue` |
| Bibliothèque d'icônes | `lucide-react` | `lucide-vue-next` |
| Styles | Tailwind CSS et CSS global | Tailwind CSS et CSS global |
| Compilation | Vite | Vite |
| Déploiement | GitHub Pages | GitHub Pages |

Les configurations Vite sont quasiment identiques. La principale différence concerne le plugin utilisé pour le framework.
Les deux projets utilisent notamment une configuration avec des chemins relatifs afin de faciliter leur déploiement sur GitHub Pages.

### Conventions de nommage

Pendant la migration, ESLint a signalé que plusieurs composants Vue possédaient un nom composé d'un seul mot.
La règle `vue/multi-word-component-names` permet d'éviter les conflits avec les balises HTML existantes ou futures.
J'ai choisi de respecter cette règle plutôt que de la désactiver.

| Composant React | Composant Vue |
| --- | --- |
| Header.jsx | AppHeader.vue |
| Footer.jsx | AppFooter.vue |
| Brand.jsx | AppBrand.vue |
| Button.jsx | AppButton.vue |
| Hero.jsx | HeroSection.vue |
| About.jsx | AboutSection.vue |
| Features.jsx | FeaturesSection.vue |
| Insights.jsx | InsightsSection.vue |
| Contact.jsx | ContactSection.vue |

Les imports ont ensuite été mis à jour.
ESLint a également imposé certaines conventions concernant les attributs, les retours à la ligne, l'indentation et les valeurs par défaut des props.
Par exemple, la prop JavaScript `isValid` est transmise selon la convention `is-valid` dans les templates après correction automatique par ESLint.
La commande suivante a permis de corriger automatiquement une grande partie des problèmes de formatage :

```bash
npm run lint -- --fix
```

Les erreurs restantes ont été corrigées manuellement.
À la fin de la migration, le projet Vue ne présentait plus aucune erreur ni aucun avertissement ESLint.

### Similarités et différences

L'architecture générale ne dépend pas entièrement du framework utilisé.
La séparation des données, des services et des composants a facilité la migration, car une grande partie du projet pouvait être conservée.
Les principales modifications concernent la syntaxe des composants, les dépendances spécifiques au framework et les conventions de développement.
Cette expérience montre l'intérêt d'une organisation claire et modulaire, notamment lorsqu'une application doit évoluer ou être migrée vers une autre technologie.

## 12. Performances et déploiement

Les deux applications ont été compilées avec Vite et déployées sur GitHub Pages dans des sous-dossiers distincts du même repository.

### Résultats Lighthouse

Les audits des applications React et Vue en prévisualisation locale ont obtenu les mêmes résultats.
Pour Vue, les résultats obtenus en production sont également identiques en desktop et mobile.

| Critère | React en local | Vue en local | Vue sur GitHub Pages |
| --- | ---: | ---: | ---: |
| Performances | 99 | 99 | 100 |
| Accessibilité | 96 | 96 | 96 |
| Bonnes pratiques | 100 | 100 | 100 |
| SEO | 92 | 92 | 100 |

### Analyse du score SEO

Pendant les audits en prévisualisation locale, Lighthouse a signalé un problème concernant le fichier `robots.txt`.
Aucun fichier de ce type n'était présent dans les deux projets.
Pour comprendre l'origine du problème, j'ai comparé les configurations Vite et interrogé les deux serveurs de prévisualisation avec la commande `curl`.
Dans les deux cas, le serveur retournait le contenu de `index.html` avec un statut HTTP 200 lorsque le fichier `robots.txt` était demandé.
Lighthouse interprétait alors le contenu HTML comme un fichier `robots.txt` invalide.
Un nouvel audit du projet React en prévisualisation a confirmé que les deux applications obtenaient les mêmes résultats.
Après le déploiement de Vue sur GitHub Pages, le score SEO est remonté à 100 sans modification du code et sans ajout d'un fichier `robots.txt`.
La différence observée était donc liée à l'environnement de prévisualisation et non à la migration vers Vue.

### Limites de la comparaison

Les résultats montrent que React et Vue permettent tous les deux d'obtenir de très bonnes performances pour notre application.
Cependant, ces audits ne permettent pas d'affirmer qu'un framework est systématiquement plus rapide que l'autre.
Les performances dépendent également de l'architecture de l'application, des ressources utilisées, de la quantité de JavaScript chargée et des conditions de réalisation de l'audit.

## 13. Migration assistée par l'intelligence artificielle

### Outil utilisé

J'ai principalement utilisé ChatGPT comme outil d'accompagnement pendant la migration de React vers Vue.js.
L'objectif était de comprendre les différences entre les frameworks et non de générer automatiquement une application sans maîtriser son fonctionnement.
J'ai réalisé moi-même la conversion des composants, puis demandé à l'IA de vérifier mon code.

### Ce qui a bien fonctionné

L'intelligence artificielle m'a principalement aidée à :

- Comparer les syntaxes React et Vue.
- Comprendre les nouvelles notions à partir d'exemples.
- Identifier les erreurs dans mes propositions.
- Organiser les étapes de la migration.

Les comparaisons directes avec mon application React ont été particulièrement utiles, car elles permettaient de découvrir Vue à partir d'une logique que je connaissais déjà.
La migration progressive des composants enfants vers leurs composants parents m'a également permis de tester régulièrement l'affichage de l'application.

### Les difficultés rencontrées et les corrections manuelles

Plusieurs erreurs sont apparues pendant la conversion des composants.

| Difficulté | Correction ou apprentissage |
| --- | --- |
| Conservation de `className` dans les templates | Utilisation de l'attribut HTML `class`. |
| Confusion entre les attributs statiques et dynamiques | Utilisation de `:` uniquement lorsque la valeur doit être interprétée comme une expression JavaScript. |
| Utilisation des doubles accolades dans `:key` | Compréhension de la différence entre une interpolation et un attribut dynamique. |
| Déclaration incorrecte de certaines props | Adaptation des types selon les données réellement transmises. |
| Oubli de `.value` dans le script | Compréhension de l'accès aux références réactives. |
| Utilisation de `.value` comme une fonction | Remplacement des appels par des affectations directes. |
| Déclaration des événements personnalisés | Utilisation de `defineEmits()` et de `emit()`. |
| Synchronisation des champs du formulaire | Utilisation de `v-model:value`. |
| Erreurs de nommage ESLint | Renommage des composants concernés et mise à jour des imports. |

Ces erreurs ont été corrigées progressivement après vérification de leur origine.

Certaines notions ont nécessité plusieurs explications. C'était notamment le cas de la communication entre composants avec `defineEmits()` et `v-model`.

Cette adaptation de la méthode d'accompagnement m'a permis de mieux comprendre les mécanismes avant de les utiliser.

### Vérification des suggestions de l'IA

Les suggestions de l'intelligence artificielle ne doivent pas être appliquées automatiquement sans vérification.
Par exemple, lorsque Lighthouse a signalé un problème de SEO, l'ajout d'un fichier `robots.txt` aurait pu constituer une solution rapide pour améliorer le score local.
Cependant, la comparaison des deux projets et des réponses HTTP a permis de comprendre que le problème provenait de l'environnement de prévisualisation.
Il était donc préférable de vérifier la cause avant de modifier l'application.
Le code a également été contrôlé à l'aide d'ESLint, de la compilation de production, du navigateur et des audits Lighthouse.

### Enseignements tirés de la migration

Cette expérience m'a appris que l'intelligence artificielle est particulièrement utile pour expliquer une notion, identifier une erreur ou comparer plusieurs approches.

Pour apprendre une nouvelle technologie, j'ai trouvé plus pertinent de réaliser une première proposition après avoir lu les ressources concernées, de comprendre mes erreurs et de corriger progressivement le code plutôt que de recevoir immédiatement un composant entièrement généré.

L'utilisation de l'IA doit donc rester un outil d'accompagnement. La compréhension du code, les décisions techniques et les vérifications restent sous la responsabilité du développeur.

## 14. Conclusion

Cette migration m'a permis de découvrir Vue.js en m'appuyant sur une application React que j'avais précédemment développée.

Les deux frameworks reposent sur plusieurs concepts communs :

- La création de composants réutilisables.
- La transmission de données par les props.
- La gestion des états.
- Le rendu conditionnel et dynamique.
- La gestion des événements.
- La récupération de données asynchrones.
- La séparation des responsabilités.

React propose une approche principalement basée sur JavaScript et JSX, tandis que Vue propose une approche basée sur des templates HTML enrichis de directives.

Dans le cadre de notre application, j'ai trouvé certaines opérations plus simples à écrire avec Vue, notamment les boucles, les conditions, les classes dynamiques et la synchronisation des formulaires.

La séparation entre le script et le template permet également de distinguer plus facilement la logique de l'affichage.

Cependant, Vue nécessite l'apprentissage de nouvelles syntaxes et de mécanismes spécifiques, notamment `ref()`, `computed()`, `defineEmits()` et `v-model`.

React présente l'avantage de s'appuyer davantage sur des expressions et des méthodes JavaScript classiques, ce qui facilite leur utilisation lorsque ces mécanismes sont déjà maîtrisés.

Cette expérience m'a permis de constater que la logique générale d'une application reste similaire, quel que soit le framework utilisé. Ce sont principalement la syntaxe, les outils et la manière d'organiser cette logique qui changent.

La migration a renforcé mes connaissances en JavaScript, en architecture de composants et en développement front-end, tout en me permettant de découvrir une autre manière de construire une application moderne.
