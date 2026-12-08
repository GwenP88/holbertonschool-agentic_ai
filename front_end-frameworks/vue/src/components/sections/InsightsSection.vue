<script setup>
import { ref, onMounted } from 'vue'
import { LoaderCircle } from 'lucide-vue-next'
import { getInsights } from '../../services/insightsService.js'
import InsightCard from '../cards/InsightCard.vue'
import SectionBadge from '../ui/SectionBadge.vue'
import SectionTitle from '../ui/SectionTitle.vue'

const isLoading = ref(true)
const insights = ref([])
const error = ref('')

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
</script>

<template>
  <section
    id="insights-section"
    class="section-spacing relative flex flex-col justify-center items-center border-b border-surface bg-black overflow-hidden scroll-mt-10"
  >
    <div class="relative container-page w-full flex flex-col justify-center items-center gap-8 text-center">
      <SectionBadge 
        text="Insights"
      />
      <SectionTitle 
        as="h2"
        title="Explore Agentic AI"
        subtitle="Through real-world scenes"
        class="max-w-4xl section-title"
        animation="fade-up"
      />  
      <div
        v-if="isLoading"
        class="w-full mt-12 flex flex-col items-center justify-center gap-4"
      >
        <LoaderCircle class="w-8 h-8 text-primary animate-spin motion-reduce:animate-none" />
        <p class="text-sm text-secondary">
          Loading insights...
        </p>
      </div>
      <p
        v-else-if="error"
        class="text-sm text-red-500"
        role="alert"
      >
        {{ error }}
      </p>
      <div
        v-else
        class="w-full mt-12 grid-gallery"
      >
        <InsightCard
          v-for="(insight, index) in insights" 
          :key="insight.title"
          :index="index"
          :category="insight.category"
          :title="insight.title"
          :description="insight.description"
          :image="insight.image"
        />
      </div>
    </div>
  </section>
</template>
