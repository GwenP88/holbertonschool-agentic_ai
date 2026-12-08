<script setup>
defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, required: true },
  as: { type: String, required: true },
  animation: { type: String, default: undefined },
})
</script>

<template>
  <component
    :is="as"
    :data-aos="animation"
  >
    {{ title }}
    <span class="block text-accent">{{ subtitle }}</span>
  </component>
</template>
