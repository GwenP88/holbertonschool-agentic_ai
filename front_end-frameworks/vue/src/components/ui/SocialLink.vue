<script setup>
defineProps({
  href: { type: String, required: true },
  label: { type: String, required: true },
  icon: { type: String, required: true },
})
</script>

<template>
  <a
    :href="href"
    :aria-label="label"
    target="_blank"
    rel="noopener noreferrer"
    class="w-8 h-8 flex justify-center items-center rounded-md border border-border bg-background hover:bg-primary shadow-surface hover:shadow-primary/40 transition"
  >
    <img
      :src="icon"
      alt=""
      class="w-4 h-4 invert"
    >
  </a>
</template>
