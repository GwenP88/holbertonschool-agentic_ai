<script setup>
defineProps({
  icon: { type: [Object, Function], required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  delay: { type: Number, required: true },
})
</script>

<template>
  <article
    class="card-feature flex flex-col justify-start items-start gap-4 text-start"
    data-aos="fade-up"
    :data-aos-delay="delay"
  >
    <div class="w-8 h-8 icon-container">
      <component
        :is="icon"
        class="w-5 h-5"
      />
    </div>
    <h3 class="text-sm font-bold">
      {{ title }}
    </h3>
    <p class="-mt-3 text-sm text-muted">
      {{ description }}
    </p>
  </article>
</template>
