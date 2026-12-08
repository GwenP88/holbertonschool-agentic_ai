<script setup>
// Importe la fonction de création de propriétés calculées
import { computed } from "vue"

// Déclare les propriétés du bouton et leurs valeurs par défaut
const props = defineProps({
  text: { type: String, required: true },
  href: { type: String, default: undefined },
  variant: { type: String, default: "primary" },
  type: { type: String, default: "button" },
  disabled: { type: Boolean, default: false },
})

// Calcule les classes CSS selon la variante du bouton
const buttonClasses = computed(() => props.variant === "primary" ? "btn-primary text-on-primary transition shadow-primary/30" : "btn-secondary text-on-primary transition shadow-lg shadow-background/40")
</script>

<template>
  <a
    v-if="href"
    :href="href"
    :class="buttonClasses"
    target="_blank"
    rel="noopener noreferrer"
  >{{ text }}</a>
  <button
    v-else
    :type="type"
    :disabled="disabled"
    :class="buttonClasses"
  >
    {{ text }}
  </button>
</template>
