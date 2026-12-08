<script setup>
defineProps({
  value: { type: String, required: true },
  label: { type: String, required: true },
})
</script>

<template>
  <div class="card-stat">
    <strong class="block text-3xl min-[375px]:text-4xl font-black text-accent">{{ value }}</strong>
    <span class="block mt-1 text-xs text-muted">{{ label }}</span>
  </div>
</template>
