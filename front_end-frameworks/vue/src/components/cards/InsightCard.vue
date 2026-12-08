<script setup>
defineProps({
  category: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
  index: { type: Number, required: true },
})
</script>

<template>
  <article
    class="group relative min-h-80 rounded-3xl border border-border bg-background shadow-surface overflow-hidden"
    :class="index === 0 ? 'sm:col-span-2' : ''"
  >
    <img
      :src="image"
      :alt="title"
      loading="lazy"
      class="absolute inset-0 w-full h-full object-cover opacity-50 transition duration-500 group-hover:scale-110 group-hover:opacity-75"
    >
    <div class="absolute inset-0 bg-linear-to-t from-black via-black/70 to-transparent" />
    <div class="relative min-h-80 p-6 flex flex-col justify-end items-start text-start z-10">
      <span class="eyebrow flex items-center justify-center gap-2">{{ category }}</span>
      <h3 class="mt-2 text-2xl font-bold">
        {{ title }}
      </h3>
      <p class="max-w-sm mt-1 text-sm text-muted">
        {{ description }}
      </p>
    </div>
  </article>
</template>
