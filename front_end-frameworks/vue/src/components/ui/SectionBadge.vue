<script setup>
// Déclare la prop obligatoire contenant le texte du badge
defineProps({
  text: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <p class="eyebrow flex items-center justify-center gap-2">
    <span class="block text-[8px]">✦</span>
    {{ text }}
    <span class="block text-[8px]">✦</span>
  </p>
</template>
