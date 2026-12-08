<script setup>
import features from '../../data/features.js'
import FeatureCard from '../cards/FeatureCard.vue'
import SectionBadge from '../ui/SectionBadge.vue'
import SectionTitle from '../ui/SectionTitle.vue'
</script>

<template>
  <section
    id="features-section"
    class="section-spacing relative flex flex-col justify-center items-center bg-black overflow-hidden scroll-mt-10"
  >
    <div class="relative container-page w-full flex flex-col justify-center items-center gap-8 text-center">
      <SectionBadge 
        text="Features"
      />
      <SectionTitle 
        as="h2"
        title="Everything you need to build"
        subtitle="With powerful AI agents"
        class="max-w-4xl section-title"
        animation="fade-up"
      />  
      <div class="w-full mx-auto mt-12 grid-features">
        <FeatureCard
          v-for="(feature, index) in features"
          :key="feature.title"
          :icon="feature.icon"
          :title="feature.title"
          :description="feature.description"
          :delay="index * 100"
        />
      </div>
    </div>
  </section> 
</template>
