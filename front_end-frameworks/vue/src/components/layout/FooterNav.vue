<script setup>
defineProps({
  title: { type: String, required: true },
  links: { type: Array, required: true },
})
</script>

<template>
  <div>
    <h3 class="mb-4 text-sm font-bold">
      {{ title }}
    </h3>
    <ul class="text-xs text-muted flex flex-col justify-start items-start gap-2">
      <li
        v-for="link in links"
        :key="link.label"
      >
        <a 
          :href="link.href" 
          class="hover:text-foreground" 
          :target="link.external ? '_blank' : undefined"
          :rel="link.external ? 'noopener noreferrer' : undefined"
        >{{ link.label }}</a>
      </li>       
    </ul>
  </div>
</template>
